import json
import urllib.request

PUBLIC_REPOS = [
    "KTejaReddy/TechXplain",
    "KTejaReddy/toolz-studio",
    "KTejaReddy/Scientific-Knowledge-Discovery-using-Retrieval-Augmented-NLP-and-Semantic-Citation-Analysis",
    "KTejaReddy/Intelligent-Cloud-Resource-Scaling-using-Predictive-Workload-Forecasting-and-Container-Orchestration",
    "KTejaReddy/factory-time-machine",
    "KTejaReddy/SENTINEL-X",
    "KTejaReddy/SentinelForge-AI",
    "KTejaReddy/Dynamic-Adaptive-Honeypot-System-for-Campus-Resource-Help-Portals",
    "KTejaReddy/AI-guard",
    "KTejaReddy/EchoScape",
    "KTejaReddy/virtual-cockpit",
    "KTejaReddy/parcel-planet",
    "KTejaReddy/jungle-runner",
]

HEADERS = {"User-Agent": "TejaPortfolio/3.0"}

def fetch_json(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=10) as r:
        return json.loads(r.read().decode())

for repo in PUBLIC_REPOS:
    try:
        d = fetch_json(f"https://api.github.com/repos/{repo}")
        lang = d.get("language")
        hp = d.get("homepage")
        desc = d.get("description")
        print(f"OK {repo} | lang={lang} | homepage={hp} | desc={desc}")
        if repo.endswith(("virtual-cockpit", "jungle-runner")):
            tree = fetch_json(f"https://api.github.com/repos/{repo}/contents/")
            print("   files:", [x["name"] for x in tree[:20]])
    except Exception as e:
        print(f"ERR {repo}: {e}")
