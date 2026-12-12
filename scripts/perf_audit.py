import json
import sys
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

LABEL = sys.argv[1] if len(sys.argv) > 1 else "baseline"
OUT_DIR = Path(rf"C:\Users\tejar\.gemini\antigravity\brain\947503c6-c2a7-45a2-a5fa-57cf006e21aa\scratch\qa\perf_{LABEL}")
OUT_DIR.mkdir(parents=True, exist_ok=True)

SCENES = [
    ("reception", "Reception"),
    ("automation-lab", "Automation"),
    ("website-studio", "Web Studio"),
    ("saas-campus", "SaaS Campus"),
    ("cyber-defense", "Cyber Defense"),
    ("applications-workshop", "Apps Workshop"),
    ("games-studio", "Games Studio"),
]

def measure_fps_and_frametime(page, duration_ms=1600):
    return page.evaluate(f"""() => new Promise(resolve => {{
        const deltas = [];
        let last = performance.now();
        const start = last;
        function step(now) {{
            deltas.push(now - last);
            last = now;
            if (now - start >= {duration_ms}) {{
                const valid = deltas.slice(1);
                const avgMs = valid.reduce((a, b) => a + b, 0) / Math.max(1, valid.length);
                resolve({{
                    fps: Math.round(1000 / avgMs),
                    frameTimeMs: Math.round(avgMs * 10) / 10,
                }});
            }} else {{
                requestAnimationFrame(step);
            }}
        }}
        requestAnimationFrame(step);
    }})""")

def run():
    report = {
        "label": LABEL,
        "gpu_renderer": None,
        "load_time_s": 0,
        "desktop_rooms": {},
        "mobile_390x844": {},
        "console_errors": [],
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
        page.on(
            "response",
            lambda r: report["failed_requests"].append(f"{r.status} {r.url}")
            if r.status >= 400
            else None,
        )

        t0 = time.time()
        page.goto("http://localhost:3009", wait_until="networkidle", timeout=60000)
        report["load_time_s"] = round(time.time() - t0, 2)
        page.wait_for_timeout(1500)

        report["gpu_renderer"] = page.evaluate("""() => {
            const c = document.createElement('canvas');
            const gl = c.getContext('webgl2') || c.getContext('webgl');
            if (!gl) return 'none';
            const dbg = gl.getExtension('WEBGL_debug_renderer_info');
            return dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
        }""")

        page.get_by_role("button", name="Enter Headquarters").click()
        page.wait_for_timeout(1200)

        for room_id, btn_name in SCENES:
            if room_id != "reception":
                page.get_by_role("button", name=btn_name, exact=False).last.click()
                page.wait_for_timeout(1000)
                page.locator("header").get_by_text("speaking", exact=False).or_(
                    page.locator("header").get_by_text("idle", exact=False)
                ).wait_for(timeout=12000)
                page.wait_for_timeout(400)

            perf_stats = measure_fps_and_frametime(page, 1600)
            r3f = page.evaluate("() => window.__r3fPerf || null")
            heap_mb = page.evaluate("() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null")
            report["desktop_rooms"][room_id] = {
                **perf_stats,
                **(r3f or {}),
                "usedJSHeapMB": heap_mb,
            }
            if LABEL == "after":
                page.screenshot(path=str(OUT_DIR / f"after_{room_id}.png"))

        # Mobile 390x844 check in Reception
        page.get_by_role("button", name="Reception").last.click()
        page.wait_for_timeout(3000)
        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_timeout(800)
        mob_perf = measure_fps_and_frametime(page, 1600)
        mob_r3f = page.evaluate("() => window.__r3fPerf || null")
        report["mobile_390x844"] = {**mob_perf, **(mob_r3f or {})}

        browser.close()

    (OUT_DIR / "perf_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    run()
