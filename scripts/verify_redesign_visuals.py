import threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

OUT_DIR = r"T:\portfolio\out"
SHOTS = Path(r"C:\Users\tejar\.gemini\antigravity\brain\947503c6-c2a7-45a2-a5fa-57cf006e21aa\scratch\redesign5")
SHOTS.mkdir(parents=True, exist_ok=True)

class Q(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw): super().__init__(*a, directory=OUT_DIR, **kw)
    def log_message(self, *a): pass

srv = ThreadingHTTPServer(("127.0.0.1", 4420), Q)
threading.Thread(target=srv.serve_forever, daemon=True).start()

with sync_playwright() as p:
    b = p.chromium.launch(headless=True)

    # Desktop 1440x900
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.goto("http://127.0.0.1:4420/", wait_until="networkidle", timeout=20000)
    page.wait_for_timeout(700)
    page.screenshot(path=str(SHOTS / "desktop_home_hero.png"))
    page.evaluate("window.scrollTo(0, 1550)")
    page.wait_for_timeout(700)
    page.screenshot(path=str(SHOTS / "desktop_home_what_i_build.png"))
    page.evaluate("window.scrollTo(0, 3400)")
    page.wait_for_timeout(700)
    page.screenshot(path=str(SHOTS / "desktop_home_projects.png"))
    page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    page.wait_for_timeout(700)
    page.screenshot(path=str(SHOTS / "desktop_home_footer.png"))

    page.goto("http://127.0.0.1:4420/projects/", wait_until="networkidle", timeout=20000)
    page.wait_for_timeout(700)
    page.screenshot(path=str(SHOTS / "desktop_projects.png"))

    page.goto("http://127.0.0.1:4420/projects/cloudpilot/", wait_until="networkidle", timeout=20000)
    page.wait_for_timeout(700)
    page.screenshot(path=str(SHOTS / "desktop_cloudpilot.png"))

    page.goto("http://127.0.0.1:4420/about/", wait_until="networkidle", timeout=20000)
    page.wait_for_timeout(700)
    page.screenshot(path=str(SHOTS / "desktop_about.png"))
    ctx.close()

    # Mobile 390x844
    mctx = b.new_context(viewport={"width": 390, "height": 844})
    mpage = mctx.new_page()
    for name, route in [("mobile_home", "/"), ("mobile_projects", "/projects/"), ("mobile_cloudpilot", "/projects/cloudpilot/")]:
        mpage.goto(f"http://127.0.0.1:4420{route}", wait_until="networkidle", timeout=20000)
        mpage.wait_for_timeout(700)
        overflow = mpage.evaluate("document.documentElement.scrollWidth > window.innerWidth")
        mpage.screenshot(path=str(SHOTS / f"{name}.png"))
        print(f"SAVED {name} (horizontal_overflow={overflow})", flush=True)
    mctx.close()
    b.close()
print("ALL REDESIGN SHOTS SAVED", flush=True)
