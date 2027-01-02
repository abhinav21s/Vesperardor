"""Generate the Ashwing portico in a separate Blender background process."""

from pathlib import Path
from math import sin, cos, pi, tau, sqrt
from random import Random
import sys
import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from stone_materials import material, surfaces, texture, grain  # noqa: E402

if not bpy.app.background:
    raise RuntimeError("Run with --background --factory-startup")
root = Path(__file__).resolve().parents[1]
out = root / "art/architecture"
proof = root / "reviews/stage-02"
for folder in [out, proof]:
    folder.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"
scene.unit_settings.scale_length = 1
rng = Random(129)
rand = rng.uniform


def weave():
    # Lower 3/4 of sheet: embroidered field. Upper quarter: repeating cut-metal fillet.
    n = 1024
    v, u = np.mgrid[:n, :n].astype("f") / n
    x = abs(u - 0.5) * 2
    y = v / 0.75
    fiber = (
        grain(n, 230, 0.07) * 0.04
        + grain(n, 550) * 0.055
        + 0.06 * np.sin(u * 2 * pi * 295) * np.cos(v * 2 * pi * 367)
    )
    dye = 0.93 + fiber + grain(n, 7) * 0.063
    edge = (
        (abs(x - 0.907) < 0.01)
        | (abs(x - 0.97) < 0.009)
        | (abs(y - 0.12) < 0.006)
        | (abs(y - 0.154) < 0.003)
    )
    # Paired swept wings converge on a hollow lozenge.
    for i in range(5):
        line = 0.32 + i * 0.056 + x * (0.67 - i * 0.027) - 0.22 * x * x
        edge |= (
            (x > 0.065 + i * 0.034)
            & (x < 0.69 - i * 0.06)
            & (y > line)
            & (y < line + 0.032 * (1 - x / 0.7))
        )
    edge |= (abs(x * 0.63 + abs(y - 0.687) - 0.112) < 0.01) | (
        abs(x * 0.76 + abs(y - 0.695) - 0.044) < 0.008
    )
    edge |= (abs(x - 0.025) < 0.007) & (y > 0.245) & (y < 0.60)
    edge |= abs(abs((y * 19) % 1 - 0.5) * 0.075 + abs(x - 0.835) - 0.035) < 0.006
    band = v >= 0.75
    t = (v - 0.75) * 4
    a = abs((u * 6) % 1 - 0.5)
    ridge = (
        (abs(t - 0.1) < 0.026)
        | (abs(t - 0.9) < 0.026)
        | (abs(abs(t - 0.5) + a * 0.72 - 0.3) < 0.035)
        | (abs(abs(t - 0.5) + a * 0.72 - 0.153) < 0.021)
    )
    gold = np.where(band, ridge, edge)
    color = np.where(band[:, :, None], [0.32, 0.205, 0.134], [0.39, 0.118, 0.137])
    color = np.where(gold[:, :, None], [0.83, 0.596, 0.32], color) * dye[:, :, None]
    height = 0.23 * gold + 0.15 * fiber
    dx, dy = [np.roll(height, 1, k) - np.roll(height, -1, k) for k in (1, 0)]
    normals = np.stack((dx, dy, np.ones_like(dx)), 2)
    normals = 0.5 + 0.5 * normals / np.linalg.norm(normals, axis=2)[:, :, None]
    orm = np.stack(
        (
            0.94 + 0.06 * gold,
            np.where(band, 0.49, 0.86) - 0.14 * gold,
            np.where(band, 0.8, 0.18 * gold),
        ),
        2,
    )
    return [
        texture("Wing atlas " + label, data, label == "Color")
        for label, data in zip(["Color", "Normal", "ORM"], [color, normals, orm])
    ]


def surface(name, maps):
    for role, img in zip(["color", "normal", "orm"], maps):
        img.filepath_raw = str(out / (name + "_" + role + ".png"))
        img.file_format = "PNG"
        img.save()
    return material(name, maps)


