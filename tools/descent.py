"""The Crossing. Coordinates in metres, Blender +Y down the passage, +Z up."""

from math import sin, cos, pi, exp
from pathlib import Path
from random import Random
import sys
import json
import bpy
from mathutils import Vector

if not bpy.app.background:
    raise RuntimeError("Build in a separate Blender process")
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
from entrance_maps import rock, metal, cloth  # noqa: E402
from masonry import initialize, modules, part, slab, turned, relief, rod, band  # noqa: E402

sc = bpy.context.scene
sc.unit_settings.system = "METRIC"
root = Path(__file__).resolve().parents[1]
out = root / "art/entrance"
proof = root / "reviews/stage-08"
proof.mkdir(exist_ok=True)
compact = "--compact" in sys.argv
rng = Random(810)
rand = rng.uniform
initialize(rock, metal, cloth, rand, True)


def center(t):
    return 1.85 * sin(pi * t / 30) ** 2


def ground(t):
    return 20 - t * 16 / 30


def ease(t):
    u = min(1, max(0, t))
    return u * u * (3 - 2 * u)


def span(t):
    return (
        4.54
        + 0.57 * sin(t * 0.31) ** 2
        + 2.95 * ease((t - 23) / 5)
        + 2.6 * exp(-(((t - 14) / 2.8) ** 4))
    )


def height(t):
    return 7.55 + 0.65 * cos(t * 0.43) + 1.5 * ease((t - 24) / 6)


# Closed crown with cleaved beds, salt blooms and copper runoff.
verts = []
faces = []
colors = []
steps = 100 if not compact else 60
sides = 34 if not compact else 22
for j in range(steps + 1):
    t = j * 30 / steps
    for k in range(sides + 1):
        u = k / sides
        a = pi * min(1, max(0, (u - 0.24) / 0.52))
        ledge = (
            0.27 * sin(1.8 * k + 0.45 * t)
            + 0.19 * cos(t * 2 + u * 9)
            + rand(-0.16, 0.26)
        )
        r = span(t) + 0.94 + ledge
        h = (
            (height(t) - 3.9 + ledge) * sin(a)
            + 3.9
            - 5 * max(0, 1 - min(u, 1 - u) / 0.24)
        )
        verts.append((center(t) + r * cos(a), 8 + t, ground(t) + h))
        salt = max(
            0, cos(3 * t + 0.09 * h) + 0.37 * sin(6 * t - 0.13 * h) - 0.64
        ) * max(0, 1 - h / 7)
        shade = rand(0.72, 1.16) * (1 - 0.42 * max(0, sin(a)))
        colors.append(
            (
                (0.69 + 0.22 * salt) * shade,
                (0.74 + 0.85 * salt) * shade,
                (0.86 + 0.49 * salt) * shade,
                1,
            )
        )
        if j and k:
            i = len(verts) - 1
            faces.append((i - sides - 2, i - sides - 1, i, i - 1))
shell = part("Excavation", verts, faces, rock)
for v, c in zip(shell.data.color_attributes["Wear"].data, colors):
    v.color = c
# Deep lintel, returns and splayed stone mouth behind the bronze doors.
for side in [-1, 1]:
    for i in range(10):
        slab(
            "Reveal",
            side * 4.95,
            8.62,
            19.75 + i * 0.946,
            1.11,
            1.32,
            0.936,
            rock,
            0.035,
            1.3,
            0.09,
        )
slab("Reveal", 0, 8.7, 28.63, 11.2, 1.41, 1.38, rock, 0.06, 1.1)
# Long transverse treads sit on a continuous bed beneath the open joints.
for i in range(80):
    t = (i + 0.5) * 0.375
    x = center(t)
    y = 8 + t
    z = ground(t)
    w = span(t) + 2
    slab("Bed", x, y, z - 0.53, w * 2, 0.38, 0.64, rock, 0, 0.65)
    for j in [-1, 0, 1]:
        a, b = [(-w, -1.47), (-1.47, 1.47), (1.47, w)][j + 1]
        drift = 0.28 * sin(i * 1.37)
        slab(
            "Stair",
            x + (a + b) * 0.5 + drift,
            y,
            z - 0.15 - (0.016 if j == 0 else 0),
            b - a - 0.012,
            0.374,
            0.303,
            rock,
            0.019,
            rand(1.55, 2.2),
            0.056,
        )
    for s in [-1, 1]:
        slab(
            "Watercourse",
            x + s * (span(t) - 0.56),
            y,
            z + 0.018,
            0.27,
            0.371,
            0.15,
            rock,
            0.013,
            1.6,
        )

