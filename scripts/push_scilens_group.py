import subprocess
from pathlib import Path

scilens_dir = Path(r"T:\CSE Scientific Knowledge Discovery using Retrieval-Augmented NLP and Semantic Citation Analysis")
wf = scilens_dir / ".github" / "workflows" / "deploy-pages.yml"
wf.parent.mkdir(parents=True, exist_ok=True)
wf.write_text("""name: Deploy SciLens to GitHub Pages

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
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'
          cache-dependency-path: frontend/package-lock.json
      - working-directory: frontend
        run: npm ci
      - working-directory: frontend
        env:
          VITE_DEMO_MODE: 'true'
        run: npx vite build --base=/Scientific-Knowledge-Discovery-using-Retrieval-Augmented-NLP-and-Semantic-Citation-Analysis/
      - run: touch frontend/dist/.nojekyll
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./frontend/dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
""", encoding="utf-8")

targets = [
    (str(scilens_dir), "KTejaReddy/Scientific-Knowledge-Discovery-using-Retrieval-Augmented-NLP-and-Semantic-Citation-Analysis", "main", [".github/workflows/deploy-pages.yml", "frontend/src/App.tsx", "frontend/src/lib/api.ts"]),
    (r"T:\SENTINEL X", "KTejaReddy/SENTINEL-X", "master", [".github/workflows/deploy-pages.yml", "apps/web/src/main.tsx", "apps/web/src/api/client.ts"]),
    (r"T:\Cyber Dynamic Adaptive Honeypot System for Campus Resource Help Portals", "KTejaReddy/Dynamic-Adaptive-Honeypot-System-for-Campus-Resource-Help-Portals", "master", [".github/workflows/deploy-pages.yml", "frontend/src/main.tsx", "frontend/src/lib/api.ts"]),
]
for path, repo, branch, files in targets:
    r1 = subprocess.run(["gh", "api", "-X", "POST", f"repos/{repo}/pages", "-f", "build_type=workflow"], capture_output=True, text=True)
    if r1.returncode != 0 and "already exists" not in r1.stderr.lower():
        subprocess.run(["gh", "api", "-X", "PUT", f"repos/{repo}/pages", "-f", "build_type=workflow"], capture_output=True, text=True)
    subprocess.run(["git", "add", "-f"] + files, cwd=path, check=True)
    subprocess.run(["git", "commit", "-m", "Add static demo mode and GitHub Pages workflow"], cwd=path, capture_output=True, text=True)
    p = subprocess.run(["git", "push", "origin", f"HEAD:{branch}"], cwd=path, capture_output=True, text=True)
    print(repo, "push rc=", p.returncode, p.stderr.strip()[:120])
