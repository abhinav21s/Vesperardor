"""Verify an exported pillar from a separate background instance of Blender 5.3.
Pass art/temple/Ancient Basalt Pillar.blend on the command line before --python.
"""

import bpy
from pathlib import Path
from mathutils import Vector
import json
import struct

root = Path(__file__).resolve().parents[1]
path = root / "public/stone/ancient-basalt-pillar.glb"
scene = bpy.context.scene
art = scene.collection.children["ARC 01 | Basalt pillar"]
assert len(bpy.data.scenes) == 1 and len(art.objects) == 23
assert len([i for i in bpy.data.images if i.packed_file]) >= 6

with path.open("rb") as f:
    magic, version, length, size, tag = struct.unpack("<4sIII4s", f.read(20))
    assert (
        magic == b"glTF"
        and version == 2
        and length == path.stat().st_size
        and tag == b"JSON"
    )
    glb = json.loads(f.read(size))
assert "cameras" not in glb and len(glb["materials"]) == 2
assert len(glb["images"]) == 6 and all("bufferView" in i for i in glb["images"])
assert not any("uri" in b for b in glb["buffers"])
for material in glb["materials"]:
    assert "occlusionTexture" in material and "normalTexture" in material
    assert {"baseColorTexture", "metallicRoughnessTexture"} <= material[
        "pbrMetallicRoughness"
    ].keys()
prims = [p for mesh in glb["meshes"] for p in mesh["primitives"]]
assert all(
    {"TANGENT", "NORMAL", "TEXCOORD_0", "POSITION"} <= p["attributes"].keys()
    for p in prims
)
expected = sum(glb["accessors"][p["indices"]]["count"] // 3 for p in prims)

# Normalize the Blender library into a regular, camera-framed project file once.
if "--standalone" in __import__("sys").argv:
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == "VIEW_3D":
                space = area.spaces.active
                space.overlay.show_overlays = False
                space.region_3d.view_perspective = "CAMERA"
                space.region_3d.view_camera_zoom = 25
                space.shading.type = "MATERIAL"
                space.shading.use_scene_lights = True
                space.shading.use_scene_world = True
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath, compress=True)

# Keep only the studio visible. Import the actual distribution GLB for all renders.
art.hide_render = True
art.hide_viewport = True
existing = set(scene.objects)
bpy.context.view_layer.active_layer_collection = bpy.context.view_layer.layer_collection
assert "FINISHED" in bpy.ops.import_scene.gltf(filepath=str(path))
imported = set(scene.objects) - existing
meshes = [o for o in imported if o.type == "MESH"]
assert len(meshes) == len(glb["meshes"])
bounds = [o.matrix_world @ Vector(p) for o in meshes for p in o.bound_box]
lo, hi = ([fn(v[k] for v in bounds) for k in range(3)] for fn in (min, max))
assert abs(lo[2]) < 0.001 and abs(hi[2] - 12) < 0.001
assert all(abs(lo[k] + hi[k]) < 0.002 for k in range(2))
assert all(
    o.data.uv_layers and o.matrix_world.translation.length < 0.001 for o in meshes
)
assert sum(len(o.data.loop_triangles) for o in meshes) == expected
print(
    "Validated GLB:", len(meshes), "meshes,", expected, "triangles,", lo, hi, flush=True
)


def shot(label, w, h, origin=None, look_at=None):
    cam = scene.camera
    if origin:
        cam.location = origin
        cam.rotation_euler = (
            (Vector(look_at) - cam.location).to_track_quat("-Z", "Y").to_euler()
        )
    scene.render.resolution_x = w
    scene.render.resolution_y = h
    scene.render.filepath = str(root / "docs/review" / ("pillar-" + label + ".png"))
    bpy.ops.render.render(write_still=True)


shot("portrait", 800, 1320)
shot("capital", 1000, 710, (2.9, -6.7, 10.2), (0, 0, 10.85))
shot("base", 960, 700, (-3.1, -6.5, 2.6), (0, 0, 1.19))
