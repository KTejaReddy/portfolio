import json
from pathlib import Path

PROJECTS = {
    "privacyos": r"T:\PrivacyOS",
    "gold-algo-trader": r"T:\auto trader",
    "techflux": r"T:\TechFLUX",
    "techxplain": r"T:\TechXplain",
    "toolz-studio": r"T:\toolz studio",
    "aidex": r"T:\skills",
    "scilens": r"T:\CSE Scientific Knowledge Discovery using Retrieval-Augmented NLP and Semantic Citation Analysis",
    "cloudpilot": r"T:\CSE Intelligent Cloud Resource Scaling using Predictive Workload Forecasting and Container Orchestration",
    "factory-time-machine": r"T:\Factory Time Machine",
    "sentinel-x": r"T:\SENTINEL X",
    "sentinelforge-ai": r"T:\SentinelForge AI",
    "sentinelhive": r"T:\Cyber Dynamic Adaptive Honeypot System for Campus Resource Help Portals",
    "ai-guard": r"T:\AI gaurd",
    "mentor-ai-studio": r"T:\ai mentor studio v2 - Copy",
    "echoscape": r"T:\EchoScape",
    "virtual-fighter-cockpit": r"T:\virtual cockpit",
    "parcel-planet": r"T:\planet parcel",
    "jungle-runner": r"T:\jungle-relic-run-cd69f16a-2d86-4a81-839d-5c02977870dd",
}

for slug, path_str in PROJECTS.items():
    p = Path(path_str)
    items = [x.name for x in p.iterdir() if x.name not in ("node_modules", ".git", ".next", "__pycache__", ".venv", "venv")]
    pkg = p / "package.json"
    scripts = {}
    if pkg.exists():
        try:
            scripts = json.loads(pkg.read_text(encoding="utf-8")).get("scripts", {})
        except Exception:
            pass
    # Also check frontend/ or dashboard/ subdirs
    sub_pkgs = []
    for sub in ["frontend", "dashboard", "client", "web", "ui", "app", "extension", "popup"]:
        sp = p / sub / "package.json"
        if sp.exists():
            try:
                sc = json.loads(sp.read_text(encoding="utf-8")).get("scripts", {})
                sub_pkgs.append(f"{sub}:{list(sc.keys())}")
            except Exception:
                pass
    print(f"=== {slug} ({path_str}) ===")
    print("  top:", items[:16])
    if scripts:
        print("  root scripts:", scripts)
    if sub_pkgs:
        print("  sub pkgs:", sub_pkgs)
