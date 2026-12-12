import re
import urllib.request
from pathlib import Path

refs = set()
for p in Path("src").rglob("*"):
    if p.suffix in (".ts", ".tsx"):
        text = p.read_text(encoding="utf-8")
        for m in re.findall(r"/models/[^'\"`\)]+\.(?:glb|gltf)", text):
            refs.add(m)

print(f"Found {len(refs)} model references in src/:")
missing = []
for r in sorted(refs):
    local = Path("public") / r.lstrip("/")
    if not local.exists():
        missing.append(r)
    else:
        req = urllib.request.Request(f"http://localhost:3000{r}", method="HEAD")
        with urllib.request.urlopen(req, timeout=5) as resp:
            if resp.status != 200:
                missing.append(f"{r} (HTTP {resp.status})")

print("Missing or failed models:", missing)
with urllib.request.urlopen("http://localhost:3000/", timeout=5) as resp:
    html = resp.read().decode("utf-8")
    print("Home page HTTP:", resp.status, "Title present:", "Teja" in html)