# A low double spring at entry, a narrow throat, then a high open fan at the landing.
fires = []
for i, t in enumerate([1.55, 5.25, 9.3, 18.65, 23.1, 28.75]):
    x = center(t)
    y = 8 + t
    z = ground(t)
    w = span(t) - 0.18
    spring = 3.64 if i in [1, 4] else 4.1
    rise = height(t) - spring - 0.38
    count = [17, 13, 19, 17, 13, 23][i]
    for s in [-1, 1]:
        cx = x + s * w
        turned(
            "Springers",
            cx,
            y,
            [
                (z - 0.74, 0.78),
                (z + 0.14, 0.78),
                (z + 0.22, 0.68),
                (z + 0.49, 0.67),
                (z + 0.62, 0.49),
                (z + spring - 0.72, 0.44),
                (z + spring - 0.54, 0.6),
                (z + spring - 0.34, 0.7),
                (z + spring, 0.72),
            ],
            rock,
            12 if i % 2 else 16,
            0.021,
            0.06,
        )
        for h, r in [(0.46, 0.68), (spring - 0.55, 0.64), (spring - 0.26, 0.76)]:
            turned(
                "Collars",
                cx,
                y,
                [(z + h - 0.052, r), (z + h, r + 0.045), (z + h + 0.052, r)],
                metal,
                16,
                0,
            )
        slab(
            "Abutments",
            cx + s * 0.95,
            y,
            z + spring * 0.45,
            1.52,
            1.12,
            spring + 1.35,
            rock,
            0.045,
            1.13,
            0.115,
        )
        if i in [2, 3, 5] or s == (-1) ** i:
            fx = cx - s * 1.05
            slab(
                "Brackets",
                cx - s * 0.69,
                y,
                z + 1.52,
                1.57,
                0.68,
                0.24,
                rock,
                0.045,
                1.32,
            )
            rod("Brackets", (cx, y, z + 0.53), (fx, y, z + 1.48), 0.09)
            turned(
                "Lamps",
                fx,
                y,
                [
                    (z + 1.62, 0.26),
                    (z + 1.71, 0.21),
                    (z + 1.96, 0.47),
                    (z + 2, 0.49),
                    (z + 2.045, 0.44),
                ],
                metal,
                16,
            )
            fires.append(
                [round(fx, 4), round(z + 2.045, 4), -y, 0.62 if i < 2 else 0.78]
            )
    for k in range(count):
        a = pi * k / count + 0.0018
        b = pi * (k + 1) / count - 0.0018
        key = k == count // 2

        def arc(r, d, label, mat, shade):
            points = [
                (x + (w + q) * cos(v), z + spring + (rise + q) * sin(v))
                for q, v in [(r, a), (r + d, a), (r + d, b), (r, b)]
            ]
            relief(
                label,
                points,
                y - (0.79 if key else 0.59)
                if mat == rock
                else y - (0.846 if key else 0.648),
                1.19 if mat == rock else 0.09,
                mat,
                0.019,
                shade,
            )

        arc(
            -0.44 if not key else -0.64,
            0.99 if not key else 1.24,
            "Voussoirs",
            rock,
            rand(1.15, 1.97),
        )
        if i in [0, 2, 3, 5]:
            arc(-0.34, 0.102, "Inlay", metal, 1.45)
        if key:
            relief(
                "Crest",
                [
                    (x - 0.25, z + spring + rise),
                    (x, z + spring + rise + 0.35),
                    (x + 0.25, z + spring + rise),
                    (x, z + spring + rise - 0.37),
                ],
                y - 0.89,
                0.17,
                metal,
                0.018,
                1.6,
            )
    if i in [0, 3]:
        band("Frieze", x, y - 0.67, z + spring + rise + 0.66, 3.74, 0.35)

