import time, subprocess
from playwright.sync_api import sync_playwright

SITES = [
    ("privacyos", "https://ktejareddy.github.io/privacyos-demo/"),
    ("gold-algo-trader", "https://ktejareddy.github.io/gold-algo-trader-demo/"),
    ("techflux", "https://ktejareddy.github.io/techflux-demo/"),
    ("techxplain", "https://ktejareddy.github.io/TechXplain/"),
    ("toolz-studio", "https://ktejareddy.github.io/toolz-studio/"),
    ("aidex", "https://ktejareddy.github.io/aidex-demo/"),
    ("scilens", "https://ktejareddy.github.io/Scientific-Knowledge-Discovery-using-Retrieval-Augmented-NLP-and-Semantic-Citation-Analysis/"),
    ("cloudpilot", "https://ktejareddy.github.io/Intelligent-Cloud-Resource-Scaling-using-Predictive-Workload-Forecasting-and-Container-Orchestration/"),
    ("factory-time-machine", "https://ktejareddy.github.io/factory-time-machine/"),
    ("sentinel-x", "https://ktejareddy.github.io/SENTINEL-X/"),
    ("sentinelforge-ai", "https://ktejareddy.github.io/SentinelForge-AI/"),
    ("sentinelhive", "https://ktejareddy.github.io/Dynamic-Adaptive-Honeypot-System-for-Campus-Resource-Help-Portals/"),
    ("ai-guard", "https://ktejareddy.github.io/AI-guard/"),
    ("mentor-ai-studio", "https://ktejareddy.github.io/mentor-ai-studio-demo/"),
    ("echoscape", "https://ktejareddy.github.io/EchoScape/"),
    ("virtual-fighter-cockpit", "https://ktejareddy.github.io/virtual-cockpit/"),
    ("parcel-planet", "https://ktejareddy.github.io/parcel-planet/"),
    ("jungle-runner", "https://ktejareddy.github.io/jungle-runner/"),
]

def main():
    # First wait briefly for techflux-demo & aidex-demo Actions runs if still in progress
    for r in ["techflux-demo", "aidex-demo"]:
        for _ in range(12):
            out = subprocess.run(["gh", "run", "list", "-R", f"KTejaReddy/{r}", "-L", "1", "--json", "status,conclusion"], capture_output=True, text=True).stdout.strip()
            if '"status":"completed"' in out:
                print(f"CI {r}: {out}", flush=True)
                break
            time.sleep(5)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--enable-webgl", "--ignore-gpu-blocklist"])
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})

        results = []
        for slug, url in SITES:
            page = ctx.new_page()
            console_errs = []
            page_errs = []
            bad_reqs = []
            localhost_reqs = []

            page.on("console", lambda m: console_errs.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errs.append(str(e)))
            def on_req(req):
                if "localhost" in req.url or "127.0.0.1" in req.url:
                    localhost_reqs.append(req.url)
            def on_res(res):
                if res.status >= 400:
                    bad_reqs.append(f"{res.status} {res.url}")
            page.on("request", on_req)
            page.on("response", on_res)

            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=25000)
                page.wait_for_timeout(2500)
                status = resp.status if resp else 0
                text_len = page.evaluate("document.body.innerText.trim().length")
                canvas_cnt = page.evaluate("document.querySelectorAll('canvas').length")
                ok = (status == 200) and (text_len > 20 or canvas_cnt > 0) and len(localhost_reqs) == 0
                print(f"{'PASS' if ok else 'WARN'} {slug:24} http={status} text={text_len:4} canvas={canvas_cnt} bad_req={len(bad_reqs)} console_err={len(console_errs)} page_err={len(page_errs)}", flush=True)
                if bad_reqs:
                    print(f"   bad_reqs sample: {bad_reqs[:2]}", flush=True)
                if page_errs:
                    print(f"   page_errs sample: {page_errs[:2]}", flush=True)
                if localhost_reqs:
                    print(f"   localhost_reqs: {localhost_reqs[:2]}", flush=True)
                results.append((slug, url, ok, status, text_len, canvas_cnt, len(bad_reqs), len(page_errs)))
            except Exception as e:
                print(f"FAIL {slug:24} err={e}", flush=True)
                results.append((slug, url, False, 0, 0, 0, 0, 1))
            page.close()

        browser.close()

    passed = sum(1 for r in results if r[2])
    print(f"\nTOTAL VERIFIED: {passed}/{len(results)}", flush=True)

if __name__ == "__main__":
    main()
