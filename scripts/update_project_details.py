import re
from pathlib import Path

p = Path(r"T:\portfolio\src\data\projectDetails.ts")
txt = p.read_text(encoding="utf-8")

txt = txt.replace(
    "  demoUrl?: string;\n  relatedSlugs: string[];",
    "  demoUrl?: string;\n  demoMode?: string;\n  deploymentStatus?: 'live' | 'unavailable';\n  relatedSlugs: string[];"
)

UPDATES = {
    "privacyos": ("https://ktejareddy.github.io/privacyos-demo/", "Static web preview of the React privacy dashboard (Chrome MV3 extension & FastAPI backend disabled)."),
    "gold-algo-trader": ("https://ktejareddy.github.io/gold-algo-trader-demo/", "Read-only interactive terminal with labelled historical XAUUSD sample candles (broker & order execution disabled)."),
    "techflux": ("https://ktejareddy.github.io/techflux-demo/", "Static frontend preview of the TechFlux UI shell (live PostgreSQL/Prisma ingestion feed offline)."),
    "techxplain": ("https://ktejareddy.github.io/TechXplain/", "Full static application with bundled 253-concept glossary, search, and visual lessons."),
    "toolz-studio": ("https://ktejareddy.github.io/toolz-studio/", "Full static directory with 392 verified AI tools, category filtering, and client-side search."),
    "aidex": ("https://ktejareddy.github.io/aidex-demo/", "Static directory preview with sample skills, categories, and slash-command fixtures (backend indexing offline)."),
    "scilens": ("https://ktejareddy.github.io/Scientific-Knowledge-Discovery-using-Retrieval-Augmented-NLP-and-Semantic-Citation-Analysis/", "Read-only interactive demo with bundled sample papers and citation fixtures (live RAG & ML runtime disabled)."),
    "cloudpilot": ("https://ktejareddy.github.io/Intelligent-Cloud-Resource-Scaling-using-Predictive-Workload-Forecasting-and-Container-Orchestration/", "Interactive multi-cloud console with sample cluster topology and metrics (live scaling mutations disabled)."),
    "factory-time-machine": ("https://ktejareddy.github.io/factory-time-machine/", "Interactive forensic dashboard with bundled SECOM manufacturing sample fixture (uploads & retraining disabled)."),
    "sentinel-x": ("https://ktejareddy.github.io/SENTINEL-X/", "Read-only controlled-lab security console with sample asset & finding fixtures (active scanning disabled)."),
    "sentinelforge-ai": ("https://ktejareddy.github.io/SentinelForge-AI/", "Interactive product interface with sample project & finding fixtures (sandbox execution & patching disabled)."),
    "sentinelhive": ("https://ktejareddy.github.io/Dynamic-Adaptive-Honeypot-System-for-Campus-Resource-Help-Portals/", "Static deception console with labelled decoy demonstration telemetry (live honeypot sensor offline)."),
    "ai-guard": ("https://ktejareddy.github.io/AI-guard/", "Web preview of the Chrome MV3 deterministic privacy, audit dashboard, and verification sandbox UI."),
    "mentor-ai-studio": ("https://ktejareddy.github.io/mentor-ai-studio-demo/", "Interactive frontend workspace including Compiler Lab, Career Roadmap, and Simulations (AI backend offline)."),
    "echoscape": ("https://ktejareddy.github.io/EchoScape/", "Live 3D spatial room visualization with simulated acoustic signal in Demo Room (Python audio backend offline)."),
    "virtual-fighter-cockpit": ("https://ktejareddy.github.io/virtual-cockpit/", "Full browser-side Three.js F-16 3D cockpit and MediaPipe hand-tracking experience."),
    "parcel-planet": ("https://ktejareddy.github.io/parcel-planet/", "Full playable 3D logistics simulation game with bundled globe geometry, GLB models, and local saves."),
    "jungle-runner": ("https://ktejareddy.github.io/jungle-runner/", "Full playable 3D Three.js + Rapier endless runner game in the browser."),
}

txt = re.sub(r"\n\s*demoUrl:\s*'https://toolz-studio-nine\.vercel\.app',", "", txt)

for slug, (url, mode) in UPDATES.items():
    pattern = rf"(slug:\s*'{re.escape(slug)}'[\s\S]*?)(\n\s*relatedSlugs:)"
    m = re.search(pattern, txt)
    assert m, f"Missing slug {slug}"
    ins = f"\n    demoUrl: '{url}',\n    demoMode: '{mode}',\n    deploymentStatus: 'live',"
    txt = txt[:m.start(2)] + ins + txt[m.start(2):]

p.write_text(txt, encoding="utf-8")
print("Updated all 18 entries in projectDetails.ts")
