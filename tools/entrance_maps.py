"""Shared packed Ashwing surfaces for the entrance studies."""

from pathlib import Path
import bpy
from stone_materials import material

root = Path(__file__).resolve().parents[1]


def finish(name):
    maps = []
    for role in ["color", "normal", "orm"]:
        image = bpy.data.images.load(
            str(root / "art/architecture" / (name + "_" + role + ".png"))
        )
        if role != "color":
            image.colorspace_settings.name = "Non-Color"
        image.pack()
        maps.append(image)
    return material(name, maps)


rock, metal, cloth = [finish(name) for name in ["basalt", "Bronze", "wing_trim"]]
