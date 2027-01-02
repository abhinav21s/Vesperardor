"""Two outward swinging doors, arch, buttressed bridge and stepped approach."""

from pathlib import Path
from math import sin, cos, pi, tau
from random import Random
import sys
import json
import bpy
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from masonry import initialize, modules, slab, part, turned, rod, relief, band, loft

if not bpy.app.background:
    raise RuntimeError("Use a separate background scene")
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
root = Path(__file__).resolve().parents[1]
out = root / "art/entrance"
proof = root / "reviews/stage-07"
for folder in (out, proof):
    folder.mkdir(exist_ok=True)
sc = bpy.context.scene
sc.unit_settings.system = "METRIC"
rand = Random(324).uniform


from entrance_maps import rock, metal, cloth  # noqa: E402

initialize(rock, metal, cloth, rand, True)


def wedge(label, inner, outer, a, b, y, d, floor, mat=rock):
    relief(
        label,
        [
            (r * cos(t), floor + r * sin(t))
            for t, r in [(a, inner), (a, outer), (b, outer), (b, inner)]
        ],
        y,
        d,
        mat,
        0.023,
        rand(0.68, 1.12),
    )


def diamond(name, x, z, y, w, h, mat):
    relief(
        name,
        [(x - w, z), (x, z + h), (x + w, z), (x, z - h)],
        y,
        0.104,
        mat,
        0.016,
        1.3,
    )


