import os, threading, functools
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
    print(f"SAVED {out_path} ({out_path.stat().st_size//1024}KB)")

def capture_spa(ctx, slug: str, dist_dir: str, port: int, extra_clicks=None):
    srv = serve_dir(dist_dir, port)
    page = ctx.new_page()
    try:
        url = f"http://127.0.0.1:{port}/"
        page.goto(url, wait_until="networkidle", timeout=20000)
        page.wait_for_timeout(1600)
        body_len = page.evaluate("document.body.innerText.trim().length")
        print(f"[{slug}] initial body_len={body_len}")
        save_webp(page, ROOT / slug / "dashboard.webp")

        # Try clicking nav/tab links to capture 2 more distinct views
        if extra_clicks:
            for idx, (fname, selectors) in enumerate(extra_clicks):
                clicked = False
                for sel in selectors:
                    try:
                        loc = page.locator(sel).first
                        if loc.count() > 0 and loc.is_visible():
                            loc.click(force=True)
                            page.wait_for_timeout(1200)
                            save_webp(page, ROOT / slug / fname)
                            clicked = True
                            break
                    except Exception:
                        pass
                if not clicked:
                    print(f"[{slug}] skip {fname} (no matching visible nav)")
        else:
            # Generic nav discovery: find up to 2 distinct nav links/buttons
            nav_items = page.locator("nav a, nav button, aside a, aside button, [role='tab']")
            seen = set()
            saved = 0
            for i in range(min(nav_items.count(), 12)):
                if saved >= 2:
                    break
                el = nav_items.nth(i)
                try:
                    if not el.is_visible():
                        continue
                    txt = (el.inner_text() or "").strip()
                    if not txt or len(txt) > 30 or txt.lower() in seen or txt.lower() in ("home", "dashboard", "overview"):
                        continue
                    seen.add(txt.lower())
                    el.click(force=True)
                    page.wait_for_timeout(1100)
                    safe_name = "".join(c if c.isalnum() else "-" for c in txt.lower()).strip("-") or f"view-{saved+2}"
                    save_webp(page, ROOT / slug / f"{safe_name}.webp")
                    saved += 1
                except Exception:
                    pass
    except Exception as e:
        print(f"[{slug}] ERR: {e}")
    finally:
        page.close()
        srv.shutdown()

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            args=[
                "--use-fake-ui-for-media-stream",
                "--use-fake-device-for-media-stream",
                "--enable-webgl",
                "--ignore-gpu-blocklist",
            ]
        )
        ctx = browser.new_context(viewport={"width": 1600, "height": 1000}, permissions=["camera"])

        # 1. Virtual Fighter Cockpit -> click ENABLE CAMERA then SKIP -> ENTER COCKPIT
        srv = serve_dir(r"T:\virtual cockpit\dist", 4201)
        page = ctx.new_page()
        try:
            page.goto("http://127.0.0.1:4201/", wait_until="domcontentloaded", timeout=15000)
            page.wait_for_timeout(1200)
            page.locator("button:has-text('ENABLE CAMERA')").first.click(force=True)
            page.wait_for_timeout(1500)
            skip_btn = page.locator("button:has-text('SKIP')").first
            if skip_btn.count() > 0:
                skip_btn.click(force=True)
                page.wait_for_timeout(2500)
            save_webp(page, ROOT / "virtual-fighter-cockpit" / "cockpit-hud.webp")
        except Exception as e:
            print("cockpit err:", e)
        page.close()
        srv.shutdown()

        # 2. Parcel Planet extra views
        srv = serve_dir(r"T:\planet parcel\dist", 4202)
        page = ctx.new_page()
        try:
            page.goto("http://127.0.0.1:4202/", wait_until="domcontentloaded", timeout=15000)
            page.wait_for_timeout(2000)
            skip = page.get_by_text("Skip", exact=True).first
            if skip.count() > 0:
                skip.click(force=True)
                page.wait_for_timeout(600)
            save_webp(page, ROOT / "parcel-planet" / "earth-overview.webp")
            page.locator("button:has-text('Build')").first.click(force=True)
            page.wait_for_timeout(800)
            save_webp(page, ROOT / "parcel-planet" / "build-menu.webp")
            page.locator("button:has-text('Logistics')").first.click(force=True)
            page.wait_for_timeout(800)
            save_webp(page, ROOT / "parcel-planet" / "logistics-panel.webp")
        except Exception as e:
            print("parcel err:", e)
        page.close()
        srv.shutdown()

        # 3. Ten Vite SPA dist apps
        apps = [
            ("privacyos", r"T:\PrivacyOS\dashboard\dist", 4203),
            ("gold-algo-trader", r"T:\auto trader\frontend\dist", 4204),
            ("scilens", r"T:\CSE Scientific Knowledge Discovery using Retrieval-Augmented NLP and Semantic Citation Analysis\frontend\dist", 4205),
            ("cloudpilot", r"T:\CSE Intelligent Cloud Resource Scaling using Predictive Workload Forecasting and Container Orchestration\frontend\dist", 4206),
            ("factory-time-machine", r"T:\Factory Time Machine\frontend\dist", 4207),
            ("sentinel-x", r"T:\SENTINEL X\apps\web\dist", 4208),
            ("sentinelforge-ai", r"T:\SentinelForge AI\frontend\dist", 4209),
            ("sentinelhive", r"T:\Cyber Dynamic Adaptive Honeypot System for Campus Resource Help Portals\frontend\dist", 4210),
            ("mentor-ai-studio", r"T:\ai mentor studio v2 - Copy\frontend\dist", 4211),
            ("echoscape", r"T:\EchoScape\frontend\dist", 4212),
        ]
        for slug, dist_dir, port in apps:
            capture_spa(ctx, slug, dist_dir, port)

        browser.close()

if __name__ == "__main__":
    main()
