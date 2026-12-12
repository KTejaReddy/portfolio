import functools
import http.server
import socketserver
import threading
import time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

OUT_ROOT = Path("t:/portfolio/public/projects")
MANIFEST = []

def save_webp(page, slug: str, filename: str, title: str):
    dest_dir = OUT_ROOT / slug
    dest_dir.mkdir(parents=True, exist_ok=True)
    png_path = dest_dir / f"{filename}.png"
    webp_path = dest_dir / f"{filename}.webp"
    page.screenshot(path=str(png_path))
    with Image.open(png_path) as im:
        im.save(webp_path, "WEBP", quality=86, method=6)
        w, h = im.size
    png_path.unlink(missing_ok=True)
    MANIFEST.append({
        "slug": slug,
        "title": title,
        "path": f"/projects/{slug}/{filename}.webp",
        "width": w,
        "height": h,
        "status": "captured",
    })
    print(f"  Captured {slug}/{filename}.webp ({w}x{h})")

def serve_dir(directory: str, port: int):
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=directory)
    httpd = socketserver.TCPServer(("127.0.0.1", port), handler)
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd

def run():
    servers = []
    try:
        servers.append(serve_dir(r"T:\TechXplain\dist", 4101))
        servers.append(serve_dir(r"T:\virtual cockpit\dist", 4102))
        servers.append(serve_dir(r"T:\planet parcel\dist", 4103))
        servers.append(serve_dir(r"T:\jungle-relic-run-cd69f16a-2d86-4a81-839d-5c02977870dd\dist", 4104))

        with sync_playwright() as p:
            browser = p.chromium.launch(
                channel="chrome",
                headless=True,
                args=["--enable-webgl", "--ignore-gpu-blocklist"],
            )
            ctx = browser.new_context(viewport={"width": 1600, "height": 1000})
            page = ctx.new_page()

            # 1. TechXplain
            print("=== TechXplain ===")
            page.goto("http://127.0.0.1:4101/", wait_until="networkidle", timeout=30000)
            page.wait_for_timeout(1200)
            save_webp(page, "techxplain", "homepage", "TechXplain — Visual Technical Glossary Home")
            # Click first concept card/link if available
            first_btn = page.locator("a, button").filter(has_text="API").first
            if first_btn.count() > 0:
                first_btn.click()
                page.wait_for_timeout(800)
                save_webp(page, "techxplain", "concept-view", "TechXplain — Concept Explanation & Diagram")

            # 2. Toolz Studio (live verified URL)
            print("=== Toolz Studio ===")
            page.goto("https://toolz-studio-nine.vercel.app/", wait_until="networkidle", timeout=30000)
            page.wait_for_timeout(1200)
            save_webp(page, "toolz-studio", "directory-home", "Toolz Studio — Curated AI Tools Directory")
            free_btn = page.get_by_role("button", name="Free", exact=True).first
            if free_btn.count() > 0:
                free_btn.click()
                page.wait_for_timeout(700)
                save_webp(page, "toolz-studio", "filtered-tools", "Toolz Studio — Filtered Free AI Tools")

            # 3. Virtual Fighter Cockpit
            print("=== Virtual Fighter Cockpit ===")
            page.goto("http://127.0.0.1:4102/", wait_until="networkidle", timeout=30000)
            page.wait_for_timeout(1800)
            save_webp(page, "virtual-fighter-cockpit", "cockpit-hud", "Virtual Fighter Cockpit — Main 3D Cockpit & HUD")

            # 4. Parcel Planet
            print("=== Parcel Planet ===")
            page.goto("http://127.0.0.1:4103/", wait_until="networkidle", timeout=30000)
            page.wait_for_timeout(2000)
            save_webp(page, "parcel-planet", "earth-overview", "Parcel Planet — Low-Poly Earth & Logistics Interface")

            # 5. Jungle Runner
            print("=== Jungle Runner ===")
            page.goto("http://127.0.0.1:4104/", wait_until="networkidle", timeout=30000)
            page.wait_for_timeout(1800)
            save_webp(page, "jungle-runner", "game-screen", "Jungle Runner — Main Game Screen")

            browser.close()
    finally:
        for s in servers:
            s.shutdown()

    import json
    Path("t:/portfolio/scripts/batch1_manifest.json").write_text(json.dumps(MANIFEST, indent=2))
    print(f"Batch 1 complete: {len(MANIFEST)} screenshots")

if __name__ == "__main__":
    run()