# World Y is elevation. Blender Y increases into the tunnel at world Z=-8.
for side in [-1, 1]:
    name = "West" if side == -1 else "East"
    s = side

    def plate(points, front, depth=0.12, shade=1):
        relief(name, [(s * x, z) for x, z in points], front, depth, metal, 0.018, shade)

    def line(points, front, r):
        for a, b in zip(points, points[1:]):
            rod(name, (s * a[0], front, a[1]), (s * b[0], front, b[1]), r, metal)

    slab(name, s * 2.114, 7.68, 26.82, 4.211, 0.405, 13.54, metal, 0.044, 0.14)
    for i in range(8):
        slab(
            name,
            s * (0.287 + 0.521 * i),
            7.447,
            26.815,
            0.506,
            0.09,
            13.40,
            metal,
            0.015,
            0.29 if i % 2 else 0.245,
        )
    for x in [0.143, 0.388, 3.873, 4.096]:
        slab(name, s * x, 7.331, 26.81, 0.155, 0.178, 13.46, metal, 0.026, 1.27)
    for h in [20.24, 20.71, 32.94, 33.398]:
        slab(name, s * 2.125, 7.256, h, 4.142, 0.194, 0.23, metal, 0.027, 1.05)
    for j in range(23):
        z = 20.44 + j * 0.577
        for x in [0.245, 3.96]:
            rod(name, (s * x, 7.385, z), (s * x, 7.154, z), 0.066, metal, 10)
    for z in [21.42, 25.35, 29.17, 32.28]:
        turned(
            name,
            4.24 * s,
            7.045,
            [
                (z - 0.46, 0.196),
                (z - 0.415, 0.244),
                (z - 0.31, 0.184),
                (z + 0.31, 0.184),
                (z + 0.415, 0.244),
                (z + 0.46, 0.196),
            ],
            metal,
            16,
        )
        plate(
            [
                (4.13, z - 0.153),
                (3.55, z - 0.135),
                (3.114, z),
                (3.55, z + 0.135),
                (4.13, z + 0.153),
            ],
            7.129,
            0.225,
            1.2,
        )
    # Swept wing membranes between individually raised ribs.
    knuckle = (0.79, 31.628)
    fingers = [
        (3.64, 30.197),
        (3.531, 28.52),
        (3.296, 26.96),
        (2.99, 25.59),
        (2.335, 24.485),
        (1.54, 23.54),
    ]
    for j, (p, q) in enumerate(zip(fingers, fingers[1:])):
        bend = ((p[0] + q[0]) * 0.5 - 0.36, (p[1] + q[1]) * 0.5 + 0.48)
        plate([knuckle, p, bend, q], 7.249, 0.167, 0.64 + j * 0.06)
        line([p, bend, q], 7.203, 0.034)
    for j, p in enumerate(fingers):
        line(
            [
                knuckle,
                ((p[0] + knuckle[0]) * 0.5 + 0.104, (p[1] + knuckle[1]) * 0.5 + 0.135),
                p,
            ],
            7.192,
            0.066,
        )
        diamond(name, s * p[0], p[1], 7.099, 0.078, 0.181, metal)
    spine = [
        (0.47, 31.13),
        (0.765, 31.76),
        (1.37, 32.24),
        (1.155, 31.518),
        (0.774, 30.924),
        (0.737, 27.1),
        (1.085, 24.272),
        (1.79, 23.234),
        (2.407, 22.942),
        (2.896, 22.39),
        (2.73, 21.728),
        (2.048, 21.38),
        (1.234, 21.56),
        (0.823, 22.046),
        (1.477, 21.854),
    ]
    line(spine, 7.132, 0.087)
    diamond(name, s * 0.798, 31.61, 6.993, 0.227, 0.334, metal)
    for i in range(10):
        diamond(
            name,
            s * (0.575 + 0.039 * i),
            30.513 - i * 0.563,
            7.027,
            0.116,
            0.205,
            metal,
        )
    for z in [21.04, 32.62]:
        for j in range(10):
            diamond(name, s * (0.643 + j * 0.338), z, 7.20, 0.136, 0.145, metal)

    # Battered backing, stepped plinths and floor-to-arch load paths.
    slab("Mountain", s * 12.1, 10.18, 22.4, 15.4, 4.1, 39.6, rock, 0.11, 0.41, 0.35)
    for i in range(15):
        z = 20.47 + i * 0.962
        slab(
            "Jamb",
            s * 5.675,
            5.76,
            z,
            2.55,
            4.6,
            0.945,
            rock,
            0.043,
            rand(0.78, 1.21),
            0.116,
        )
        slab("Jamb", s * 4.575, 3.36, z, 0.45, 0.29, 0.944, metal, 0.02, 0.91)
    for i in range(6):
        slab(
            "Plinth",
            s * 10.7,
            3.21,
            17.35 + i * 0.722,
            10.875 - i * 0.368,
            8.88 - i * 0.315,
            0.717,
            rock,
            0.055,
            0.95,
            0.123,
        )
    slab("Plinth", s * 10.7, 3.21, 21.642, 9.86, 7.957, 0.396, rock, 0.034, 1.02, 0.093)
    band("Trim", s * 10.7, -0.78, 21.642, 9.73, 0.253)
    for i in range(8):
        slab(
            "Buttress",
            s * 10.7,
            3.51,
            15.06 - i * 3.9,
            10.91 + i * 0.54,
            9.4 + i * 0.32,
            3.9,
            rock,
            0.1,
            0.65,
            0.37,
        )
    for i in range(12):
        x = s * (7.42 + i * 0.96)
        z = 35 + rand(4, 13)
        slab(
            "Crown",
            x,
            6.489,
            (z + 20) / 2,
            rand(1.45, 2.77),
            rand(2.4, 4.91),
            z - 20,
            rock,
            0.09,
            0.67,
            0.44,
        )
    # Banner outside the guardians.
    x = s * 16.33
    rod("Standards", (x - 1.57, 1.31, 33), (x + 1.57, 1.31, 33), 0.088)
    rod("Standards", (x, 1.31, 33), (x, 5.9, 34.9), 0.107)
    verts = []
    uv = []
    faces = []
    for j in range(13):
        for k in range(25):
            u = k / 24
            v = j / 12
            verts.append(
                (
                    x + (u - 0.5) * 2.69,
                    1.29 + 0.139 * sin(31 * u + v) + 0.23 * sin(4 * v),
                    32.98 - 9 * v - v**5 * (0.64 * sin(pi * u) + rand(0.0, 0.24)),
                )
            )
            uv.append((u, 0.746 * (1 - v)))
            n = len(verts) - 1
            if j * k:
                faces.append((n - 26, n - 1, n, n - 25))
    part("Standards", verts, faces, cloth, uv=uv)

# Recessed vault and lintel. Dark stone behind the cut arch blocks sky bleed.
slab("Crown", 0, 9.35, 38.5, 16, 3.33, 10, rock, 0.049, 0.41)
slab("Lintel", 0, 5.66, 34.05, 8.8, 4.9, 0.84, rock, 0.047, 0.73)
band("Trim", 0, 3.195, 34.06, 8.65, 0.52)
for i in range(25):
    a = i * pi / 25 + 0.001
    b = (i + 1) * pi / 25 - 0.001
    wedge("Arch", 4.36, 6.94, a, b, 3.41, 4.85, 34.48)
    wedge("Arch", 4.34, 4.69, a, b, 3.062, 0.38, 34.48, metal)
    wedge("Arch", 6.23, 6.48, a, b, 3.229, 0.31, 34.48, metal)
    mid = (a + b) * 0.5
    diamond(
        "Crest", 5.45 * cos(mid), 34.48 + 5.45 * sin(mid), 3.313, 0.264, 0.343, metal
    )
for j in range(9):
    angle = (j + 0.5) * pi / 9
    wedge("Arch", 0.009, 4.375, j * pi / 9, (j + 1) * pi / 9, 5.645, 2.44, 34.48)
