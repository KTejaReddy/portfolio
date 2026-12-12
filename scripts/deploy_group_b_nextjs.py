import os, re, shutil, subprocess
from pathlib import Path

STAGING = Path(r"T:\_gh_pages_staging")
WORKFLOW_YML = """name: Deploy Static Demo to GitHub Pages

on:
  push:
    branches: ['main']
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: .

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
"""

def prepare_build_dir(src_root: Path, build_dir: Path):
    if build_dir.exists():
        # Remove junction safely before rmtree
        nm = build_dir / "node_modules"
        if nm.exists():
            subprocess.run(["cmd", "/c", "rmdir", str(nm)], check=False)
        shutil.rmtree(build_dir, ignore_errors=True)
    build_dir.mkdir(parents=True, exist_ok=True)
    for item in src_root.iterdir():
        if item.name in ("node_modules", ".next", ".git", "out") or item.name.startswith(".env"):
            continue
        dest = build_dir / item.name
        if item.is_dir():
            shutil.copytree(item, dest)
        else:
            shutil.copy2(item, dest)
    if not (build_dir / "node_modules").exists():
        subprocess.run(["cmd", "/c", "npm ci --prefer-offline --no-audit --no-fund"], cwd=build_dir, check=True)
    # Remove API routes and middleware
    api_dir = build_dir / "src" / "app" / "api"
    if api_dir.exists():
        shutil.rmtree(api_dir)
    mw = build_dir / "src" / "middleware.ts"
    if mw.exists():
        mw.unlink()

def add_static_params_to_dynamic_pages(app_dir: Path):
    for f in app_dir.rglob("*.tsx"):
        txt = f.read_text(encoding="utf-8")
        changed = False
        if "force-dynamic" in txt:
            txt = txt.replace("force-dynamic", "force-static")
            changed = True
        if "export const revalidate = 0;" in txt:
            txt = txt.replace("export const revalidate = 0;", "")
            changed = True
        if changed:
            f.write_text(txt, encoding="utf-8")
    for page_file in app_dir.rglob("page.tsx"):
        rel = page_file.relative_to(app_dir)
        parts = [p for p in rel.parts if p.startswith("[") and p.endswith("]")]
        if not parts:
            continue
        txt = page_file.read_text(encoding="utf-8")
        if "generateStaticParams" in txt or "'use client'" in txt or '"use client"' in txt:
            # If 'use client', Next.js static export forbids generateStaticParams in client files;
            # remove dynamic-only client detail pages or wrap? Wait: Next.js allows page.tsx without generateStaticParams ONLY if not output:export;
            # For static demo, replace client dynamic [id]/[slug] pages with a simple static fallback or remove unused dynamic subroutes.
            param_name = parts[0][1:-1]
            page_file.write_text(
                f"export function generateStaticParams() {{ return [{{ {param_name}: 'demo' }}]; }}\n"
                f"export default function StaticDemoDetail() {{ return <div style={{{{padding:'2rem',fontFamily:'sans-serif'}}}}>Static Demo Detail Preview</div>; }}\n",
                encoding="utf-8",
            )
        else:
            param_name = parts[0][1:-1]
            txt = f"export function generateStaticParams() {{ return [{{ {param_name}: 'demo' }}]; }}\n" + txt
            page_file.write_text(txt, encoding="utf-8")

def publish_out(out_dir: Path, demo_name: str):
    stage = STAGING / demo_name
    if stage.exists():
        subprocess.run(["cmd", "/c", "rmdir", "/s", "/q", str(stage)], check=True)
    shutil.copytree(out_dir, stage)
    (stage / ".nojekyll").write_text("", encoding="utf-8")
    wf = stage / ".github" / "workflows" / "deploy-pages.yml"
    wf.parent.mkdir(parents=True, exist_ok=True)
    wf.write_text(WORKFLOW_YML, encoding="utf-8")

    chk = subprocess.run(["gh", "repo", "view", f"KTejaReddy/{demo_name}"], capture_output=True, text=True)
    if chk.returncode != 0:
        subprocess.run(["gh", "repo", "create", f"KTejaReddy/{demo_name}", "--public", "--description", f"Static frontend demo for {demo_name}"], check=True)
    r1 = subprocess.run(["gh", "api", "-X", "POST", f"repos/KTejaReddy/{demo_name}/pages", "-f", "build_type=workflow"], capture_output=True, text=True)
    if r1.returncode != 0 and "already exists" not in r1.stderr.lower():
        subprocess.run(["gh", "api", "-X", "PUT", f"repos/KTejaReddy/{demo_name}/pages", "-f", "build_type=workflow"], capture_output=True, text=True)

    subprocess.run(["git", "init", "-b", "main"], cwd=stage, check=True)
    subprocess.run(["git", "add", "."], cwd=stage, check=True)
    subprocess.run(["git", "commit", "-m", f"Deploy {demo_name} static frontend"], cwd=stage, check=True)
    subprocess.run(["git", "remote", "add", "origin", f"https://github.com/KTejaReddy/{demo_name}.git"], cwd=stage, check=True)
    subprocess.run(["git", "push", "-u", "origin", "main", "--force"], cwd=stage, check=True)
    print(f"DEPLOYED {demo_name}", flush=True)