# The sheltered crossing gallery commemorates three boats under the wings of a drake.
for s in [-1, 1]:
    x = center(14) + s * 6.28
    y = 22
    z = ground(14)
    slab("Gallery", x + s * 0.51, y, z + 2, 1, 4.42, 8.3, rock, 0.085, 1.3, 0.15)
    for h in [0.9, 4.88]:
        slab("Gallery", x, y, z + h, 0.55, 4.5, 0.23, metal, 0.036, 1.08)

    def chase(u, v, a, b, r=0.042):
        rod("Crossing", (x - s * 0.12, y + u, z + v), (x - s * 0.12, y + a, z + b), r)

    for i in range(30):
        a = i / 30
        b = (i + 1) / 30
        chase(
            a * 3.8 - 1.9,
            3.12 + 0.38 * sin(7 * a),
            b * 3.8 - 1.9,
            3.12 + 0.38 * sin(7 * b),
            0.09,
        )
    for i in range(8):
        chase(-0.8 + i * 0.14, 3.37, -1.8 + i * 0.28, 4.59 - 0.32 * sin(i * 0.42))
    for k in [-1.17, 0, 1.17]:
        chase(k - 0.49, 2.18, k - 0.28, 1.83)
        chase(k - 0.28, 1.83, k + 0.28, 1.83)
        chase(k + 0.28, 1.83, k + 0.49, 2.18)
        chase(k, 1.84, k, 2.73)
    for d in [-2.15, 2.15]:
        turned(
            "Gallery",
            x - s * 0.2,
            y + d,
            [(z - 2, 0.42), (z + 5.24, 0.42), (z + 5.47, 0.59)],
            rock,
            10,
        )
    for i in range(9):
        u = rand(-1.64, 1.64)
        turned(
            "Calcite",
            x - s * rand(0.32, 0.94),
            y + u,
            [
                (z - 0.54 * u - 0.32, 0.24),
                (z - 0.54 * u + 0.14, 0.19),
                (z - 0.54 * u + rand(0.46, 1.38), 0.012),
            ],
            rock,
            6,
            0,
        )


if not compact:
    (root / "src/descent.json").write_text(json.dumps(fires, indent=2) + "\n")
sc.world = bpy.data.worlds.new("Slate")
sc.world.color = (0.27, 0.36, 0.52)
bpy.ops.object.camera_add()
cam = sc.camera = bpy.context.object
cam.location = (0.3, 10, 21.16)
cam.rotation_euler = (
    (Vector((1.75, 20, 16.7)) - cam.location).to_track_quat("-Z", "Y").to_euler()
)
cam.data.lens = 19
for x, z, y, r in fires:
    bpy.ops.object.light_add(type="POINT", location=(x, -y, z + 0.48))
    lamp = bpy.context.object.data
    lamp.energy = 330
    lamp.color = (1, 0.4, 0.1)
    lamp.shadow_soft_size = 0.42
for t in [2, 12, 22]:
    bpy.ops.object.light_add(type="POINT", location=(center(t), 8 + t, ground(t) + 4))
    bpy.context.object.data.energy = 490
    bpy.context.object.data.shadow_soft_size = 2
sc.render.engine = "CYCLES"
sc.cycles.samples = 5
sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1100, 680
sc.render.filepath = str(proof / "studio.png")
bpy.ops.object.select_all(action="DESELECT")
for a in bpy.context.screen.areas:
    if a.type == "VIEW_3D":
        space = a.spaces.active
        space.region_3d.view_perspective = "CAMERA"
        space.overlay.show_overlays = False
        space.shading.show_cavity = True
        space.shading.color_type = "MATERIAL"
if not compact:
    bpy.ops.wm.save_as_mainfile(filepath=str(out / "descent.blend"))
groups = {}
for label, c in modules.items():
    for o in c.objects:
        if compact:
            for m in list(o.modifiers):
                if m.type in {"BEVEL", "WEIGHTED_NORMAL"}:
                    o.modifiers.remove(m)
        o.select_set(True)
        category = (
            "Rock"
            if label == "Excavation"
            else "Stairs"
            if label in ["Bed", "Stair", "Watercourse"]
            else "Vault"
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
    merged.append(obj)
bpy.ops.object.select_all(action="DESELECT")
for o in merged:
    o.select_set(True)
bpy.ops.export_scene.gltf(
    filepath=str(out / ("descent-compact-raw.glb" if compact else "descent-raw.glb")),
    use_selection=True,
    export_format="GLB",
    export_tangents=True,
    export_vertex_color="ACTIVE",
)
if not compact:
    bpy.ops.render.render(write_still=True)