relief(
    "Keystone",
    [(-0.86, 41.7), (0.86, 41.7), (0.35, 39.18), (0, 38.41), (-0.35, 39.18)],
    2.72,
    0.93,
    rock,
    0.056,
)
diamond("Crest", 0, 40.12, 2.623, 0.344, 1.15, metal)

# Lower deck at 17.84 and upper landing at 20. Twelve 180 mm risers.
slab("Bridge", 0, -26.9, 16.41, 11.65, 55.2, 2.49, rock, 0.064, 0.86)
slab("Landing", 0, 3.32, 18.82, 11.65, 9.36, 1.99, rock, 0.033, 0.79)
for i in range(44):
    y = -53.39 + i * 1.047
    for j in range(-3, 4):
        slab(
            "Setts",
            j * 1.628,
            y,
            17.731 + rand(-0.004, 0.003),
            1.613,
            1.035,
            0.21,
            rock,
            0.026,
            rand(0.65, 1.12),
            0.102,
        )
for i in range(12):
    h = 18.02 + i * 0.18
    for j in range(-3, 4):
        slab(
            "Treads",
            j * 1.411,
            -7.875 + 0.55 * i,
            h - 0.154 - 0.014 * (1 - abs(j) / 3),
            1.401,
            0.549,
            0.303,
            rock,
            0.03,
            rand(0.78, 1.17),
            0.083,
        )
    slab(
        "Riser core",
        0,
        -7.875 + 0.55 * i,
        (h + 17.32) / 2,
        10.5,
        0.55,
        h - 17.802,
        rock,
        0.016,
        0.71,
    )
for i in range(9):
    for j in range(-3, 4):
        slab(
            "Setts",
            j * 1.399,
            -0.998 + i * 1.058,
            19.89,
            1.387,
            1.044,
            0.218,
            rock,
            0.023,
            rand(0.73, 1.07),
            0.069,
        )
for s in [-1, 1]:
    # Stone arch spans in the side elevations.
    for i in range(4):
        cy = -6.5 - i * 13
        for j in range(14):
            a = j * pi / 14
            b = a + pi / 14
            poly = [
                (cy + r * cos(t), 8.84 + r * sin(t))
                for r, t in [(4.93, a), (6.44, a), (6.44, b), (4.93, b)]
            ]
            loft(
                "Spans",
                [[(x, y, z) for y, z in poly] for x in sorted([s * 0.002, s * 5.74])],
                rock,
                0.029,
                rand(0.74, 1),
            )
        for j in range(8):
            u = (j + 0.5) / 8 * 6.32
            z = 8.84 + max(0.0, 6.3**2 - u * u) ** 0.5
            for f in [-1, 1]:
                if z < 15.156:
                    slab(
                        "Spandrels",
                        s * 2.854,
                        cy + f * u,
                        (15.25 + z) * 0.5,
                        5.706,
                        0.789,
                        15.25 - z,
                        rock,
                        0.016,
                        0.8,
                    )
    for i in range(5):
        y = -i * 13
        slab("Piers", s * 2.893, y, -7, 5.8, 3.19, 32, rock, 0.078, 0.86, 0.238)
        slab("Piers", s * 2.899, y, 8.287, 5.92, 3.882, 1.096, rock, 0.041)
    for i in range(23):
        y = -9.15 - i * 2
        slab(
            "Parapet", s * 5.164, y, 17.96, 0.942, 1.995, 0.286, rock, 0.02, 0.95, 0.07
        )
        for k in (-0.66, 0, 0.66):
            turned(
                "Balusters",
                s * 5.164,
                y + k,
                [
                    (18.08, 0.208),
                    (18.21, 0.207),
                    (18.29, 0.135),
                    (18.694, 0.139),
                    (18.805, 0.216),
                    (18.86, 0.211),
                ],
                rock,
                8,
                0,
            )
        slab(
            "Rail cap",
            s * 5.164,
            y,
            18.923,
            0.812,
            1.992,
            0.214,
            rock,
            0.028,
            0.91,
            0.084,
        )
    for i in range(12):
        slab(
            "Cheek",
            s * 5.12,
            -7.875 + i * 0.55,
            18.05 + 0.09 * i,
            0.914,
            0.543,
            1.84 + 0.18 * i,
            rock,
            0.032,
            0.92,
            0.074,
        )
    rod("Handrail", (s * 5.12, -8.14, 19.053), (s * 5.12, -1.544, 21.214), 0.113)
    for z in json.loads((root / "public/entrance.json").read_text())["stations"]:
        h = 20 if z == 2 else 17.84
        x = s * 5.14
        for dz, w, size in [
            (0.18, 1.428, 0.406),
            (0.943, 1.15, 1.184),
            (1.606, 1.34, 0.206),
        ]:
            slab("Hearth", x, -z, h + dz, w, w, size, rock, 0.033, 0.914, 0.09)
        turned(
            "Bowls",
            x,
            -z,
            [
                (h + 1.701, 0.414),
                (h + 1.804, 0.301),
                (h + 2.04, 0.704),
                (h + 2.139, 0.735),
                (h + 2.17, 0.615),
            ],
            metal,
            24,
        )
        for k in range(10):
            a = k * tau / 10
            rod(
                "Grate",
                (x + 0.452 * cos(a), -z + 0.452 * sin(a), h + 1.886),
                (x + 0.724 * cos(a), -z + 0.724 * sin(a), h + 2.361),
                0.034,
            )

