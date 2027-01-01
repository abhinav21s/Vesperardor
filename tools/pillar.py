"""Run in Blender's scripting workspace. Build once in a new scene, export selected artwork only."""

from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
from math import pi, tau, sin, cos, sqrt
import random
import bpy
from io_scene_gltf2.blender.com.material_helpers import create_settings_group
from mathutils import Vector
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
NAME = "Vesperardor | Pillar of the First Flame"
OUT = ROOT / "art" / "temple"
OUT.mkdir(parents=True, exist_ok=True)
GLB = ROOT / "public" / "stone" / "ancient-basalt-pillar.glb"
random.seed(524)
rng = np.random.default_rng(714)


# Original periodic PBR texture synthesizer. All images pack into the source file.
def grain(n, freq, stretch=1):
    w, h = freq, max(2, round(freq * stretch))
    lattice = rng.standard_normal((h, w)).astype("f")

    def axis(size):
        a = np.arange(n, dtype="f") * size / n
        i = a.astype("i")
        t = a - i
        return i, (i + 1) % size, (t * t * (3 - 2 * t)).astype("f")

    x, X, u = axis(w)
    y, Y, v = axis(h)
    row = lattice[:, x] * (1 - u) + lattice[:, X] * u
    return row[y, :] * (1 - v[:, None]) + row[Y, :] * v[:, None]


def texture(label, pixels, rgb=False):
    n = pixels.shape[0]
    img = bpy.data.images.new(label, n, n, alpha=False, float_buffer=False)
    img.colorspace_settings.name = "sRGB" if rgb else "Non-Color"
    rgba = np.ones((n, n, 4), "f")
    rgba[:, :, :3] = np.clip(pixels, 0, 1)
    img.pixels.foreach_set(rgba.ravel())
    img.update()
    img.pack()
    return img