rock = surface("basalt", surfaces())
metal = surface("Bronze", surfaces(True))
cloth = surface("wing_trim", weave())
glass = bpy.data.materials.new("Honey glass")
glass.use_nodes = True
shader = next(n for n in glass.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
shader.inputs["Base Color"].default_value = (1, 0.43, 0.08, 1)
shader.inputs["Emission Color"].default_value = (1, 0.30, 0.034, 1)
shader.inputs["Emission Strength"].default_value = 5
from masonry import initialize, modules, slab, part, turned, rod, relief, band  # noqa: E402

initialize(rock, metal, cloth, rand)

# Staggered coursed ashlar. Shape each spandrel against the extrados.
spring = 2.65
for row in range(18):
    bottom = row * 0.405
    top = bottom + 0.393
    for s in [-1, 1]:

        def radius(z):
            return sqrt(max(0, 1.68**2 - max(0, z - spring) ** 2))

        left = radius(bottom)
        cursor = left
        while cursor < 8:
            w = rand(0.69, 1.28)
            if cursor + w > 7.65:
                w = 8 - cursor
            depth = rand(-0.04, 0.026)
            shade = rand(0.57, 1)
            if cursor == left and bottom < 4.33 and top > spring:
                arc = [
                    (
                        s * radius(bottom + (top - bottom) * i / 8),
                        bottom + (top - bottom) * i / 8,
                    )
                    for i in range(9)
                ]
                relief(
                    "Ashlar",
                    arc
                    + [
                        (s * (cursor + w - 0.01), top),
                        (s * (cursor + w - 0.01), bottom),
                    ],
                    depth,
                    0.53,
                    rock,
                    0.013,
                    shade,
                )
            else:
                slab(
                    "Ashlar",
                    s * (cursor + w / 2),
                    depth + 0.26,
                    (bottom + top) / 2,
                    w - 0.012,
                    0.52,
                    0.393,
                    rock,
                    0.016,
                    shade,
                    rand(0.035, 0.092),
                )
            cursor += w
for s in [-1, 1]:
    slab("Backing", s * 5, 0.64, 3.52, 7, 0.23, 7.04, rock, 0, 0.16)
    for i in range(6):
        slab(
            "Reveal",
            s * 1.42,
            0.57,
            0.585 + (i + 0.5) * 0.344,
            0.56,
            2.1,
            0.338,
            rock,
            0.014,
            rand(0.74, 1),
            0.045,
        )
    for z, d, h in [
        (0.14, 0.45, 0.28),
        (0.345, 0.37, 0.12),
        (4.55, 0.29, 0.11),
        (4.74, 0.42, 0.25),
        (4.935, 0.56, 0.13),
    ]:
        slab("Stringcourse", s * 4.8, -d / 2, z, 6.4, d, h, rock, 0.02, 0.82)
    band("Frieze", s * 4.8, -0.423, 4.74, 6.38, 0.153)
slab("Stringcourse", 0, -0.18, 4.74, 3.2, 0.36, 0.25)
band("Frieze", 0, -0.364, 4.74, 3.18, 0.16)
slab("Stringcourse", 0, -0.28, 4.935, 3.2, 0.56, 0.13)
slab("Backing", 0, 0.65, 5.85, 3.1, 0.2, 3.15, rock, 0.01, 0.22)


def arc(label, inner, outer, a, b, y, d, mat=rock, shade=1):
    def point(angle, r):
        return (r * cos(angle), spring + r * sin(angle))

    relief(
        label,
        [point(a, inner), point(a, outer), point(b, outer), point(b, inner)],
        y,
        d,
        mat,
        0.009 if mat == rock else 0.003,
        shade,
    )


for i in range(17):
    a = i * pi / 17 + 0.004
    b = (i + 1) * pi / 17 - 0.004
    arc("Vault", 1.14, 1.64, a, b, -0.42, 2.06, rock, rand(0.76, 1))
    arc("Archivolt", 1.12, 1.19, a, b, -0.516, 0.12)
    arc("Archivolt", 1.54, 1.71, a, b, -0.50, 0.16)
    arc("Inlay", 1.506, 1.527, a, b, -0.465, 0.06, metal)
    m = (a + b) / 2

    def local(u, v):
        return (v * cos(m) - u * sin(m), spring + v * sin(m) + u * cos(m))

    relief(
        "Carved scales",
        [
            local(u, v)
            for u, v in [
                (0, 1.214),
                (0.094, 1.348),
                (0.072, 1.45),
                (0, 1.496),
                (-0.072, 1.45),
                (-0.094, 1.348),
            ]
        ],
        -0.467,
        0.055,
        rock,
        0.008,
    )
    for side in [-1, 1]:
        relief(
            "Carved scales",
            [
                local(side * u, v)
                for u, v in [(0, 1.24), (0.054, 1.37), (0, 1.456), (0.012, 1.37)]
            ],
            -0.479,
            0.02,
            metal,
            0.002,
        )
relief(
    "Keystone",
    [(-0.115, 3.74), (0.115, 3.74), (0.23, 4.47), (-0.23, 4.47)],
    -0.615,
    0.32,
    rock,
    0.022,
)
relief(
    "Keystone bronze", [(0, 3.84), (0.1, 4.16), (0, 4.36), (-0.1, 4.16)], -0.633, 0.027
)

# Recessed leaves in dark hammered bronze with a split solar boss and folded wing relief.
for i in range(16):
    x = (i - 7.5) * 0.142
    height = spring - 0.59 + sqrt(max(0, 1.19**2 - x * x))
    slab("Portal", x, 1.38, 0.59 + height / 2, 0.139, 0.14, height, metal, 0.006, 0.22)
for s in [-1, 1]:
    for z in [0.8, 1.06, 2.59]:
        slab("Door straps", s * 0.57, 1.262, z, 1.13, 0.085, 0.091, metal, 0.01, 0.72)
        for i in range(6):
            rod(
                "Studs",
                (s * (0.1 + i * 0.18), 1.21, z),
                (s * (0.1 + i * 0.18), 1.18, z),
                0.022,
            )
    for x in [0.056, 1.045]:
        slab("Door straps", s * x, 1.26, 1.61, 0.07, 0.08, 2.04, metal, 0.009)
    for j in range(5):
        relief(
            "Folded wings",
            [
                (s * x, z)
                for x, z in [
                    (0.105 + j * 0.018, 1.21 + j * 0.199),
                    (0.49 + j * 0.05, 1.51 + j * 0.17),
                    (0.99, 2.38 + j * 0.023),
                    (0.54 - j * 0.071, 1.78 + j * 0.152),
                ]
            ],
            1.196 - j * 0.009,
            0.13,
            metal,
            0.006,
        )
for i in range(24):
    a = i * tau / 24
    rod(
        "Sun rays",
        (0.22 * cos(a), 1.23, 2.71 + 0.22 * sin(a)),
        (0.51 * cos(a), 1.23, 2.71 + 0.51 * sin(a)),
        0.012,
    )
rod("Sun", (0, 1.29, 2.71), (0, 1.155, 2.71), 0.225, metal, 32)

for s in [-1, 1]:
    x = s * 1.52
    y = -0.53
    for z, w, h in [
        (0.21, 0.95, 0.42),
        (0.49, 0.84, 0.14),
        (0.636, 0.72, 0.15),
        (2.565, 0.86, 0.17),
        (2.69, 0.95, 0.085),
    ]:
        slab("Abacus and plinth", x, y, z, w, w, h, rock, 0.021, 0.93, 0.07)
    turned(
        "Bell base",
        x,
        y,
        [(0.71, 0.33), (0.79, 0.37), (0.855, 0.37), (0.94, 0.29), (0.999, 0.27)],
    )
    turned(
        "Fluted shafts",
        x,
        y,
        [(0.98, 0.28), (1.16, 0.28), (2.17, 0.252), (2.24, 0.263)],
        rock,
        48,
        0.006,
        0.022,
    )
    turned(
        "Capital",
        x,
        y,
        [(2.19, 0.29), (2.27, 0.31), (2.325, 0.28), (2.43, 0.39), (2.49, 0.416)],
        rock,
        16,
    )
    for z, r in [(0.8, 0.375), (1.013, 0.295), (2.2, 0.29), (2.46, 0.41)]:
        turned("Bindings", x, y, [(z, r), (z + 0.038, r)], metal, 24)
    for i in range(12):
        a = tau * i / 12
        rod(
            "Calyx",
            (x + 0.275 * cos(a), y + 0.275 * sin(a), 2.29),
            (x + 0.4 * cos(a), y + 0.4 * sin(a), 2.467),
            0.024,
        )
    for z in [0.57, 2.683]:
        band("Abacus trim", x, y - 0.479, z, 0.77, 0.064)
    # Recess-like blind vents, framed stone hoods, angled pierced lattice.
    for window in [3.84, 5.56]:
        wx = s * window
        slab("Vent recess", wx, -0.078, 2.27, 1.1, 0.085, 2.11, metal, 0.01, 0.09)
        for j in [-1, 1]:
            slab(
                "Vent lining",
                wx + j * 0.567,
                -0.186,
                2.27,
                0.18,
                0.41,
                2.34,
                rock,
                0.02,
            )
            slab("Vent sill", wx, -0.23, 2.27 + j * 1.13, 1.46, 0.54, 0.18, rock, 0.023)
        for k in range(-5, 6):
            for side in [-1, 1]:
                a = max(-0.47, (-0.99 - k * 0.35) / 1.48)
                b = min(0.47, (0.99 - k * 0.35) / 1.48)
                if b > a:
                    rod(
                        "Grille",
                        (wx + side * a, -0.22, 2.27 + a * 1.48 + k * 0.35),
                        (wx + side * b, -0.22, 2.27 + b * 1.48 + k * 0.35),
                        0.022,
                    )
    # Weighted, pleated wool suspended on a pair of forged brackets.
    bx = s * 2.61
    rod("Banner rail", (bx - 0.61, -0.42, 4.36), (bx + 0.61, -0.42, 4.36), 0.035)
    for j in [-1, 1]:
        rod(
            "Banner rail", (bx + j * 0.49, 0, 4.36), (bx + j * 0.49, -0.44, 4.36), 0.042
        )
        rod(
            "Banner caps",
            (bx + j * 0.599, -0.42, 4.36),
            (bx + j * 0.66, -0.42, 4.36),
            0.068,
        )

    def hem(u, v):
        return (
            bx + (u - 0.5) * 0.93 + 0.035 * sin(5 * v + s),
            -0.44
            + 0.046 * sin(21 * u + v * 2 + s)
            + 0.023 * sin(32 * u + v)
            - 0.055 * sin(pi * v),
            4.36 - (1 - v) * (3.17 - 0.33 * abs(2 * u - 1) + 0.013 * sin(57 * u)),
        )

    vs = []
    fs = []
    uv = []
    for j in range(33):
        for i in range(41):
            vs.append(hem(i / 40, j / 32))
            uv.append((i / 40, 0.748 * j / 32))
            a = j * 41 + i
            if i * j:
                fs.append((a - 42, a - 41, a, a - 1))
    fabric = part("Hanging", vs, fs, cloth, uv=uv)
    for poly in fabric.data.polygons:
        poly.use_smooth = True
    for j in range(43):
        x0, y0, z0 = hem(j / 42, 0)
        rod(
            "Fringe",
            (x0, y0, z0),
            (x0 + 0.009, y0, z0 - rand(0.065, 0.128)),
            0.005,
            metal,
            5,
        )

    # Hooded hexagonal lantern, shoulder brace, suspension ring and finials.
    lx = s * 1.23
    ly = -1.36
    rod("Bracket", (x, -0.38, 2.93), (lx, ly, 2.93), 0.033)
    rod("Bracket", (x, -0.53, 2.75), (lx, ly + 0.135, 2.93), 0.024)
    rod("Pendant", (lx, ly, 2.94), (lx, ly, 2.715), 0.017)
    turned(
        "Roof",
        lx,
        ly,
        [(2.54, 0.207), (2.58, 0.213), (2.62, 0.162), (2.69, 0.085), (2.76, 0.037)],
        metal,
        8,
    )
    turned(
        "Lamp foot",
        lx,
        ly,
        [(1.926, 0.028), (2.018, 0.113), (2.087, 0.195), (2.13, 0.193)],
        metal,
        8,
    )
    turned("Diffuser", lx, ly, [(2.122, 0.135), (2.543, 0.153)], glass, 8, 0)
    for j in range(8):
        a = tau * (j + 0.5) / 8
        rod(
            "Cage",
            (lx + 0.157 * cos(a), ly + 0.157 * sin(a), 2.094),
            (lx + 0.183 * cos(a), ly + 0.183 * sin(a), 2.565),
            0.014,
        )
    for z in [2.17, 2.463, 2.502]:
        turned("Cage", lx, ly, [(z, 0.18), (z + 0.015, 0.18)], metal, 8, 0.002)

# Four split treads and a landing. The center line dips where people walk.
slab("Landing", 0, 0.372, 0.282, 2.28, 2.03, 0.57, rock, 0.017)
for i in range(4):
    h = 0.145 * (i + 1)
    for j in [-1, 0, 1]:
        top = h - (0.013 if j == 0 else 0)
        slab(
            "Treads",
            j * 0.815,
            -1.86 + i * 0.35,
            top / 2,
            0.805,
            0.346,
            top,
            rock,
            0.024,
            0.9,
            0.06,
        )
    for s in [-1, 1]:
        slab(
            "Stair cheeks",
            s * 1.414,
            -1.86 + i * 0.35,
            h / 2,
            0.373,
            0.348,
            h + 0.08,
            rock,
            0.023,
            0.72,
            0.053,
        )
for row in range(23):
    x = -8
    while x < 8:
        width = rand(0.48, 1.13)
        slab(
            "Setts",
            x + width / 2,
            -0.245 - row * 0.485,
            rand(-0.102, -0.093),
            width - 0.011,
            0.477,
            0.18,
            rock,
            0.018,
            rand(0.53, 0.95),
            rand(0.025, 0.095),
        )
        x += width
slab("Mortar", 0, -5.5, -0.158, 16, 11, 0.22, rock, 0.002, 0.13)

# Preserve editable parts, join matching materials only in the interchange copy.
scene.world = bpy.data.worlds.new("Cool bounce")
scene.world.color = (0.29, 0.335, 0.41)
scene.render.engine = "CYCLES"
scene.cycles.samples = 5
scene.cycles.use_denoising = True
scene.render.resolution_x = 1056
scene.render.resolution_y = 704
scene.render.resolution_percentage = 100
bpy.ops.object.camera_add()
camera = scene.camera = bpy.context.object


def aim(obj, eye, target):
    obj.location = eye
    obj.rotation_euler = (
        (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()
    )


aim(camera, (1.7, -8, 2.15), (0, 0, 2.37))
camera.data.lens = 36
bpy.ops.object.light_add(type="AREA")
light = bpy.context.object
aim(light, (-3, -5, 6), (0, 0, 2))
light.data.energy = 725
light.data.shape = "DISK"
light.data.size = 5
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(out / "ashwing.blend"))
for name, eye, target in [
    ("capital", (0, -3.5, 2.46), (1.46, -0.6, 2.55)),
    ("threshold", (-2.38, -4.5, 1.14), (0, -0.65, 0.91)),
    ("carving", (0.34, -3.5, 3.1), (0, -0.35, 3.655)),
]:
    aim(camera, eye, target)
    scene.render.filepath = str(proof / (name + ".png"))
    bpy.ops.render.render(write_still=True)


def export(path, objects, level):
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.convert(target="MESH")
    combined = []
    for mat in [rock, metal, cloth, glass]:
        bpy.ops.object.select_all(action="DESELECT")
        for obj in objects:
            if obj.data.materials[0] == mat:
                obj.select_set(True)
        group = list(bpy.context.selected_objects)
        objects = [obj for obj in objects if obj not in group]
        bpy.context.view_layer.objects.active = group[0]
        bpy.ops.object.join()
        bpy.context.object.name = f"ashwing_{mat.name}_lod{level}"
        combined.append(bpy.context.object)
    bpy.ops.object.select_all(action="DESELECT")
    for obj in combined:
        obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=str(out / path),
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_texcoords=True,
        export_tangents=True,
        export_vertex_color="ACTIVE",
    )


near = [obj for group in modules.values() for obj in group.objects]
far = []
for label, group in modules.items():
    if label in ("Fringe", "Studs", "Sun rays", "Calyx"):
        continue
    for obj in group.objects:
        copy = obj.copy()
        copy.data = obj.data.copy()
        scene.collection.objects.link(copy)
        for mod in list(copy.modifiers):
            if mod.type != "TRIANGULATE":
                copy.modifiers.remove(mod)
        far.append(copy)
export("ashwing.glb", near, 0)
export("ashwing-far.glb", far, 1)
print("Done", len(modules), "collections")
