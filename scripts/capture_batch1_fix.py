import os, subprocess, time, json
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(r"T:\portfolio\public\projects")

def save_webp(page, out_path: Path):
    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp = out_path.with_suffix(".png")
    page.screenshot(path=str(tmp), full_page=False)
    im = Image.open(tmp).convert("RGB")
    im.save(str(out_path), "WEBP", quality=86, method=6)
    tmp.unlink(missing_ok=True)
    print(f"SAVED {out_path} ({im.size[0]}x{im.size[1]}, {out_path.stat().st_size//1024}KB)")

def main():
    procs = []
    try:
        # 1. toolz-studio (Next.js) on 3101
        p_toolz = subprocess.Popen(
            ["cmd", "/c", "npx next start -p 3101"],
            cwd=r"T:\toolz studio",
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )
        procs.append(p_toolz)

        # 2. jungle-runner root on 4102
        p_jungle = subprocess.Popen(
            ["python", "-m", "http.server", "4102"],
            cwd=r"T:\jungle-relic-run-cd69f16a-2d86-4a81-839d-5c02977870dd",
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )
        procs.append(p_jungle)

        # 3. parcel-planet dist on 4103
        p_parcel = subprocess.Popen(
            ["python", "-m", "http.server", "4103"],
            cwd=r"T:\planet parcel\dist",
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )
        procs.append(p_parcel)

        # 4. virtual-fighter-cockpit dist on 4104
        p_cockpit = subprocess.Popen(
            ["python", "-m", "http.server", "4104"],
            cwd=r"T:\virtual cockpit\dist",
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )
        procs.append(p_cockpit)

        time.sleep(3.5)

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

            # --- TOOLZ STUDIO ---
            page = ctx.new_page()
            try:
                page.goto("http://127.0.0.1:3101", wait_until="networkidle", timeout=20000)
                page.wait_for_timeout(1200)
                save_webp(page, ROOT / "toolz-studio" / "directory-home.webp")
                # Scroll or click category
                page.mouse.wheel(0, 650)
                page.wait_for_timeout(700)
                save_webp(page, ROOT / "toolz-studio" / "filtered-tools.webp")
            except Exception as e:
                print("toolz err:", e)
            page.close()

            # --- JUNGLE RUNNER ---
            page = ctx.new_page()
            try:
                page.goto("http://127.0.0.1:4102", wait_until="domcontentloaded", timeout=15000)
                page.wait_for_timeout(2000)
                save_webp(page, ROOT / "jungle-runner" / "title-screen.webp")
                # Click Start / Play or press Space/Enter
                btn = page.locator("button:has-text('Play'), button:has-text('Start'), button:has-text('RUN'), #start-btn, .start-btn").first
                if btn.count() > 0:
                    btn.click(force=True)
                else:
                    page.mouse.click(800, 500)
                    page.keyboard.press("Space")
                page.wait_for_timeout(1500)
                save_webp(page, ROOT / "jungle-runner" / "game-screen.webp")
            except Exception as e:
                print("jungle err:", e)
            page.close()

            # --- PARCEL PLANET ---
            page = ctx.new_page()
            try:
                page.goto("http://127.0.0.1:4103", wait_until="domcontentloaded", timeout=15000)
                page.wait_for_timeout(2200)
                # Dismiss tutorial if present
                skip = page.locator("button:has-text('Skip'), text=Skip").first
                if skip.count() > 0:
                    skip.click(force=True)
                    page.wait_for_timeout(600)
                save_webp(page, ROOT / "parcel-planet" / "earth-overview.webp")
                # Click Build tab
                build_btn = page.locator("button:has-text('Build')").first
                if build_btn.count() > 0:
                    build_btn.click(force=True)
                    page.wait_for_timeout(800)
                    save_webp(page, ROOT / "parcel-planet" / "build-menu.webp")
                # Click Logistics tab
                log_btn = page.locator("button:has-text('Logistics')").first
                if log_btn.count() > 0:
                    log_btn.click(force=True)
                    page.wait_for_timeout(800)
                    save_webp(page, ROOT / "parcel-planet" / "logistics-panel.webp")
            except Exception as e:
                print("parcel err:", e)
            page.close()

            # --- VIRTUAL FIGHTER COCKPIT ---
            page = ctx.new_page()
            try:
                page.goto("http://127.0.0.1:4104", wait_until="domcontentloaded", timeout=15000)
                page.wait_for_timeout(1500)
                save_webp(page, ROOT / "virtual-fighter-cockpit" / "launch-briefing.webp")
                enable_btn = page.locator("button:has-text('ENABLE CAMERA')").first
                if enable_btn.count() > 0:
                    enable_btn.click(force=True)
                    page.wait_for_timeout(3000)
                    save_webp(page, ROOT / "virtual-fighter-cockpit" / "cockpit-hud.webp")
            except Exception as e:
                print("cockpit err:", e)
            page.close()

            browser.close()
    finally:
        for pr in procs:
            pr.terminate()

if __name__ == "__main__":
    main()
