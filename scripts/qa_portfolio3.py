import json
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT_DIR = Path(r"C:\Users\tejar\.gemini\antigravity\brain\947503c6-c2a7-45a2-a5fa-57cf006e21aa\scratch\qa\portfolio3")
OUT_DIR.mkdir(parents=True, exist_ok=True)

SLUGS = [
    ("privacyos", "private"),
    ("gold-algo-trader", "private"),
    ("techflux", "private"),
    ("techxplain", "public"),
    ("toolz-studio", "public"),
    ("aidex", "private"),
    ("scilens", "public"),
    ("cloudpilot", "public"),
    ("factory-time-machine", "public"),
    ("sentinel-x", "public"),
    ("sentinelforge-ai", "public"),
    ("sentinelhive", "public"),
    ("ai-guard", "public"),
    ("mentor-ai-studio", "private"),
    ("echoscape", "public"),
    ("virtual-fighter-cockpit", "public"),
    ("parcel-planet", "public"),
    ("jungle-runner", "public"),
]

SCREENSHOT_SLUGS = {"privacyos", "scilens", "sentinel-x", "parcel-planet"}

def run():
    report = {
        "home_has_canvas": None,
        "projects_count_on_index": 0,
        "slug_checks": [],
        "about_ok": False,
        "workspace_has_canvas": False,
        "seo_routes": {},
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
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        page.on("console", lambda m: report["console_errors"].append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: report["page_errors"].append(str(e)))
        page.on(
            "response",
            lambda r: report["failed_requests"].append(f"{r.status} {r.url}")
            if r.status >= 400
            else None,
        )

        # 1. Homepage (must NOT load 3D canvas)
        page.goto("http://localhost:3010/", wait_until="networkidle", timeout=60000)
        page.wait_for_timeout(600)
        report["home_has_canvas"] = page.locator("canvas").count() > 0
        page.screenshot(path=str(OUT_DIR / "01_home_hero.png"))

        # Scroll to What I Build & Featured Projects
        page.get_by_role("heading", name="What I Build").scroll_into_view_if_needed()
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT_DIR / "02_what_i_build.png"))

        page.get_by_role("heading", name="Featured Projects").scroll_into_view_if_needed()
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT_DIR / "03_featured_projects.png"))

        # 2. /projects directory
        page.goto("http://localhost:3010/projects", wait_until="networkidle")
        page.wait_for_timeout(500)
        report["projects_count_on_index"] = page.locator("article").count()
        page.screenshot(path=str(OUT_DIR / "04_projects_directory.png"))

        # 3. All 18 static /projects/[slug] pages
        for slug, vis in SLUGS:
            res = page.goto(f"http://localhost:3010/projects/{slug}", wait_until="networkidle")
            page.wait_for_timeout(300)
            html = page.content()
            private_safe = True
            if vis == "private":
                # Private repos must never expose private repo URLs
                for priv_name in ["PrivacyOS", "auto-trader", "TechFLUX", "AIDex", "AI-MENTOR-STUDIO"]:
                    if f"github.com/KTejaReddy/{priv_name}" in html:
                        private_safe = False

            ok = res.status == 200 and page.locator("h1").is_visible() and private_safe
            report["slug_checks"].append({"slug": slug, "status": res.status, "vis": vis, "ok": ok})
            if slug in SCREENSHOT_SLUGS:
                page.screenshot(path=str(OUT_DIR / f"proj_{slug}.png"))

        # 4. /about
        page.goto("http://localhost:3010/about", wait_until="networkidle")
        page.wait_for_timeout(400)
        report["about_ok"] = page.get_by_role("heading", name="How I Build").is_visible()
        page.screenshot(path=str(OUT_DIR / "05_about_page.png"))

        # 5. Mobile homepage (390x844)
        page.set_viewport_size({"width": 390, "height": 844})
        page.goto("http://localhost:3010/", wait_until="networkidle")
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT_DIR / "06_mobile_home.png"))

        # 6. /workspace (3D HQ entry point)
        page.set_viewport_size({"width": 1440, "height": 900})
        page.goto("http://localhost:3010/workspace", wait_until="networkidle", timeout=60000)
        page.wait_for_timeout(1500)
        report["workspace_has_canvas"] = page.locator("canvas").count() > 0
        page.screenshot(path=str(OUT_DIR / "07_workspace_entry.png"))

        # 7. SEO routes
        for route in ["/sitemap.xml", "/robots.txt", "/opengraph-image", "/icon.svg"]:
            r = page.request.get(f"http://localhost:3010{route}")
            report["seo_routes"][route] = r.status

        browser.close()

    (OUT_DIR / "portfolio3_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    run()
