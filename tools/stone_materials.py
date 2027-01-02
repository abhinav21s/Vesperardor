"""Shared Blender PBR maps for Vesperardor masonry and metalwork."""

import bpy
import numpy as np
from io_scene_gltf2.blender.com.material_helpers import create_settings_group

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
    shader = next(node for node in nodes if node.type == "BSDF_PRINCIPLED")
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
