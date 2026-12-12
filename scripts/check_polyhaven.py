import json
import os
import urllib.request
from pathlib import Path

BASE_DIR = Path("t:/portfolio/public/models")
HEADERS = {"User-Agent": "TejaPortfolioBuilder/1.0"}

def fetch_json(url: str):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode())

def download_file(url: str, dest: Path):
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 0:
        return False
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as r:
        dest.write_bytes(r.read())
    return True

# 1. Inspect nature rocks/bushes
nat = fetch_json("https://api.github.com/repos/shorepine/kenney/contents/3d/nature")
rocks = [x["name"] for x in nat if x["name"].startswith("rock_") or x["name"].startswith("plant_")][:15]
print("Nature rocks/plants:", rocks)

# 2. Check Poly Haven gltf structure for 3 hero props
for asset_id in ["classic_laptop", "anthurium_botany_01", "desk_lamp_arm_01"]:
    files = fetch_json(f"https://api.polyhaven.com/files/{asset_id}")
    gltf_info = files.get("gltf", {})
    print(f"PolyHaven {asset_id} gltf resolutions:", list(gltf_info.keys()))
    if "1k" in gltf_info:
        print("  1k keys:", list(gltf_info["1k"].keys()))
        if "gltf" in gltf_info["1k"]:
            print("  1k gltf url:", gltf_info["1k"]["gltf"]["url"])
            print("  1k include count:", len(gltf_info["1k"]["gltf"].get("include", {})))
