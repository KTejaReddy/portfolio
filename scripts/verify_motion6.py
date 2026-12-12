import threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

SHOTS = Path(r"C:\Users\tejar\.gemini\antigravity\brain\947503c6-c2a7-45a2-a5fa-57cf006e21aa\scratch\motion6")
SHOTS.mkdir(parents=True, exist_ok=True)

class Q(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw): super().__init__(*a, directory=r"T:\portfolio\out", **kw)
    def log_message(self, *a): pass

srv = ThreadingHTTPServer(("127.0.0.1", 4425), Q)
threading.Thread(target=srv.serve_forever, daemon=True).start()

with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.goto("http://127.0.0.1:4425/", wait_until="domcontentloaded", timeout=20000)
    page.wait_for_timeout(180)
    page.screenshot(path=str(SHOTS / "hero_opening_180ms.png"))
    page.wait_for_timeout(600)
    page.screenshot(path=str(SHOTS / "hero_settled.png"))
    page.evaluate("window.scrollTo(0, 1200)")
    page.wait_for_timeout(700)
    page.screenshot(path=str(SHOTS / "what_i_build_revealed.png"))
    page.evaluate("window.scrollTo(0, 2300)")
    page.wait_for_timeout(700)
    page.screenshot(path=str(SHOTS / "shipped_revealed.png"))
    ctx.close()

    rctx = b.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    rpage = rctx.new_page()
    rpage.goto("http://127.0.0.1:4425/", wait_until="networkidle", timeout=20000)
    h1_opacity = rpage.evaluate('getComputedStyle(document.querySelector("h1")).opacity')
    print("REDUCED_MOTION h1_opacity:", h1_opacity, flush=True)
    assert float(h1_opacity) == 1.0
    rctx.close()

    mctx = b.new_context(viewport={"width": 390, "height": 844})
    mpage = mctx.new_page()
    mpage.goto("http://127.0.0.1:4425/", wait_until="networkidle", timeout=20000)
    mpage.wait_for_timeout(700)
    overflow = mpage.evaluate("document.documentElement.scrollWidth > window.innerWidth")
    mpage.screenshot(path=str(SHOTS / "mobile_home_motion.png"))
    print("MOBILE horizontal_overflow:", overflow, flush=True)
    assert not overflow
    mctx.close()
    b.close()
