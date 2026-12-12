import os, subprocess, time, threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(r"T:\portfolio\public\projects")

def make_spa_handler(directory: str):
    class SpaHandler(SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=directory, **kwargs)
        def log_message(self, format, *args):
            pass
    return SpaHandler

def serve_dir(directory: str, port: int):
    server = ThreadingHTTPServer(("127.0.0.1", port), make_spa_handler(directory))
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return server

def save_webp(page, out_path: Path):
    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp = out_path.with_suffix(".png")
    page.screenshot(path=str(tmp), full_page=False)
    im = Image.open(tmp).convert("RGB")
    im.save(str(out_path), "WEBP", quality=86, method=6)
    tmp.unlink(missing_ok=True)
    print(f"SAVED {out_path} ({out_path.stat().st_size//1024}KB)", flush=True)

def main():
    procs = []
    try:
        # Try starting Gold Algo Trader backend on 8010
        gt_py = r"T:\auto trader\backend\.venv\Scripts\python.exe"
        if os.path.exists(gt_py):
            procs.append(subprocess.Popen(
                [gt_py, "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", "8010"],
                cwd=r"T:\auto trader\backend",
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
            ))
        # Gold Algo Trader frontend preview on 4176
        procs.append(subprocess.Popen(
            ["cmd", "/c", "npx vite preview --port 4176 --host 127.0.0.1"],
            cwd=r"T:\auto trader\frontend",
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        ))

        # Try starting CloudPilot backend (usually port 8000)
        cp_dir = r"T:\CSE Intelligent Cloud Resource Scaling using Predictive Workload Forecasting and Container Orchestration\backend"
        cp_py = os.path.join(cp_dir, ".venv", "Scripts", "python.exe")
        if os.path.exists(cp_py):
            procs.append(subprocess.Popen(
                [cp_py, "run.py"],
                cwd=cp_dir,
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
            ))
        cp_fe = r"T:\CSE Intelligent Cloud Resource Scaling using Predictive Workload Forecasting and Container Orchestration\frontend"
        procs.append(subprocess.Popen(
            ["cmd", "/c", "npx vite preview --port 4177 --host 127.0.0.1"],
            cwd=cp_fe,
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        ))

        time.sleep(5)

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            ctx = browser.new_context(viewport={"width": 1600, "height": 1000})

            # 1. AI Guard extension UI pages
            srv = serve_dir(r"T:\AI gaurd\dist", 4305)
            page = ctx.new_page()
            for sub, fname in [
                ("ui/dashboard/index.html", "dashboard.webp"),
                ("ui/privacy/index.html", "privacy-rules.webp"),
                ("ui/sandbox/index.html", "verification-sandbox.webp"),
            ]:
                try:
                    page.goto(f"http://127.0.0.1:4305/{sub}", wait_until="domcontentloaded", timeout=10000)
                    page.wait_for_timeout(1200)
                    save_webp(page, ROOT / "ai-guard" / fname)
                except Exception as e:
                    print(f"ai-guard {sub} err:", e, flush=True)
            page.close()

            # 2. Gold Algo Trader
            page = ctx.new_page()
            try:
                page.goto("http://127.0.0.1:4176/", wait_until="domcontentloaded", timeout=15000)
                page.wait_for_timeout(2000)
                save_webp(page, ROOT / "gold-algo-trader" / "dashboard.webp")
                for label, fname in [("Trading", "trading-terminal.webp"), ("Trade History", "trade-history.webp"), ("Settings", "risk-settings.webp")]:
                    btn = page.locator(f"nav a:has-text('{label}'), aside a:has-text('{label}'), button:has-text('{label}')").first
                    if btn.count() > 0:
                        btn.click(force=True)
                        page.wait_for_timeout(1200)
                        save_webp(page, ROOT / "gold-algo-trader" / fname)
            except Exception as e:
                print("gold-trader err:", e, flush=True)
            page.close()

            # 3. CloudPilot
            page = ctx.new_page()
            try:
                page.goto("http://127.0.0.1:4177/", wait_until="domcontentloaded", timeout=15000)
                page.wait_for_timeout(1500)
                # Click Cloud Admin demo account if present, then Sign in to Console
                admin_btn = page.locator("button:has-text('Cloud Admin')").first
                if admin_btn.count() > 0:
                    admin_btn.click(force=True)
                    page.wait_for_timeout(400)
                sign_in = page.locator("button:has-text('Sign in to Console')").first
                if sign_in.count() > 0:
                    sign_in.click(force=True)
                    page.wait_for_timeout(2500)
                save_webp(page, ROOT / "cloudpilot" / "dashboard.webp")
                # Try clicking nav tabs if signed in
                navs = page.locator("nav a, aside a, nav button, aside button")
                saved = 0
                seen = set()
                for i in range(min(navs.count(), 10)):
                    if saved >= 2: break
                    el = navs.nth(i)
                    if not el.is_visible(): continue
                    t = (el.inner_text() or "").strip()
                    if not t or len(t) > 25 or t.lower() in seen or "overview" in t.lower() or "dashboard" in t.lower(): continue
                    seen.add(t.lower())
                    el.click(force=True)
                    page.wait_for_timeout(1200)
                    sname = "".join(c if c.isalnum() else "-" for c in t.lower()).strip("-")
                    save_webp(page, ROOT / "cloudpilot" / f"{sname}.webp")
                    saved += 1
            except Exception as e:
                print("cloudpilot err:", e, flush=True)
            page.close()

            browser.close()
    finally:
        for pr in procs:
            pr.terminate()

if __name__ == "__main__":
    main()
