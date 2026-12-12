import json
import urllib.request
from pathlib import Path

BASE_DIR = Path("t:/portfolio/public/models")
HEADERS = {"User-Agent": "TejaPortfolioBuilder/1.0"}

KENNEY_RAW = "https://raw.githubusercontent.com/shorepine/kenney/main/3d"

KENNEY_ASSETS = [
    # Character (Teja)
    "mini-characters/character-male-d.glb",
    # Campus Roads & Streetlights
    "city-roads/road-straight.glb",
    "city-roads/road-crossroad.glb",
    "city-roads/road-bend.glb",
    "city-roads/light-curved.glb",
    "city-roads/light-square.glb",
    # Campus Commercial & Industrial Buildings
    "city-commercial/building-a.glb",
    "city-commercial/building-d.glb",
    "city-commercial/building-g.glb",
    "city-commercial/building-h.glb",
    "city-commercial/building-m.glb",
    "city-commercial/building-skyscraper-a.glb",
    "city-commercial/building-skyscraper-b.glb",
    "city-commercial/building-skyscraper-c.glb",
    "city-industrial/building-a.glb",
    "city-industrial/building-e.glb",
    "city-industrial/building-f.glb",
    "city-industrial/detail-tank.glb",
    "city-industrial/chimney-medium.glb",
    # Modular Sci-Fi / Cyber Defense
    "modular-space/room-large.glb",
    "modular-space/corridor.glb",
    "modular-space/gate-lasers.glb",
    "modular-space/cables.glb",
    # Space Station Tech & Displays
    "space-station/computer-system.glb",
    "space-station/computer-wide.glb",
    "space-station/computer-screen.glb",
    "space-station/display-wall-wide.glb",
    "space-station/display-wall.glb",
    "space-station/table-display-planet.glb",
    "space-station/table-display.glb",
    "space-station/table-inset.glb",
    "space-station/chair-armrest-headrest.glb",
    # Automation Lab / Factory
    "factory/conveyor-long-stripe.glb",
    "factory/conveyor-corner.glb",
    "factory/catwalk-straight.glb",
    "factory/box-small.glb",
    # Website Studio / Furniture
    "furniture/deskCorner.glb",
    "furniture/desk.glb",
    "furniture/chairDesk.glb",
    "furniture/computerScreen.glb",
    "furniture/computerKeyboard.glb",
    "furniture/computerMouse.glb",
    "furniture/laptop.glb",
    "furniture/lampSquareFloor.glb",
    "furniture/bookcaseOpen.glb",
    "furniture/plantSmall1.glb",
    "furniture/tableCoffeeGlass.glb",
    "furniture/chairModernCushion.glb",
    "furniture/bench.glb",
    # Applications Workshop / Spacecraft Cockpit
    "space/craft_racer.glb",
    "space/craft_speederA.glb",
    # Games Studio / Arcade
    "mini-arcade/arcade-machine.glb",
    "mini-arcade/claw-machine.glb",
    "mini-arcade/pinball.glb",
    "mini-arcade/air-hockey.glb",
    # Nature / Landscaping
    "nature/tree_detailed.glb",
    "nature/tree_oak.glb",
    "nature/tree_cone.glb",
    "nature/tree_palm.glb",
    "nature/tree_palmBend.glb",
    "nature/plant_bushLarge.glb",
    "nature/plant_bushSmall.glb",
    "nature/rock_largeA.glb",
    "nature/rock_smallA.glb",
]

POLYHAVEN_ASSETS = [
    "classic_laptop",
    "anthurium_botany_01",
    "desk_lamp_arm_01",
]

EXTRA_ASSETS = {
    "characters/RobotExpressive.glb": "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/RobotExpressive/RobotExpressive.glb",
}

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

def main():
    downloaded = 0
    total_bytes = 0

    for rel in KENNEY_ASSETS:
        dest = BASE_DIR / "kenney" / rel
        url = f"{KENNEY_RAW}/{rel}"
        if download_file(url, dest):
            downloaded += 1
        total_bytes += dest.stat().st_size

    for asset_id in POLYHAVEN_ASSETS:
        files = fetch_json(f"https://api.polyhaven.com/files/{asset_id}")
        gltf_entry = files["gltf"]["1k"]["gltf"]
        main_url = gltf_entry["url"]
        asset_dir = BASE_DIR / "polyhaven" / asset_id
        main_dest = asset_dir / Path(main_url).name
        if download_file(main_url, main_dest):
            downloaded += 1
        total_bytes += main_dest.stat().st_size
        for inc_rel, inc_info in gltf_entry.get("include", {}).items():
            inc_dest = asset_dir / inc_rel
            if download_file(inc_info["url"], inc_dest):
                downloaded += 1
            total_bytes += inc_dest.stat().st_size

    for rel, url in EXTRA_ASSETS.items():
        dest = BASE_DIR / rel
        if download_file(url, dest):
            downloaded += 1
        total_bytes += dest.stat().st_size

    print(f"Done! Newly downloaded files: {downloaded}. Total local model payload: {total_bytes / (1024*1024):.2f} MB")

if __name__ == "__main__":
    main()
