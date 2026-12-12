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
        def send_error(self, code, message=None, explain=None):
            if code == 404:
                self.path = "/index.html"
                return self.do_GET()
            super().send_error(code, message, explain)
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
        # Start TechFLUX on 3102
        p_tf = subprocess.Popen(["cmd", "/c", "npx next start -p 3102"], cwd=r"T:\TechFLUX", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        procs.append(p_tf)
        # Start AIDex on 3103
        p_ai = subprocess.Popen(["cmd", "/c", "npx next start -p 3103"], cwd=r"T:\skills\apps\web", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        procs.append(p_ai)
        # Start Gold Algo Trader via vite preview on 4175
        p_gt = subprocess.Popen(["cmd", "/c", "npx vite preview --port 4175 --host 127.0.0.1"], cwd=r"T:\auto trader\frontend", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        procs.append(p_gt)

        time.sleep(4.5)

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True, args=["--enable-webgl", "--ignore-gpu-blocklist"])
            ctx = browser.new_context(viewport={"width": 1600, "height": 1000})

            # 1. EchoScape Demo Room
            srv = serve_dir(r"T:\EchoScape\frontend\dist", 4301)
            page = ctx.new_page()
            try:
                page.goto("http://127.0.0.1:4301/", wait_until="domcontentloaded", timeout=15000)
                page.wait_for_timeout(1500)
                save_webp(page, ROOT / "echoscape" / "dashboard.webp")
                demo_btn = page.locator("button:has-text('Try the Demo Room'), a:has-text('Try the Demo Room')").first
                if demo_btn.count() > 0:
                    demo_btn.click(force=True)
                    page.wait_for_timeout(2500)
                    save_webp(page, ROOT / "echoscape" / "demo-room-3d.webp")
            except Exception as e:
                print("echoscape err:", e, flush=True)
            page.close()

            # 2. TechFLUX
            page = ctx.new_page()
            try:
                page.goto("http://127.0.0.1:3102/", wait_until="domcontentloaded", timeout=15000)
                page.wait_for_timeout(2000)
                print("techflux title/len:", page.title(), page.evaluate("document.body.innerText.trim().length"), flush=True)
                save_webp(page, ROOT / "techflux" / "homepage.webp")
            except Exception as e:
                print("techflux err:", e, flush=True)
            page.close()

            # 3. AIDex
            page = ctx.new_page()
            try:
                page.goto("http://127.0.0.1:3103/", wait_until="domcontentloaded", timeout=15000)
                page.wait_for_timeout(2000)
                print("aidex title/len:", page.title(), page.evaluate("document.body.innerText.trim().length"), flush=True)
                save_webp(page, ROOT / "aidex" / "homepage.webp")
                page.mouse.wheel(0, 600)
                page.wait_for_timeout(700)
                save_webp(page, ROOT / "aidex" / "skills-catalog.webp")
            except Exception as e:
                print("aidex err:", e, flush=True)
            page.close()

            # 4. Gold Algo Trader
            page = ctx.new_page()
            errs = []
            page.on("pageerror", lambda err: errs.append(str(err)))
            try:
                page.goto("http://127.0.0.1:4175/", wait_until="domcontentloaded", timeout=15000)
                page.wait_for_timeout(2500)
                print("gold-trader len:", page.evaluate("document.body.innerText.trim().length"), "errs:", errs[:2], flush=True)
                save_webp(page, ROOT / "gold-algo-trader" / "dashboard.webp")
            except Exception as e:
                print("gold-trader err:", e, flush=True)
            page.close()

            browser.close()
    finally:
        for pr in procs:
            pr.terminate()

if __name__ == "__main__":
    main()