def build_techflux():
    print("=== Building techflux-demo ===", flush=True)
    bdir = STAGING / "_build_techflux"
    prepare_build_dir(Path(r"T:\TechFLUX"), bdir)
    add_static_params_to_dynamic_pages(bdir / "src" / "app")
    (bdir / "next.config.ts").write_text("""import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/techflux-demo",
  assetPrefix: "/techflux-demo",
  images: { unoptimized: true },
  typescript: { ignoreBuildErrors: true },
};
export default nextConfig;
""", encoding="utf-8")
    prisma_ts = bdir / "src" / "lib" / "prisma.ts"
    if prisma_ts.exists():
        prisma_ts.write_text("""export const prisma: any = new Proxy({}, {
  get: (_t, prop) => {
    if (prop === '$queryRaw' || prop === '$executeRaw') return async () => [];
    return {
      findMany: async () => [],
      findFirst: async () => null,
      findUnique: async () => null,
      count: async () => 0,
      groupBy: async () => [],
      aggregate: async () => ({ _count: 0 }),
    };
  },
});
export default prisma;
""", encoding="utf-8")
    # Stub /api/events in src/app/page.tsx so no 404s occur in static demo
    page_tsx = bdir / "src" / "app" / "page.tsx"
    txt = page_tsx.read_text(encoding="utf-8")
    txt = txt.replace(
        "fetch(`/api/events${type}`)",
        "Promise.resolve({ json: () => Promise.resolve({ data: [] }) })"
    )
    page_tsx.write_text(txt, encoding="utf-8")
    subprocess.run(["cmd", "/c", "npx next build"], cwd=bdir, check=True)
    publish_out(bdir / "out", "techflux-demo")

def build_aidex():
    print("=== Building aidex-demo ===", flush=True)
    bdir = STAGING / "_build_aidex"
    prepare_build_dir(Path(r"T:\skills\apps\web"), bdir)
    add_static_params_to_dynamic_pages(bdir / "src" / "app")
    (bdir / "next.config.js").write_text("""/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: '/aidex-demo',
  assetPrefix: '/aidex-demo',
  images: { unoptimized: true },
  typescript: { ignoreBuildErrors: true },
};
module.exports = nextConfig;
""", encoding="utf-8")
    # Stub apiFetch in src/lib/api.ts
    api_ts = bdir / "src" / "lib" / "api.ts"
    txt = api_ts.read_text(encoding="utf-8")
    demo_stub = """async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  if (path.includes('/categories')) {
    return { categories: [{ id: 1, name: 'Software Development', slug: 'software-development', count: 24 }, { id: 2, name: 'Cybersecurity', slug: 'cybersecurity', count: 14 }] } as unknown as T;
  }
  if (path.includes('/skills') || path.includes('/search') || path.includes('/explore')) {
    return { skills: [{ id: 1, name: 'Code Review Assistant (Demo)', slug: 'code-review-demo', summary: 'Static demo fixture — backend indexing is offline.', category: 'Software Development', resource_type: 'skill', verified: true }], total: 1 } as unknown as T;
  }
  if (path.includes('/agents')) {
    return { agents: [{ id: 1, name: 'Research Agent (Demo)', slug: 'research-agent', summary: 'Static demo fixture.' }], total: 1 } as unknown as T;
  }
  if (path.includes('/slash-commands')) {
    return { commands: [{ id: 1, command: '/review', description: 'Run structured code review (Demo Fixture)' }], total: 1 } as unknown as T;
  }
  return { ok: true, items: [], total: 0 } as unknown as T;
"""
    txt = txt.replace("async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {", demo_stub + "\n/*")
    # Actually simpler: just replace apiFetch body cleanly by regex or wrap at top
    txt2 = api_ts.read_text(encoding="utf-8").replace(
        "const { method = 'GET', body, headers = {}, cache = 'no-store' } = options;",
        """if (typeof window !== 'undefined' || true) {
    if (path.includes('/categories')) return [{ id: 1, name: 'Software Development', slug: 'software-development', skill_count: 24 }, { id: 2, name: 'Cybersecurity', slug: 'cybersecurity', skill_count: 14 }] as unknown as T;
    if (path.includes('/agents')) return { items: [{ id: 1, name: 'Research Agent (Demo)', slug: 'research-agent', summary: 'Static demo fixture.' }], total: 1 } as unknown as T;
    if (path.includes('/slash-commands')) return { items: [{ id: 1, command: '/review', description: 'Run structured code review (Demo Fixture)' }], total: 1 } as unknown as T;
    if (path.includes('/skills') || path.includes('/search') || path.includes('/explore')) return { items: [{ id: 1, name: 'Code Review Assistant (Demo)', slug: 'code-review-demo', summary: 'Static demo fixture — backend indexing is offline.', category: 'Software Development', resource_type: 'skill', verified: true }], total: 1 } as unknown as T;
    return { ok: true, items: [], total: 0 } as unknown as T;
  }
  const { method = 'GET', body, headers = {}, cache = 'no-store' } = options;"""
    )
    api_ts.write_text(txt2, encoding="utf-8")
    subprocess.run(["cmd", "/c", "npx next build"], cwd=bdir, check=True)
    publish_out(bdir / "out", "aidex-demo")

if __name__ == "__main__":
    build_techflux()
    build_aidex()
