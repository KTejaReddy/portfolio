import os, re, shutil, subprocess
from pathlib import Path

STAGING = Path(r"T:\_gh_pages_staging")
STAGING.mkdir(parents=True, exist_ok=True)

APPS = [
    ("mentor-ai-studio-demo", r"T:\ai mentor studio v2 - Copy\frontend", "npx vite build --base=/mentor-ai-studio-demo/"),
]

SECRET_PATTERNS = [
    re.compile(r"sk-[A-Za-z0-9]{20,}"),
    re.compile(r"ghp_[A-Za-z0-9]{20,}"),
    re.compile(r"gsk_[A-Za-z0-9]{20,}"),
    re.compile(r"AKIA[0-9A-Z]{16}"),
]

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

def scan_dist(dist_dir: Path):
    for f in dist_dir.rglob("*"):
        if not f.is_file():
            continue
        if f.suffix in (".map", ".env", ".db", ".sqlite"):
            f.unlink()
            continue
        if f.suffix in (".js", ".html", ".css", ".json"):
            txt = f.read_text(encoding="utf-8", errors="ignore")
            for pat in SECRET_PATTERNS:
                if pat.search(txt):
                    raise RuntimeError(f"Secret pattern {pat.pattern} found in {f}")

for demo_name, fe_dir, build_cmd in APPS:
    print(f"=== Building {demo_name} ===", flush=True)
    env = os.environ.copy()
    env["VITE_DEMO_MODE"] = "true"
    subprocess.run(["cmd", "/c", build_cmd], cwd=fe_dir, env=env, check=True)

    dist_dir = Path(fe_dir) / "dist"
    scan_dist(dist_dir)

    stage = STAGING / demo_name
    if stage.exists():
        subprocess.run(["cmd", "/c", "rmdir", "/s", "/q", str(stage)], check=True)
    shutil.copytree(dist_dir, stage)
    (stage / ".nojekyll").write_text("", encoding="utf-8")
    wf = stage / ".github" / "workflows" / "deploy-pages.yml"
    wf.parent.mkdir(parents=True, exist_ok=True)
    wf.write_text(WORKFLOW_YML, encoding="utf-8")

    # Create public repo if not exists
    chk = subprocess.run(["gh", "repo", "view", f"KTejaReddy/{demo_name}"], capture_output=True, text=True)
    if chk.returncode != 0:
        subprocess.run(["gh", "repo", "create", f"KTejaReddy/{demo_name}", "--public", "--description", f"Static frontend demo for {demo_name}"], check=True)

    # Enable Pages
    r1 = subprocess.run(["gh", "api", "-X", "POST", f"repos/KTejaReddy/{demo_name}/pages", "-f", "build_type=workflow"], capture_output=True, text=True)
    if r1.returncode != 0 and "already exists" not in r1.stderr.lower():
        subprocess.run(["gh", "api", "-X", "PUT", f"repos/KTejaReddy/{demo_name}/pages", "-f", "build_type=workflow"], capture_output=True, text=True)

    subprocess.run(["git", "init", "-b", "main"], cwd=stage, check=True)
    subprocess.run(["git", "add", "."], cwd=stage, check=True)
    subprocess.run(["git", "commit", "-m", f"Deploy {demo_name} static frontend"], cwd=stage, check=True)
    subprocess.run(["git", "remote", "add", "origin", f"https://github.com/KTejaReddy/{demo_name}.git"], cwd=stage, check=True)
    subprocess.run(["git", "push", "-u", "origin", "main", "--force"], cwd=stage, check=True)
    print(f"DEPLOYED {demo_name}", flush=True)