hinges = {}
for label, side in [("West", -1), ("East", 1)]:
    pivot = bpy.data.objects.new("Hinge" + label, None)
    sc.collection.objects.link(pivot)
    hinges[label] = pivot
    pivot.location = (side * 4.24, 7.045, 20)
    bpy.context.view_layer.update()
    for piece in modules[label].objects:
        piece.parent = pivot
        piece.matrix_parent_inverse = pivot.matrix_world.inverted()
    for f, r in [(1, 0), (121, 1.50 * side)]:
        pivot.rotation_euler.z = r
        pivot.keyframe_insert(data_path="rotation_euler", frame=f)
    sc.frame_set(1)
sc.frame_end = 121
sc.world = bpy.data.worlds.new("Slate")
sc.world.color = (0.37, 0.45, 0.57)


def aim(obj, loc):
    obj.location = loc
    obj.rotation_euler = (
        (Vector((0, 3.4, 27.5)) - obj.location).to_track_quat("-Z", "Y").to_euler()
    )


bpy.ops.object.camera_add()
cam = sc.camera = bpy.context.object
aim(cam, (-8, -32, 22.1))
cam.data.lens = 30
bpy.ops.object.light_add(type="AREA")
key = bpy.context.object
aim(key, (-11, -13, 39))
key.data.energy = 9000
key.data.size = 13
for s in [-1, 1]:
    bpy.ops.object.light_add(type="POINT", location=(5 * s, -2, 23))
    light = bpy.context.object.data
    light.energy = 430
    light.color = (1, 0.35, 0.08)
    light.shadow_soft_size = 0.65
sc.render.engine = "CYCLES"
sc.cycles.samples = 4
sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1160, 714
sc.render.filepath = str(proof / "gate-blender.png")
bpy.ops.object.select_all(action="DESELECT")
for a in bpy.context.screen.areas:
    if a.type == "VIEW_3D":
        space = a.spaces.active
        space.region_3d.view_perspective = "CAMERA"
        space.overlay.show_overlays = False
        space.shading.color_type = "MATERIAL"
        space.shading.show_cavity = True
compact = "--compact" in sys.argv
if not compact:
    bpy.ops.wm.save_as_mainfile(filepath=str(out / "gate.blend"))
groups = {}
for label, c in modules.items():
    for o in c.objects:
        if compact:
            # Drop subpixel dressed edges, retaining rail, tread and wing silhouettes.
            for modifier in list(o.modifiers):
                if modifier.type in {"BEVEL", "WEIGHTED_NORMAL"}:
                    o.modifiers.remove(modifier)
        o.parent = None
        o.matrix_parent_inverse.identity()
        o.select_set(True)
        category = (
            label
            if label in hinges
            else "Approach"
            if o.data.vertices[0].co.y < 0
            else "Portal"
        )
        groups.setdefault((category, o.data.materials[0].name), []).append(o)
bpy.context.view_layer.objects.active = o
bpy.ops.object.convert(target="MESH")
merged = []
for (category, mat), pieces in groups.items():
    bpy.ops.object.select_all(action="DESELECT")
    for o in pieces:
        o.select_set(True)
    obj = pieces[0]
    bpy.context.view_layer.objects.active = obj
    if len(pieces) > 1:
        bpy.ops.object.join()
    obj.name = category + mat
    if category in hinges:
        obj.parent = hinges[category]
        obj.location = -obj.parent.location
    merged.append(obj)
bpy.ops.object.select_all(action="DESELECT")
for o in merged + list(hinges.values()):
    o.select_set(True)
bpy.ops.export_scene.gltf(
    filepath=str(out / ("gate-compact-raw.glb" if compact else "gate-raw.glb")),
    use_selection=True,
    export_format="GLB",
    export_animations=False,
    export_tangents=True,
    export_vertex_color="ACTIVE",
)
if not compact:
    bpy.ops.render.render(write_still=True)
