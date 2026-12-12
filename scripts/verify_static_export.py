import threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from PIL import Image
from playwright.sync_api import sync_playwright

OUT_DIR = r"T:\portfolio\out"
SLUGS = [
    "privacyos", "gold-algo-trader", "techflux", "techxplain",
    "toolz-studio", "aidex", "scilens", "cloudpilot",
    "factory-time-machine", "sentinel-x", "sentinelforge-ai", "sentinelhive",
    "ai-guard", "mentor-ai-studio", "echoscape", "virtual-fighter-cockpit",
    "parcel-planet", "jungle-runner",
]

class QuietHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=OUT_DIR, **kwargs)
    def log_message(self, format, *args):
        pass

def main():
    srv = ThreadingHTTPServer(("127.0.0.1", 4410), QuietHandler)
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()

    console_errors = []
    page_errors = []
    failed_requests = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--enable-webgl", "--ignore-gpu-blocklist"])
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()

        page.on("console", lambda msg: console_errors.append(f"{page.url}: {msg.text}") if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(f"{page.url}: {err}"))
        page.on("response", lambda res: failed_requests.append(f"{res.status} {res.url}") if res.status >= 400 and "nonexistent" not in res.url else None)

        # 1. Core routes
        for route in ["/", "/about/", "/projects/"]:
            resp = page.goto(f"http://127.0.0.1:4410{route}", wait_until="domcontentloaded", timeout=20000)
            page.wait_for_timeout(1200)
            assert resp and resp.status == 200, f"{route} returned {resp.status if resp else None}"
            print(f"OK {resp.status} {route}", flush=True)

        # 2. All 18 project routes + image integrity
        for slug in SLUGS:
            url = f"http://127.0.0.1:4410/projects/{slug}/"
            resp = page.goto(url, wait_until="networkidle", timeout=20000)
            assert resp and resp.status == 200, f"{slug} returned {resp.status if resp else None}"
            imgs = page.evaluate("""() => Array.from(document.querySelectorAll('img')).map(i => ({
                src: i.getAttribute('src'),
                complete: i.complete,
                w: i.naturalWidth,
                h: i.naturalHeight
            }))""")
            assert len(imgs) >= 1, f"{slug} has 0 <img> tags"
            showcase_imgs = [im for im in imgs if "/projects/showcase/" in (im["src"] or "")]
            assert len(showcase_imgs) == 1, f"{slug} missing AI showcase image: {imgs}"
            for im in imgs:
                assert im["complete"] and im["w"] > 0, f"{slug} broken img: {im}"
                src = im["src"] or ""
                assert "/images/shadow-spirit/" in src or "/projects/showcase/" in src, f"{slug} unexpected img: {src}"
            print(f"OK 200 /projects/{slug}/ (imgs={len(imgs)}, showcase={showcase_imgs[0]['w']}x{showcase_imgs[0]['h']})", flush=True)

        # 3. Save visual verification screenshot of /projects/cloudpilot/
        page.goto("http://127.0.0.1:4410/projects/cloudpilot/", wait_until="networkidle", timeout=20000)
        page.wait_for_timeout(500)
        tmp = Path(r"T:\portfolio\scripts\verify_cloudpilot_page.png")
        page.screenshot(path=str(tmp), full_page=False)

        browser.close()

    print(f"SUMMARY: console_errors={len(console_errors)}, page_errors={len(page_errors)}, failed_requests={len(failed_requests)}")
    for e in console_errors[:5]: print("  CONSOLE ERR:", e)
    for e in page_errors[:5]: print("  PAGE ERR:", e)
    for e in failed_requests[:5]: print("  FAILED REQ:", e)
    assert len(console_errors) == 0 and len(page_errors) == 0 and len(failed_requests) == 0

if __name__ == "__main__":
    main()
