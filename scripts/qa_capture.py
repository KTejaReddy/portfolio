import json
import os
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT_DIR = Path(r"C:\Users\tejar\.gemini\antigravity\brain\947503c6-c2a7-45a2-a5fa-57cf006e21aa\scratch\qa\baseline")
OUT_DIR.mkdir(parents=True, exist_ok=True)

DEPARTMENTS = [
    "Automation",
    "Web Studio",
    "SaaS Campus",
    "Cyber Defense",
    "Apps Workshop",
    "Games Studio",
]

def run():
    console_errors = []
    page_errors = []
    failed_requests = []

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
        page.goto("http://localhost:3000", wait_until="networkidle", timeout=60000)
        load_time = round(time.time() - t0, 2)

        # Wait for 3D scene ready
        page.wait_for_timeout(3500)
        page.screenshot(path=str(OUT_DIR / "01_welcome_1920x1080.png"))

        # Enter Workspace
        enter_btn = page.get_by_role("button", name="Enter Workspace")
        enter_btn.click()
        page.wait_for_timeout(2500)
        page.screenshot(path=str(OUT_DIR / "02_campus_overview.png"))

        # Visit each department
        for idx, dept_name in enumerate(DEPARTMENTS, start=3):
            btn = page.get_by_role("button", name=dept_name, exact=False).first
            btn.click()
            page.wait_for_timeout(2200)
            slug = dept_name.lower().replace(" ", "_")
            page.screenshot(path=str(OUT_DIR / f"0{idx}_{slug}.png"))

        # Click a project inside Games Studio (Parcel Planet)
        proj_btn = page.get_by_role("button", name="Parcel Planet").first
        proj_btn.click()
        page.wait_for_timeout(2200)
        page.screenshot(path=str(OUT_DIR / "09_project_parcel_planet.png"))

        # Mobile viewport check
        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_timeout(1000)
        page.screenshot(path=str(OUT_DIR / "10_mobile_390x844.png"))

        browser.close()

    report = {
        "load_time_s": load_time,
        "console_errors": console_errors,
        "page_errors": page_errors,
        "failed_requests": failed_requests,
    }
    (OUT_DIR / "telemetry.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    run()
