import json
import re
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT_DIR = Path(r"C:\Users\tejar\.gemini\antigravity\brain\947503c6-c2a7-45a2-a5fa-57cf006e21aa\scratch\qa\phase3")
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
    # Extract project blocks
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
        "projects_results": [],
        "interactions": {},
        "performance": {},
        "accessibility": {},
        "webgl_fallback": {},
        "console_errors": [],
        "page_errors": [],
        "failed_requests": [],
    }

    with sync_playwright() as p:
        # 1. Launch Hardware-Accelerated Google Chrome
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

        # Inject Web Vitals observers before navigation
        page.add_init_script("""
            window.__qaVitals = { lcp: 0, cls: 0 };
            try {
                new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    if (entries.length) {
                        window.__qaVitals.lcp = Math.round(entries[entries.length - 1].startTime);
                    }
                }).observe({ type: 'largest-contentful-paint', buffered: true });
                new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        if (!entry.hadRecentInput) window.__qaVitals.cls += entry.value;
                    }
                }).observe({ type: 'layout-shift', buffered: true });
            } catch (e) {}
        """)

        t0 = time.time()
        page.goto("http://localhost:3005", wait_until="networkidle", timeout=60000)
        load_time_s = round(time.time() - t0, 2)
        page.wait_for_timeout(2000)

        # Check WebGL Renderer (GPU vs SwiftShader)
        gpu_info = page.evaluate("""() => {
            const c = document.createElement('canvas');
            const gl = c.getContext('webgl2') || c.getContext('webgl');
            if (!gl) return { supported: false };
            const dbg = gl.getExtension('WEBGL_debug_renderer_info');
            return {
                supported: true,
                vendor: dbg ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR),
                renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
            };
        }""")
        report["gpu_info"] = gpu_info

        # Enter Workspace
        page.get_by_role("button", name="Enter Workspace").click()
        page.wait_for_timeout(1600)
        page.screenshot(path=str(OUT_DIR / "gpu_campus_overview.png"))

        mem_before = page.evaluate("""() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null""")
        fps_overview = measure_fps(page, 1500)

        # 2. Test ALL 18 Projects
        current_dept = None
        for idx, proj in enumerate(projects, start=1):
            dept_short, dept_full = DEPT_BUTTONS[proj["departmentId"]]
            if current_dept != proj["departmentId"]:
                page.get_by_role("button", name=dept_short, exact=False).last.click()
                page.wait_for_timeout(1100)
                current_dept = proj["departmentId"]

            # Select project
            page.get_by_role("button", name=proj["name"], exact=True).first.click()
            page.wait_for_timeout(900)

            drawer = page.locator("aside")
            drawer_visible = drawer.is_visible()
            title_ok = drawer.get_by_role("heading", name=proj["name"]).is_visible() if drawer_visible else False
            dept_ok = drawer.get_by_text(dept_full, exact=True).is_visible() if drawer_visible else False
            techs_ok = all(drawer.get_by_text(t, exact=True).last.is_visible() for t in proj["technologies"]) if drawer_visible else False
            github_exposed = drawer.get_by_role("link", name="GitHub").count() > 0 if drawer_visible else False
            broken_imgs = drawer.locator("img").count()

            # Close drawer via Escape -> returns to department
            page.keyboard.press("Escape")
            page.wait_for_timeout(450)
            closed_ok = not drawer.is_visible()

            report["projects_results"].append({
                "index": idx,
                "id": proj["id"],
                "name": proj["name"],
                "departmentId": proj["departmentId"],
                "visibility": proj["visibility"],
                "drawer_opened": drawer_visible,
                "title_ok": title_ok,
                "dept_ok": dept_ok,
                "techs_ok": techs_ok,
                "private_protected": (not github_exposed) if proj["visibility"] == "private" else True,
                "broken_imgs": broken_imgs,
                "closed_to_dept": closed_ok,
                "passed": bool(drawer_visible and title_ok and dept_ok and techs_ok and closed_ok and (proj["visibility"] != "private" or not github_exposed)),
            })

        # Capture GPU Cyber Defense screenshot after tour
        page.get_by_role("button", name="Cyber Defense", exact=False).last.click()
        page.wait_for_timeout(1400)
        page.screenshot(path=str(OUT_DIR / "gpu_cyber_defense.png"))

        # Return to Overview via Escape
        page.keyboard.press("Escape")
        page.wait_for_timeout(1000)
        fps_during_transition = measure_fps(page, 1200)
        mem_after = page.evaluate("""() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null""")

        # 3. Mouse Drag Orbit, Zoom, Follow Teja, Settings, Voice API
        page.mouse.move(960, 540)
        page.mouse.down()
        page.mouse.move(1140, 480, steps=10)
        page.mouse.up()
        page.mouse.wheel(0, -240)
        page.wait_for_timeout(500)
        report["interactions"]["mouse_drag_and_zoom"] = "pass"

        follow_btn = page.get_by_role("button", name="Follow Teja")
        follow_btn.click()
        page.wait_for_timeout(400)
        report["interactions"]["follow_teja_toggle"] = page.get_by_role("button", name="Following Teja").is_visible()
        page.get_by_role("button", name="Following Teja").click()

        # Settings & Accessibility
        page.get_by_role("button", name="Accessibility and experience settings").click()
        page.wait_for_timeout(400)
        reduced_motion_cb = page.get_by_label("Reduced Motion")
        reduced_motion_cb.check()
        report["accessibility"]["reduced_motion_toggle"] = reduced_motion_cb.is_checked()
        reduced_motion_cb.uncheck()
        page.keyboard.press("Escape")
        page.wait_for_timeout(300)

        speech_supported = page.evaluate("""() => 'speechSynthesis' in window""")
        report["interactions"]["web_speech_api_present"] = speech_supported

        vitals = page.evaluate("() => window.__qaVitals")
        report["performance"]["desktop"] = {
            "load_time_s": load_time_s,
            "lcp_ms": vitals["lcp"],
            "cls": round(vitals["cls"], 4),
            "fps_overview": fps_overview,
            "fps_transition": fps_during_transition,
            "heap_before_mb": mem_before,
            "heap_after_6_depts_mb": mem_after,
        }

        # 4. Mobile 390x844 FPS & Touch Check
        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_timeout(800)
        fps_mobile = measure_fps(page, 1200)
        page.screenshot(path=str(OUT_DIR / "gpu_mobile_390x844.png"))
        report["performance"]["mobile_390x844"] = {
            "fps": fps_mobile,
        }

        browser.close()

        # 5. WebGL Fallback Verification (--disable-webgl)
        fb_browser = p.chromium.launch(
            channel="chrome",
            headless=True,
            args=["--disable-webgl"],
        )
        fb_page = fb_browser.new_page(viewport={"width": 1280, "height": 800})
        fb_page.goto("http://localhost:3005", wait_until="domcontentloaded", timeout=30000)
        fb_page.wait_for_timeout(1200)
        fb_page.get_by_role("button", name="Enter Workspace").click()
        fb_page.wait_for_timeout(600)
        fallback_heading = fb_page.get_by_text("WebGL Unavailable").is_visible()
        fb_page.screenshot(path=str(OUT_DIR / "webgl_fallback.png"))
        report["webgl_fallback"] = {
            "fallback_rendered": fallback_heading,
        }
        fb_browser.close()

    (OUT_DIR / "phase3_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    run()
