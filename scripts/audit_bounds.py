import json
import struct
from pathlib import Path

BASE = Path("t:/portfolio/public/models")

def get_gltf_bounds(path: Path):
    if path.suffix == ".glb":
        data = path.read_bytes()
        chunk_len, _ = struct.unpack("<II", data[12:20])
        gltf = json.loads(data[20:20+chunk_len].decode("utf-8"))
    else:
        gltf = json.loads(path.read_text(encoding="utf-8"))

    mins = [float("inf")] * 3
    maxs = [float("-inf")] * 3
    for mesh in gltf.get("meshes", []):
        for prim in mesh.get("primitives", []):
            pos_idx = prim.get("attributes", {}).get("POSITION")
            if pos_idx is not None:
                acc = gltf["accessors"][pos_idx]
                if "min" in acc and "max" in acc:
                    for i in range(3):
                        mins[i] = min(mins[i], acc["min"][i])
                        maxs[i] = max(maxs[i], acc["max"][i])
    if mins[0] == float("inf"):
        return None
    size = [round(maxs[i] - mins[i], 2) for i in range(3)]
    return {"min": [round(x, 2) for x in mins], "max": [round(x, 2) for x in maxs], "size": size}

TARGETS = [
    "kenney/modular-space/room-large.glb",
    "kenney/modular-space/gate-lasers.glb",
    "kenney/modular-space/corridor.glb",
    "kenney/city-commercial/building-a.glb",
    "kenney/city-commercial/building-skyscraper-a.glb",
    "kenney/city-industrial/building-a.glb",
    "kenney/space-station/computer-system.glb",
    "kenney/space-station/display-wall-wide.glb",
    "kenney/space-station/table-display-planet.glb",
    "kenney/furniture/desk.glb",
    "kenney/space/craft_racer.glb",
    "kenney/mini-arcade/arcade-machine.glb",
    "kenney/mini-characters/character-male-d.glb",
    "polyhaven/classic_laptop/classic_laptop_1k.gltf",
    "polyhaven/anthurium_botany_01/anthurium_botany_01_1k.gltf",
    "polyhaven/desk_lamp_arm_01/desk_lamp_arm_01_1k.gltf",
    "characters/RobotExpressive.glb",
]

for rel in TARGETS:
    b = get_gltf_bounds(BASE / rel)
    print(f"{rel}: {b}")