def surfaces(metal=False):
    n = 512 if metal else 1024
    label = "Hammered bronze" if metal else "Vesicular basalt"
    bed = grain(n, 4) + 0.49 * grain(n, 10) + 0.26 * grain(n, 24) + 0.14 * grain(n, 47)
    fiss = (
        grain(n, 4, 1.75)
        + 0.21 * grain(n, 13)
        + 0.08 * grain(n, 34)
        + 0.036 * grain(n, 123)
    )
    vein = np.exp(-abs(fiss) * 56)
    grit = grain(n, n)
    fleck = grain(n, n // 2)
    pits = np.clip(1.6 * (grain(n, n // 5) + 0.45 * fleck - 1.56), 0, 1)
    scale = grain(n, 76)
    if metal:
        tarnish = np.clip((bed + 0.24 * scale + 0.18 * fleck - 0.4) * 1.6, 0, 1)
        base = (0.94 + 0.08 * bed + 0.04 * grit + 0.06 * scale - 0.22 * pits)[
            :, :, None
        ] * [0.71, 0.455, 0.215]
        color = base * (1 - 0.77 * tarnish[:, :, None]) + tarnish[:, :, None] * [
            0.048,
            0.19,
            0.17,
        ]
        rough = 0.375 + 0.34 * tarnish + 0.056 * scale + 0.04 * grit
        height = 0.032 * fleck + 0.045 * scale + 0.1 * grain(n, 28) - 0.115 * pits
        metallic = 0.94 - 0.59 * tarnish
    else:
        bloom = np.clip((grain(n, 9) + 0.38 * bed + 0.25 * scale - 1.13) * 0.73, 0, 1)
        value = (
            0.283
            + 0.032 * bed
            + 0.031 * scale
            + 0.031 * grit
            + 0.028 * fleck
            - 0.1 * pits
            + 0.045 * vein
        )
        value += 0.145 * np.maximum(0, grit - 1.7)
        color = value[:, :, None] * [0.905, 0.959, 1.04] + bloom[:, :, None] * [
            0.113,
            0.051,
            -0.002,
        ]
        rough = 0.715 - 0.056 * bed + 0.082 * scale + 0.09 * fleck + 0.135 * pits
        height = (
            0.061 * grit
            + 0.076 * fleck
            + 0.14 * scale
            + 0.36 * grain(n, 26)
            + 1.4 * bed
            - 0.44 * pits
            - 0.16 * vein
        )
        metallic = np.zeros_like(rough)
    dx, dy = [
        (np.roll(height, 1, axis=k) - np.roll(height, -1, axis=k)) * 0.65
        for k in (1, 0)
    ]
    norm = np.stack((dx, dy, np.ones_like(dx)), axis=2)
    norm = 0.5 + 0.5 * norm / np.linalg.norm(norm, axis=2)[:, :, None]
    orm = np.stack((1 - 0.44 * pits, rough, metallic), axis=2)
    return [
        texture(label + " | " + role, data, role == "Color")
        for role, data in [
            ("Color", color),
            ("Normal", norm),
            ("Occlusion Roughness Metal", orm),
        ]
    ]


def material(name, images):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes, link = mat.node_tree.nodes, mat.node_tree.links.new
    shader = nodes.get("Principled BSDF")
    mat.diffuse_color = (
        (0.37, 0.18, 0.048, 1) if "Bronze" in name else (0.074, 0.083, 0.094, 1)
    )

    def node(kind, x, y):
        a = nodes.new(kind)
        a.location = (x, y)
        return a

    def tex(i, y):
        a = node("ShaderNodeTexImage", -880, y)
        a.image = images[i]
        a.label = a.image.name
        return a.outputs["Color"]

    link(tex(0, 420), shader.inputs["Base Color"])
    normal = node("ShaderNodeNormalMap", -480, -350)
    link(tex(1, -380), normal.inputs["Color"])
    link(normal.outputs[0], shader.inputs["Normal"])
    split = node("ShaderNodeSeparateColor", -480, 40)
    link(tex(2, 20), split.inputs[0])
    link(split.outputs["Green"], shader.inputs["Roughness"])
    link(split.outputs["Blue"], shader.inputs["Metallic"])
    group = bpy.data.node_groups.get("glTF Material Output")
    if not group:
        group = create_settings_group("glTF Material Output")
    sink = node("ShaderNodeGroup", -480, 190)
    sink.node_tree = group
    if "Occlusion" in sink.inputs:
        link(split.outputs["Red"], sink.inputs["Occlusion"])
    return mat


scene = bpy.data.scenes.new(NAME)
scene.unit_settings.system = "METRIC"
scene.unit_settings.scale_length = 1
bpy.context.window.scene = scene
art = bpy.data.collections.new("ARC 01 | Basalt pillar")
stage = bpy.data.collections.new("Presentation | excluded from GLB")
for c in [art, stage]:
    scene.collection.children.link(c)
stone = material("01 | Blue-black basalt", surfaces())
bronze = material("02 | Patinated Bronze", surfaces(True))


def project_uv(data, scale, u0, v0):
    uv = data.uv_layers.new(name="Stone courses")
    for f in data.polygons:
        x, y, z = f.normal
        for idx in f.loop_indices:
            a, b, c = data.vertices[data.loops[idx].vertex_index].co
            if abs(z) > 0.72:
                u, v = a, b if z > 0 else -b
            elif abs(x) > abs(y):
                u, v = b if x > 0 else -b, c
            else:
                u, v = a if y < 0 else -a, c
            uv.data[idx].uv = (u * scale + u0, v * scale + v0)


# All component pivots coincide at the center of the bearing surface.
def mesh(name, vs, fs, mat=stone, bevel=0, collection=art):
    data = bpy.data.meshes.new(name)
    data.from_pydata(vs, [], fs)
    data.update()
    obj = bpy.data.objects.new(name, data)
    collection.objects.link(obj)
    data.materials.append(mat)
    project_uv(data, 0.64 if mat == bronze else 0.43, random.random(), random.random())
    if bevel:
        m = obj.modifiers.new("Worn arrises", "BEVEL")
        m.width = bevel
        m.segments = 2
        m.limit_method = "ANGLE"
        m.angle_limit = 0.45
        m.harden_normals = True
        obj.modifiers.new("Face weights", "WEIGHTED_NORMAL")
    return obj


def loft(name, sections, mat=stone, bevel=0):
    v = []
    faces = []
    n = len(sections[0])
    for k, ring in enumerate(sections):
        assert len(ring) == n
        v.extend(ring)
        if k:
            start = (k - 1) * n
            for i in range(n):
                a, b = start + i, start + (i + 1) % n
                faces.append((a, b, b + n, a + n))
    faces.extend([tuple(reversed(range(n))), tuple(range(len(v) - n, len(v)))])
    return mesh(name, v, faces, mat, bevel)


def course(name, profile, sides=16, mat=stone, bevel=0.012, cut=None):
    rings = []
    for z, r in profile:
        if cut:
            t = r - cut
            rings.append(
                [
                    (x, y, z)
                    for x, y in [
                        (-t, -r),
                        (t, -r),
                        (r, -t),
                        (r, t),
                        (t, r),
                        (-t, r),
                        (-r, t),
                        (-r, -t),
                    ]
                ]
            )
        else:
            rings.append(
                [
                    (
                        r * cos(tau * (i + 0.5) / sides),
                        r * sin(tau * (i + 0.5) / sides),
                        z,
                    )
                    for i in range(sides)
                ]
            )
    return loft(name, rings, mat, bevel)


course(
    "01 | Foundation",
    [(0, 1.29), (0.24, 1.29), (0.33, 1.218), (0.39, 1.21)],
    cut=0.215,
    bevel=0.023,
)
course(
    "02 | Plinth step",
    [(0.385, 1.155), (0.43, 1.2), (0.563, 1.2), (0.656, 1.07)],
    cut=0.26,
    bevel=0.018,
)
course(
    "03 | Foot bell",
    [
        (0.651, 1.155),
        (0.757, 1.155),
        (0.8, 1.09),
        (0.83, 1.07),
        (0.884, 1.02),
        (0.955, 0.998),
        (1.0, 0.997),
    ],
)
course("04 | Lower binding", [(0.974, 1.02), (1.042, 1.02)], mat=bronze, bevel=0.009)
course(
    "05 | Inscribed drum",
    [
        (1.026, 0.988),
        (1.09, 1.013),
        (1.17, 1.013),
        (1.205, 0.966),
        (1.866, 0.966),
        (1.902, 1.013),
        (1.984, 1.013),
        (2.02, 0.963),
    ],
    sides=8,
)
course(
    "06 | Base collar",
    [
        (2.01, 0.955),
        (2.068, 0.991),
        (2.15, 0.991),
        (2.175, 0.923),
        (2.24, 0.89),
        (2.286, 0.89),
    ],
)
course("07 | Bronze fillet", [(2.175, 0.93), (2.224, 0.93)], mat=bronze, bevel=0.007)


# Cut concave channels into each drum. Stop the flutes short of both collars.
def shaft():
    breaks = [2.265, 3.985, 5.855, 7.60, 9.68]
    for k, (lo, hi) in enumerate(zip(breaks, breaks[1:])):
        rings = []
        for z, depth in [
            (lo, 0.9),
            (lo + 0.026, 1),
            ((lo + hi) / 2, 1),
            (hi - 0.025, 1),
            (hi, 0.9),
        ]:
            if k == 0 and z == lo:
                depth = 0.03
            if k == 3 and z == hi:
                depth = 0.03
            progress = (z - breaks[0]) / (breaks[-1] - breaks[0])
            r = 0.881 - 0.118 * progress + 0.026 * sin(progress * pi)
            if z == lo or z == hi:
                r -= 0.016
            ring = []
            for j in range(16):
                for u, d in [
                    (0, 0.0),
                    (0.12, 0.0),
                    (0.18, 0.018),
                    (0.24, 0.046),
                    (0.36, 0.068),
                    (0.5, 0.074),
                    (0.64, 0.068),
                    (0.76, 0.046),
                    (0.82, 0.018),
                    (0.88, 0),
                ]:
                    a = (j + u - 0.5) * tau / 16
                    rr = (
                        r
                        - depth * d
                        + 0.0027 * sin(17 * a + z * 4)
                        + 0.0016 * cos(37 * a - 2 * z)
                    )
                    ring.append((rr * cos(a), rr * sin(a), z))
            rings.append(ring)
        ob = loft("08.%d | Fluted shaft" % (k + 1), rings)
        for p in ob.data.polygons:
            p.use_smooth = len(p.vertices) == 4 and abs(p.normal.z) < 0.35


shaft()
course(
    "09 | Necking",
    [(9.66, 0.807), (9.76, 0.82), (9.815, 0.914), (9.917, 0.914), (9.948, 0.87)],
)
course("10 | Upper binding", [(9.94, 0.882), (10.03, 0.882)], mat=bronze)
course(
    "11 | Rising calyx",
    [
        (10.022, 0.848),
        (10.118, 0.861),
        (10.231, 0.927),
        (10.42, 1.087),
        (10.495, 1.115),
        (10.545, 1.115),
    ],
    sides=16,
)
course(
    "12 | Wing frieze",
    [(10.538, 1.024), (10.602, 1.09), (11.365, 1.09), (11.42, 1.13)],
    cut=0.218,
    bevel=0.016,
)
course(
    "13 | Cornice",
    [(11.41, 1.11), (11.46, 1.166), (11.555, 1.166), (11.594, 1.133)],
    cut=0.237,
)
course(
    "14 | Head fillet",
    [(11.587, 1.134), (11.646, 1.134)],
    mat=bronze,
    cut=0.23,
    bevel=0.008,
)
course(
    "15 | Abacus",
    [(11.638, 1.152), (11.791, 1.309), (12, 1.309)],
    cut=0.231,
    bevel=0.022,
)


# Shallow relief on the bearing stones. Local x follows the facade, z is up.
def relief(name, count, items, mat, bevel=0.006):
    vs, fs = [], []
    for sector in range(count):
        angle = sector * tau / count
        for outline, low, high in items:
            poly = list(outline)
            n = len(poly)
            if (
                sum(
                    poly[j - 1][0] * p[1] - p[0] * poly[j - 1][1]
                    for j, p in enumerate(poly)
                )
                < 0
            ):
                poly.reverse()
            start = len(vs)
            for radius in (low, high):
                vs.extend(
                    [
                        (
                            x * cos(angle) + radius * sin(angle),
                            x * sin(angle) - radius * cos(angle),
                            z,
                        )
                        for x, z in poly
                    ]
                )
            for j in range(n):
                a, b = start + j, start + (j + 1) % n
                fs.append((a, b, b + n, a + n))
            fs.extend(
                [
                    tuple(reversed(range(start, start + n))),
                    tuple(range(start + n, start + 2 * n)),
                ]
            )
    return mesh(name, vs, fs, mat, bevel)


def stroke(a, b, w):
    x, z = a
    dx, dz = b[0] - x, b[1] - z
    r = 0.5 * w / sqrt(dx**2 + dz**2)
    i, j = dz * r, -dx * r
    return [(x + i, z + j), (b[0] + i, b[1] + j), (b[0] - i, b[1] - j), (x - i, z - j)]


def disc(z, r, n=32):
    return [(r * cos(tau * j / n), z + r * sin(tau * j / n)) for j in range(n)]


# Ascending, folded wing vanes and the solar seal of the gateway.
feathers = []
inlays = []
for side in [-1, 1]:
    for i in range(5):
        r = 0.83 - 0.09 * i
        top = 11.294 - 0.133 * i
        a = 0.125 + 0.029 * sin(i * 0.86)
        low = 11.113 - 0.096 * i
        shape = [
            (a, low),
            (r - 0.18, top - 0.033),
            (r, top),
            (r - 0.14, top - 0.101),
            (a + 0.075, low - 0.079),
        ]
        feathers.append(([(x * side, z) for x, z in shape], 1.073, 1.181 - 0.009 * i))
        if i in [0, 2, 4]:
            inlays.append(
                (
                    stroke(
                        (side * (a + 0.09), low - 0.01),
                        (side * (r - 0.14), top - 0.06),
                        0.019,
                    ),
                    1.17 - 0.009 * i,
                    1.19 - 0.009 * i,
                )
            )
    feathers.append(
        (
            [
                (side * x, z)
                for x, z in [
                    (0.66, 10.686),
                    (0.81, 10.887),
                    (0.827, 11.10),
                    (0.718, 10.936),
                    (0.56, 10.686),
                ]
            ],
            1.077,
            1.144,
        )
    )
feathers.extend(
    [(disc(10.992, 0.259), 1.079, 1.204), (disc(10.992, 0.184), 1.194, 1.228)]
)
relief("16 | Folded wings", 4, feathers, stone, 0.009)
inlays.extend(
    [
        (disc(10.992, 0.222), 1.20, 1.215),
        (
            [
                (0, 11.152),
                (0.091, 11.018),
                (0.061, 10.951),
                (0, 10.841),
                (-0.078, 10.992),
            ],
            1.22,
            1.264,
        ),
    ]
)
relief("17 | Sun seal", 4, inlays, bronze, 0.004)

# Original angular inscriptions repeat on the eight faces of the foot.
panels = []
glyphs = []
for s in [-1, 1]:
    panels.append(
        (
            [
                (s * x, z)
                for x, z in [
                    (0.038, 1.277),
                    (0.299, 1.473),
                    (0.301, 1.814),
                    (0.25, 1.75),
                    (0.209, 1.51),
                ]
            ],
            0.88,
            0.936,
        )
    )
    glyphs.append((stroke((0.318 * s, 1.345), (0.318 * s, 1.79), 0.019), 0.889, 0.904))
    for i in range(2):
        z = 1.393 + 0.118 * i
        glyphs.append((stroke((0, z), (0.131 * s, z + 0.096), 0.029), 0.888, 0.923))
    glyphs.append((stroke((0, 1.833), (0.093 * s, 1.704), 0.024), 0.889, 0.926))
    glyphs.append((stroke((0.093 * s, 1.704), (0, 1.626), 0.024), 0.889, 0.926))
relief("18 | Drum relief", 8, panels, stone, 0.009)
relief("19 | Script of the springs", 8, glyphs, bronze, 0.004)
# Carved brackets carry the overhang. Each rib is a separate solid in the same mesh.
ribs = []
for z, r, w in [
    (10.025, 0.871, 0.035),
    (10.135, 0.943, 0.063),
    (10.333, 1.104, 0.098),
    (10.49, 1.164, 0.12),
    (10.542, 1.165, 0.12),
]:
    ribs.append(
        [
            (-w, -r + 0.15, z),
            (-w, -r + 0.035, z),
            (-w * 0.62, -r, z),
            (0, -r - 0.021, z),
            (w * 0.62, -r, z),
            (w, -r + 0.035, z),
            (w, -r + 0.15, z),
        ]
    )
r = loft("20 | Calyx ribs", ribs, stone, 0.008)
arr = r.modifiers.new("Radial fluting", "ARRAY")
arr.use_relative_offset = False
arr.use_object_offset = True
helper = bpy.data.objects.new("Calyx | angular pitch", None)
stage.objects.link(helper)
helper.rotation_euler.z = tau / 16
helper.hide_render = True
arr.offset_object = helper
arr.count = 16


# A dark studio with a warm grazing key and a cooler rim. No presentation objects in GLB.
def aim(o, p):
    o.rotation_euler = (Vector(p) - o.location).to_track_quat("-Z", "Y").to_euler()


def light(name, xyz, focus, size, power, color):
    d = bpy.data.lights.new(name, "AREA")
    d.energy = power
    d.color = color
    d.shape = "DISK"
    d.size = size
    ob = bpy.data.objects.new(name, d)
    stage.objects.link(ob)
    ob.location = xyz
    aim(ob, focus)


light("Warm raking light", (-4.2, -5.4, 12.75), (0, 0, 8), 5, 1650, (1, 0.812, 0.65))
light("Cool skylight", (3.2, 2.45, 11), (0, 0, 7), 4, 1850, (0.56, 0.758, 1))
light("Fill", (5, -6.4, 5), (0, 0, 5), 5, 720, (0.73, 0.845, 1))
light("Ember", (-3.7, -2.5, 2.62), (0, 0, 1), 2.1, 490, (1, 0.50, 0.225))
light("Top", (-1, 2.1, 16), (0, 0, 11), 4, 830, (1, 0.91, 0.79))
world = bpy.data.worlds.new("Dusk studio")
scene.world = world
world.use_nodes = True
world.node_tree.nodes.get("Background").inputs[0].default_value = (
    0.072,
    0.094,
    0.135,
    1,
)
floor = bpy.data.materials.new("Backdrop | slate")
floor.use_nodes = True
floor.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value = (
    0.032,
    0.042,
    0.059,
    1,
)
floor.node_tree.nodes.get("Principled BSDF").inputs["Roughness"].default_value = 0.72
# Sweep the floor up behind the subject for a continuous horizon.
profile = (
    [(-35, -0.008), (4, -0.008)]
    + [
        (4 + 5 * sin(j * pi / 32), 5 - 5 * cos(j * pi / 32) - 0.008)
        for j in range(1, 17)
    ]
    + [(9, 40)]
)
bg = mesh(
    "Cyclorama",
    [(x, y, z) for y, z in profile for x in [-45, 45]],
    [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(profile) - 1)],
    floor,
    collection=stage,
)
for face in bg.data.polygons:
    face.use_smooth = True
cam_data = bpy.data.cameras.new("Portrait | 64 mm")
cam_data.lens = 64
cam = bpy.data.objects.new("Pillar | portrait", cam_data)
stage.objects.link(cam)
cam.location = (9.55, -23.95, 7.85)
aim(cam, (0, 0, 5.97))
scene.camera = cam
scene.render.resolution_x = 800
scene.render.resolution_y = 1320
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.engine = "CYCLES"
scene.cycles.samples = 12
scene.cycles.preview_samples = 8
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 3
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.render.filepath = "//pillar-portrait.png"


# Small, localized spalls. Each negative is an editable, render-hidden cutter.
def spall(prefix, breaks):
    import bmesh
    from mathutils import Matrix, Euler

    bm = bmesh.new()
    for x, y, z, w, d, h, roll in breaks:
        mat = (
            Matrix.Translation((x, y, z))
            @ Euler((0.16, roll, 0.22)).to_matrix().to_4x4()
        )
        mat = mat @ Matrix.Diagonal((w, d, h, 1))
        bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1, matrix=mat)
    data = bpy.data.meshes.new("Spall cutter " + prefix)
    bm.to_mesh(data)
    bm.free()
    data.update()
    project_uv(data, 0.43, 0.17, 0.63)
    ob = bpy.data.objects.new(data.name, data)
    stage.objects.link(ob)
    ob.hide_render = True
    ob.display_type = "WIRE"
    ob.hide_set(True)
    m = next(o for o in art.objects if o.name.startswith(prefix)).modifiers.new(
        "Old chips", "BOOLEAN"
    )
    m.operation = "DIFFERENCE"
    m.solver = "EXACT"
    m.object = ob


spall(
    "01 |",
    [
        (-0.67, -1.29, 0.25, 0.196, 0.084, 0.078, 0.22),
        (-0.44, -1.29, 0.235, 0.053, 0.055, 0.041, -0.31),
        (0.98, -1.28, 0.093, 0.135, 0.066, 0.081, -0.82),
        (1.28, -0.782, 0.24, 0.082, 0.169, 0.054, 0.24),
    ],
)
spall(
    "02 |",
    [
        (0.54, -1.195, 0.54, 0.145, 0.058, 0.072, -0.28),
        (0.374, -1.193, 0.56, 0.05, 0.04, 0.032, 0.3),
    ],
)
spall(
    "15 |",
    [
        (-0.84, -1.313, 11.80, 0.161, 0.092, 0.085, -0.16),
        (0.48, -1.307, 11.95, 0.081, 0.032, 0.045, 0.67),
    ],
)
for obj in art.objects:
    obj.modifiers.new("Export triangles", "TRIANGULATE")
bpy.context.view_layer.update()
for o in bpy.context.view_layer.objects:
    o.select_set(o in list(art.objects))
bpy.context.view_layer.objects.active = art.objects[0]
log = StringIO()
with redirect_stdout(log):
    status = bpy.ops.export_scene.gltf(
        filepath=str(GLB),
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_animations=False,
        export_tangents=True,
        export_materials="EXPORT",
    )
if "FINISHED" not in status:
    raise RuntimeError(log.getvalue()[-1000:])
for area in bpy.context.screen.areas:
    if area.type == "VIEW_3D":
        space = area.spaces.active
        space.overlay.show_overlays = False
        space.region_3d.view_perspective = "CAMERA"
        space.region_3d.view_camera_zoom = 25
        space.shading.type = "MATERIAL"
        space.shading.use_scene_lights = True
        space.shading.use_scene_world = True
        area.tag_redraw()
# Write only the new scene, preserving the open document and its filepath.
bpy.data.libraries.write(
    str(OUT / "Ancient Basalt Pillar.blend"), {scene}, fake_user=True, compress=True
)
print(
    "Pillar built:",
    scene.name,
    len(art.objects),
    "mesh components, GLB bytes",
    GLB.stat().st_size,
)
print("Tangent warnings:", log.getvalue().count("Could not calculate tangents"))
