import subprocess
from pathlib import Path

ROOT = Path("T:/")
TARGET_REPOS = {
    "privacyos": "KTejaReddy/PrivacyOS",
    "gold-algo-trader": "KTejaReddy/auto-trader",
    "techflux": "KTejaReddy/TechFLUX",
    "techxplain": "KTejaReddy/TechXplain",
    "toolz-studio": "KTejaReddy/toolz-studio",
    "aidex": "KTejaReddy/AIDex",
    "scilens": "KTejaReddy/Scientific-Knowledge-Discovery-using-Retrieval-Augmented-NLP-and-Semantic-Citation-Analysis",
    "cloudpilot": "KTejaReddy/Intelligent-Cloud-Resource-Scaling-using-Predictive-Workload-Forecasting-and-Container-Orchestration",
    "factory-time-machine": "KTejaReddy/factory-time-machine",
    "sentinel-x": "KTejaReddy/SENTINEL-X",
    "sentinelforge-ai": "KTejaReddy/SentinelForge-AI",
    "sentinelhive": "KTejaReddy/Dynamic-Adaptive-Honeypot-System-for-Campus-Resource-Help-Portals",
    "ai-guard": "KTejaReddy/AI-guard",
    "mentor-ai-studio": "KTejaReddy/AI-MENTOR-STUDIO-V3",
    "echoscape": "KTejaReddy/EchoScape",
    "virtual-fighter-cockpit": "KTejaReddy/virtual-cockpit",
    "parcel-planet": "KTejaReddy/parcel-planet",
    "jungle-runner": "KTejaReddy/jungle-runner",
}

repo_to_dir = {}
for d in ROOT.iterdir():
    if not d.is_dir():
        continue
    git_dir = d / ".git"
    if git_dir.exists():
        try:
            url = subprocess.check_output(
                ["git", "-C", str(d), "remote", "get-url", "origin"],
                stderr=subprocess.DEVNULL,
                text=True,
                timeout=3,
            ).strip()
            for slug, repo in TARGET_REPOS.items():
                if repo.lower() in url.lower():
                    repo_to_dir[slug] = str(d)
        except Exception:
            pass

for slug, repo in TARGET_REPOS.items():
    print(f"{slug:25s} | {repo_to_dir.get(slug, 'NOT FOUND BY REMOTE')}")
