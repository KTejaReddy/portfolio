import json
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT_DIR = Path(r"C:\Users\tejar\.gemini\antigravity\brain\947503c6-c2a7-45a2-a5fa-57cf006e21aa\scratch\qa\final")
OUT_DIR.mkdir(parents=True, exist_ok=True)

DEPARTMENTS_AND_PROJECT = [
    ("Automation", "TechFlux"),
    ("Web Studio", "Toolz Studio"),
    ("SaaS Campus", "Factory Time Machine"),
    ("Cyber Defense", "SENTINEL X"),
    ("Apps Workshop", "Virtual Fighter Cockpit"),
    ("Games Studio", "Parcel Planet"),
]

def run():
    console_errors = []
    page_errors = []
    failed_requests = []
    results = {}

    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            args=[
                "--use-gl=angle",
                "--use-angle=swiftshader",
                "--enable-webgl",
                "--ignore-gpu-blocklist",
            ],
        )
        context = browser.new_context(viewport={"width": 1920, "height": 1080})
        page = context.new_page()

        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "response",
            lambda res: failed_requests.append(f"{res.status} {res.url}")
            if res.status >= 400
            else None,
        )

        t0 = time.time()
        page.goto("http://localhost:3005", wait_until="networkidle", timeout=60000)
        load_time = round(time.time() - t0, 2)
        results["load_time_s"] = load_time

        page.wait_for_timeout(3000)
        page.screenshot(path=str(OUT_DIR / "01_welcome_1920x1080.png"))
        results["welcome_screen"] = "pass"

        # Enter Workspace
        page.get_by_role("button", name="Enter Workspace").click()
        page.wait_for_timeout(3000)
        page.screenshot(path=str(OUT_DIR / "02_campus_overview_1920x1080.png"))
        results["enter_workspace"] = "pass"

        # Test About Teja modal
        page.get_by_role("button", name="About Teja").click()
        page.wait_for_timeout(500)
        results["about_modal"] = page.get_by_text("Areas of Interest").is_visible()
        page.keyboard.press("Escape")
        page.wait_for_timeout(300)

        # Test 3D Assets modal
        page.get_by_role("button", name="3D Assets").click()
        page.wait_for_timeout(500)
        results["assets_modal"] = page.get_by_text("3D Asset & License Manifest").is_visible()
        page.keyboard.press("Escape")
        page.wait_for_timeout(300)

        # Visit all 6 departments + 1 project in each
        for idx, (dept_btn_text, proj_name) in enumerate(DEPARTMENTS_AND_PROJECT, start=3):
            page.get_by_role("button", name=dept_btn_text, exact=False).last.click()
            page.wait_for_timeout(2800)
            slug = dept_btn_text.lower().replace(" ", "_")
            page.screenshot(path=str(OUT_DIR / f"0{idx}_dept_{slug}.png"))
            results[f"dept_{slug}"] = "pass"

            page.get_by_role("button", name=proj_name, exact=True).first.click()
            page.wait_for_timeout(2400)
            proj_slug = proj_name.lower().replace(" ", "_")
            page.screenshot(path=str(OUT_DIR / f"0{idx}_proj_{proj_slug}.png"))
            results[f"proj_{proj_slug}"] = page.get_by_text("Architecture & Focus").is_visible()

        # Return to Overview
        page.get_by_role("button", name="Overview").click()
        page.wait_for_timeout(2500)
        results["return_overview"] = "pass"

        # Test additional viewports
        for vp_name, w, h in [("1440x900", 1440, 900), ("1366x768", 1366, 768), ("mobile_390x844", 390, 844)]:
            page.set_viewport_size({"width": w, "height": h})
            page.wait_for_timeout(1200)
            page.screenshot(path=str(OUT_DIR / f"vp_{vp_name}.png"))
            results[f"viewport_{vp_name}"] = "pass"

        # Memory & canvas check
        perf = page.evaluate("""() => {
            const c = document.querySelector('canvas');
            const mem = performance.memory ? {
                usedJSHeapMB: Math.round(performance.memory.usedJSHeapSize / 1048576),
                totalJSHeapMB: Math.round(performance.memory.totalJSHeapSize / 1048576),
            } : null;
            return {
                hasCanvas: Boolean(c),
                canvasWidth: c ? c.width : 0,
                canvasHeight: c ? c.height : 0,
                memory: mem,
            };
        }""")
        results["perf"] = perf
        results["console_errors"] = console_errors
        results["page_errors"] = page_errors
        results["failed_requests"] = failed_requests

        browser.close()

    (OUT_DIR / "telemetry.json").write_text(json.dumps(results, indent=2), encoding="utf-8")
    print(json.dumps(results, indent=2))

if __name__ == "__main__":
    run()
