import json
import struct
import urllib.request

def fetch(url: str):
    req = urllib.request.Request(url, headers={"User-Agent": "TejaPortfolioBuilder/1.0"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode())

def inspect_glb_anims(url: str, label: str):
    req = urllib.request.Request(url, headers={"User-Agent": "TejaPortfolioBuilder/1.0"})
    data = urllib.request.urlopen(req, timeout=20).read()
    magic, version, length = struct.unpack("<III", data[:12])
    chunk_len, chunk_type = struct.unpack("<II", data[12:20])
    gltf = json.loads(data[20:20+chunk_len].decode("utf-8"))
    anims = [a.get("name", f"anim_{i}") for i, a in enumerate(gltf.get("animations", []))]
    nodes = len(gltf.get("nodes", []))
    print(f"{label}: size={len(data)//1024}KB, nodes={nodes}, anims={anims}")

if __name__ == "__main__":
    inspect_glb_anims(
        "https://raw.githubusercontent.com/shorepine/kenney/main/3d/mini-characters/character-male-a.glb",
        "Kenney character-male-a",
    )
    inspect_glb_anims(
        "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/Xbot.glb",
        "Three.js Xbot",
    )
    inspect_glb_anims(
        "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/RobotExpressive/RobotExpressive.glb",
        "Three.js RobotExpressive",
    )
    nat = fetch("https://api.github.com/repos/shorepine/kenney/contents/3d/nature")
    print("nature trees:", [x["name"] for x in nat if x["name"].startswith("tree_") or x["name"].startswith("palm_")][:20])
    fac = fetch("https://api.github.com/repos/shorepine/kenney/contents/3d/factory")
    print("factory items:", [x["name"] for x in fac if any(w in x["name"] for w in ["conveyor", "robot", "scanner", "turret", "cover", "structure"])][:25])
    ss = fetch("https://api.github.com/repos/shorepine/kenney/contents/3d/space-station")
    print("space-station extra:", [x["name"] for x in ss if any(w in x["name"] for w in ["display", "monitor", "table", "desk", "server", "rack", "wall", "door", "window", "floor"])][:25])
