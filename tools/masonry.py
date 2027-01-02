"""Shared cut stone, reliefs and trim construction for background Blender builds."""

import bpy
from math import sin, cos, exp, tau
from mathutils import Vector

modules = {}


def initialize(stone, bronze, trim, random_source, gate=False):
    global rock, metal, cloth, rand, scene, exterior
    rock, metal, cloth = stone, bronze, trim
    rand = random_source
    scene = bpy.context.scene
    exterior = gate
    modules.clear()


def part(label, vertices, faces, mat=None, bevel=0, shade=1, uv=None):
    if mat is None:
        mat = rock
    data = bpy.data.meshes.new(label)
    data.from_pydata(vertices, [], faces)
    data.update()
    if label not in modules:
        modules[label] = bpy.data.collections.new(label)
        scene.collection.children.link(modules[label])
    obj = bpy.data.objects.new(label + "_lod0", data)
    modules[label].objects.link(obj)
    data.materials.append(mat)
    coords = data.uv_layers.new(name="UV0")
    col = data.color_attributes.new(name="Wear", type="FLOAT_COLOR", domain="POINT")
    for i, (x, y, z) in enumerate(vertices):
        # Mineral tide line, occlusion in reveal and lamp soot on masonry.
        tint = shade
        if exterior:
            if mat == rock:
                tint *= 1 - 0.29 * exp(-abs(z - 20) * 1.4)
                tint *= 1 - 0.35 * exp(-((abs(x) - 5.14) ** 2 + (z - 22.8) ** 2))
            if y > 4:
                tint *= max(0.55, 1 - (y - 4) * 0.083)
        elif mat == rock:
            tint *= 1 - 0.38 * exp(-max(0, z) * 5)
            tint *= 1 - 0.66 * exp(-((abs(x) - 1.32) ** 2 * 5 + (z - 2.96) ** 2 * 2))
            tint *= max(0.36, 1 - max(0, y) * 0.42)
        col.data[i].color = (tint, tint, tint, 1)
    off = rand(0, 1)
    tile = 0.31 if exterior else 0.61
    for face in data.polygons:
        axis = max(range(3), key=lambda k: abs(face.normal[k]))
        for loop in face.loop_indices:
            i = data.loops[loop].vertex_index
            x, y, z = vertices[i]
            a, b = [(y, z), (x, z), (x, y)][axis]
            coords.data[loop].uv = uv[i] if uv else (a * tile + off, b * tile + off)
    if bevel:
        m = obj.modifiers.new("Dressed edge", "BEVEL")
        m.width = bevel
        m.segments = (
            1 if exterior or label in ("Setts", "Ashlar") or bevel < 0.014 else 2
        )
        m.angle_limit = 0.46
        m.harden_normals = True
        obj.modifiers.new("Weighted normals", "WEIGHTED_NORMAL")
    obj.modifiers.new("Export tangents", "TRIANGULATE")
    return obj


def loft(label, rings, mat=None, bevel=0, shade=1):
    n = len(rings[0])
    faces = [tuple(reversed(range(n)))]
    for k in range(len(rings) - 1):
        for i in range(n):
            a = k * n + i
            b = k * n + (i + 1) % n
            faces.append((a, b, b + n, a + n))
    faces.append(tuple(range((len(rings) - 1) * n, len(rings) * n)))
    return part(label, sum(rings, []), faces, mat, bevel, shade)


def slab(label, x, y, z, w, d, h, mat=None, bev=0.018, shade=1, chip=0):
    a, b = w / 2, d / 2
    rings = []
    for height in [z - h / 2, z + h / 2]:
        if chip:
            cuts = [rand(0.012, chip) for i in range(8)]
            pts = [
                (-a + cuts[0], -b),
                (a - cuts[1], -b),
                (a, -b + cuts[2]),
                (a, b - cuts[3]),
                (a - cuts[4], b),
                (-a + cuts[5], b),
                (-a, b - cuts[6]),
                (-a, -b + cuts[7]),
            ]
        else:
            pts = [(-a, -b), (a, -b), (a, b), (-a, b)]
        rings.append([(x + u, y + v, height) for u, v in pts])
    loft(label, rings, mat, bev, shade)


def turned(label, x, y, profile, mat=None, n=16, bev=0.006, flute=0):
    rings = []
    for z, r in profile:
        points = []
        for i in range(n):
            angle = tau * (i + 0.5) / n
            radius = r - (flute if i % 4 in (0, 1) else 0)
            points.append((x + radius * cos(angle), y + radius * sin(angle), z))
        rings.append(points)
    loft(label, rings, mat, bev)


def rod(label, start, end, r, mat=None, n=8):
    if mat is None:
        mat = metal
    axis = (Vector(end) - Vector(start)).normalized()
    u = axis.orthogonal().normalized() * r
    v = axis.cross(u)
    loft(
        label,
        [
            [
                tuple(Vector(p) + u * cos(i * tau / n) + v * sin(i * tau / n))
                for i in range(n)
            ]
            for p in (start, end)
        ],
        mat,
    )


def relief(label, points, y, d, mat=None, bev=0.004, shade=1):
    if mat is None:
        mat = metal
    # Counterclockwise silhouette in XZ faces the street.
    if (
        sum(
            x * z2 - z * x2 for (x, z), (x2, z2) in zip(points, points[1:] + points[:1])
        )
        < 0
    ):
        points = points[::-1]
    loft(label, [[(x, b, z) for x, z in points] for b in [y + d, y]], mat, bev, shade)


def band(label, x, y, z, w, h):
    part(
        label,
        [
            (x - w / 2, y, z - h / 2),
            (x + w / 2, y, z - h / 2),
            (x + w / 2, y, z + h / 2),
            (x - w / 2, y, z + h / 2),
        ],
        [(0, 1, 2, 3)],
        cloth,
        uv=[(0, 0.751), (w / 1.2, 0.751), (w / 1.2, 0.999), (0, 0.999)],
    )
