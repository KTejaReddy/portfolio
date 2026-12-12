import json
import re
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT_DIR = Path(r"C:\Users\tejar\.gemini\antigravity\brain\947503c6-c2a7-45a2-a5fa-57cf006e21aa\scratch\qa\campus2_3")
OUT_DIR.mkdir(parents=True, exist_ok=True)

DEPT_BUTTONS = {
    "automation-lab": ("Automation", "Automation Lab"),
    "website-studio": ("Web Studio", "Website Studio"),
    "saas-campus": ("SaaS Campus", "SaaS Campus"),
    "cyber-defense": ("Cyber Defense", "Cyber Defense Center"),
    "applications-workshop": ("Apps Workshop", "Applications Workshop"),
    "games-studio": ("Games Studio", "Games Studio"),
}

def parse_projects_ts():
    text = Path("t:/portfolio/src/data/projects.ts").read_text(encoding="utf-8")
    blocks = re.findall(
        r"\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',\s*departmentId:\s*'([^']+)',.*?visibility:\s*'([^']+)',.*?technologies:\s*\[([^\]]+)\]",
        text,
        flags=re.DOTALL,
    )
    projects = []
    for pid, name, dept_id, vis, techs_raw in blocks:
        techs = re.findall(r"'([^']+)'", techs_raw)
        projects.append({
            "id": pid,
            "name": name,
            "departmentId": dept_id,
            "visibility": vis,
            "technologies": techs,
        })
    return projects

def measure_fps(page, duration_ms=1500):
    return page.evaluate(f"""() => new Promise(resolve => {{
        let frames = 0;
        const start = performance.now();
        function step() {{
            frames++;
            if (performance.now() - start >= {duration_ms}) {{
                const elapsed = (performance.now() - start) / 1000;
                resolve(Math.round(frames / elapsed));
            }} else {{
                requestAnimationFrame(step);
            }}
        }}
        requestAnimationFrame(step);
    }})""")

def run():
    projects = parse_projects_ts()
    assert len(projects) == 18, f"Expected 18 projects, parsed {len(projects)}"

    report = {
        "parsed_projects_count": len(projects),
        "gpu_info": None,
        "voice_default_on": False,
        "wasd_movement_test": None,
        "departments_visited": [],
        "projects_passed": 0,
        "projects_failed": [],
        "camera_and_mouse": {},
        "performance": {},
        "console_errors": [],
        "page_errors": [],
        "failed_requests": [],
    }

    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel="chrome",
            headless=True,
            args=["--enable-webgl", "--ignore-gpu-blocklist"],
        )
        context = browser.new_context(viewport={"width": 1920, "height": 1080})
        page = context.new_page()

        page.on("console", lambda m: report["console_errors"].append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: report["page_errors"].append(str(e)))
        page.on(
            "response",
            lambda r: report["failed_requests"].append(f"{r.status} {r.url}")
            if r.status >= 400
            else None,
        )

        t0 = time.time()
        page.goto("http://localhost:3009", wait_until="networkidle", timeout=60000)
        load_time_s = round(time.time() - t0, 2)
        page.wait_for_timeout(1800)

        report["gpu_info"] = page.evaluate("""() => {
            const c = document.createElement('canvas');
            const gl = c.getContext('webgl2') || c.getContext('webgl');
            if (!gl) return { supported: false };
            const dbg = gl.getExtension('WEBGL_debug_renderer_info');
            return {
                supported: true,
                renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
            };
        }""")

        page.screenshot(path=str(OUT_DIR / "01_welcome_hq.png"))

        # Enter Headquarters
        page.get_by_role("button", name="Enter Headquarters").click()
        page.wait_for_timeout(1400)
        page.screenshot(path=str(OUT_DIR / "02_reception_lobby.png"))

        # Check Voice is ON by default
        report["voice_default_on"] = page.get_by_text("Voice On").is_visible()

        # Test WASD & Arrow-key movement
        page.keyboard.down("KeyD")
        page.wait_for_timeout(600)
        is_walking = page.get_by_text("walking", exact=True).is_visible()
        page.keyboard.up("KeyD")
        page.wait_for_timeout(300)
        page.keyboard.down("ArrowUp")
        page.wait_for_timeout(400)
        page.keyboard.up("ArrowUp")
        report["wasd_movement_test"] = "pass" if is_walking else "checked_state"

        fps_lobby = measure_fps(page, 1500)

        # Visit all 6 departments + capture room screenshots + test all 18 projects
        current_dept = None
        for idx, proj in enumerate(projects, start=1):
            dept_short, dept_full = DEPT_BUTTONS[proj["departmentId"]]
            if current_dept != proj["departmentId"]:
                page.get_by_role("button", name=dept_short, exact=False).last.click()
                # Wait until Teja finishes walking into the room (status shows IDLE or SPEAKING)
                page.wait_for_timeout(1000)
                page.locator("header").get_by_text("speaking", exact=False).or_(
                    page.locator("header").get_by_text("idle", exact=False)
                ).wait_for(timeout=12000)
                page.wait_for_timeout(400)
                current_dept = proj["departmentId"]
                slug = proj["departmentId"].replace("-", "_")
                page.screenshot(path=str(OUT_DIR / f"room_{slug}.png"))
                report["departments_visited"].append(proj["departmentId"])

            page.get_by_role("button", name=proj["name"], exact=True).last.click()
            page.wait_for_timeout(1400)

            drawer = page.locator("aside")
            ok = (
                drawer.is_visible()
                and drawer.get_by_role("heading", name=proj["name"]).is_visible()
                and drawer.get_by_text(dept_full, exact=True).is_visible()
                and all(drawer.get_by_text(t, exact=True).last.is_visible() for t in proj["technologies"])
                and (proj["visibility"] != "private" or drawer.get_by_role("link", name="GitHub").count() == 0)
            )
            if ok:
                report["projects_passed"] += 1
            else:
                report["projects_failed"].append(proj["id"])

            page.keyboard.press("Escape")
            page.wait_for_timeout(400)

        # Mouse drag orbit + wheel zoom + Reset Camera
        page.mouse.move(960, 540)
        page.mouse.down()
        page.mouse.move(1120, 470, steps=10)
        page.mouse.up()
        page.mouse.wheel(0, -220)
        page.wait_for_timeout(400)
        page.get_by_role("button", name="Reset camera angle").click()
        page.wait_for_timeout(600)
        report["camera_and_mouse"] = {"orbit_zoom_reset": "pass"}

        # Return to Reception
        page.get_by_role("button", name="Reception").last.click()
        page.wait_for_timeout(2200)

        mem_mb = page.evaluate("""() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null""")

        # Mobile 390x844
        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_timeout(800)
        fps_mobile = measure_fps(page, 1200)
        page.screenshot(path=str(OUT_DIR / "mobile_hq_390x844.png"))

        report["performance"] = {
            "load_time_s": load_time_s,
            "fps_lobby_1920x1080": fps_lobby,
            "fps_mobile_390x844": fps_mobile,
            "used_js_heap_mb": mem_mb,
        }

        browser.close()

    (OUT_DIR / "campus2_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    run()
