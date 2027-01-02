"""Metre-space lofts, UVs, tiled relief and pose controls shared by both rigs."""

import bpy
import bmesh
import numpy as np
from math import sin, cos, tau
from mathutils import Vector
from pathlib import Path

root = Path(__file__).resolve().parents[1]
out = root / "art/actors"
out.mkdir(exist_ok=True)
if not bpy.app.background:
    raise RuntimeError("Background only")
bpy.context.preferences.filepaths.save_version = 0


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.fps = 24
    sc.unit_settings.system = "METRIC"
    sc.world = bpy.data.worlds.new("Sky")
    sc.world.color = (0.43, 0.47, 0.57)
    return sc


def xyz(p):
    return (p[0], -p[1], p[2])


def relief(name):
    n = 512
    y, x = np.mgrid[:n, :n] / n
    rng = np.random.default_rng(862)
    if name == "Hide":
        b = y * 24
        a = (x * 20 + 0.5 * np.floor(b)) % 1 - 0.5
        d = np.sqrt((a * 1.95) ** 2 + ((b % 1 - 0.5) * 1.89 + 0.38 * a * a) ** 2)
        h = np.clip(1 - d, 0, 1) ** 0.55 * 1.7
        rough = 0.69 - 0.17 * h
    else:
        h = 0.115 * np.sin(tau * x * 148) * np.cos(tau * y * 155) + 0.04 * np.cos(
            tau * y * 48
        )
        rough = 0.81 - h * 0.18
    h += rng.normal(0, 0.052, (n, n))
    du, dv = [(np.roll(h, 1, k) - np.roll(h, -1, k)) * 0.5 for k in (1, 0)]
    normal = np.stack((du, dv, np.ones_like(h)), axis=2)
    normal /= np.linalg.norm(normal, axis=2, keepdims=True)
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    link = mat.node_tree.links.new
    bs = next(m for m in nodes if m.type == "BSDF_PRINCIPLED")
    bs.inputs["Base Color"].default_value = (1, 1, 1, 1)
    col = nodes.new("ShaderNodeVertexColor")
    col.layer_name = "Dye"
    link(col.outputs[0], bs.inputs["Base Color"])
    for k, pixels in [
        ("Normal", normal * 0.5 + 0.5),
        ("Roughness", np.stack([rough] * 3, axis=2)),
    ]:
        im = bpy.data.images.new(name + k, n, n, alpha=False)
        im.colorspace_settings.name = "Non-Color"
        im.pixels.foreach_set(np.dstack((pixels, np.ones_like(h))).astype("f").ravel())
        im.filepath_raw = str(out / (im.name + ".png"))
        im.file_format = "PNG"
        im.save()
        im.pack()
        tex = nodes.new("ShaderNodeTexImage")
        tex.image = im
        pin = tex.outputs[0]
        if k == "Normal":
            conv = nodes.new("ShaderNodeNormalMap")
            link(pin, conv.inputs[1])
            pin = conv.outputs[0]
        link(pin, bs.inputs[k])
    return mat


def tint(c, f):
    return tuple(
        min(1, ((int(c[i : i + 2], 16) / 255) ** 2.2) * f) for i in (0, 2, 4)
    ) + (1,)


class Skin:
    def __init__(self, name, bones, mat, low=False):
        self.name = name
        self.low = low
        self.mat = mat
        self.parts = {}
        self.part = "Body"
        arm = bpy.data.armatures.new(name)
        self.rig = bpy.data.objects.new(name, arm)
        bpy.context.collection.objects.link(self.rig)
        bpy.context.view_layer.objects.active = self.rig
        bpy.ops.object.mode_set(mode="EDIT")
        for label, p, parent in bones:
            bone = arm.edit_bones.new(label)
            bone.head = xyz(p)
            bone.tail = bone.head + Vector((0, 0, 0.084))
            if parent:
                bone.parent = arm.edit_bones[parent]
        bpy.ops.object.mode_set(mode="OBJECT")
        self.rig.show_in_front = False
        self.rig.data.display_type = "STICK"

    def rings(self, c, rows, weight, n=12, axis="z", fold=0, warp=None):
        # Stations are (right, forward, up, width, depth [,weights]).
        v, faces, colors, groups, uv = self.parts.setdefault(
            self.part, ([], [], [], [], [])
        )
        if self.low:
            n = max(5, n // 2)
        base = len(v)
        dist = 0
        for i, r in enumerate(rows):
            center = Vector(r[:3])
            if i:
                dist += (center - Vector(rows[i - 1][:3])).length
            if axis == "z":
                u, w = Vector((1, 0, 0)), Vector((0, 1, 0))
            elif axis == "y":
                u, w = Vector((1, 0, 0)), Vector((0, 0, 1))
            elif axis == "x":
                u, w = Vector((0, 1, 0)), Vector((0, 0, 1))
            else:
                normal = (
                    Vector(rows[min(i + 1, len(rows) - 1)][:3])
                    - Vector(rows[max(0, i - 1)][:3])
                ).normalized()
                u = normal.cross(Vector(axis)).normalized()
                w = normal.cross(u).normalized()
            for j in range(n):
                a = tau * j / n
                f = 1 + fold * (sin(7 * a + dist * 3) + 0.44 * sin(11 * a - dist * 7))
                p = center + (u * (r[3] * cos(a)) + w * (r[4] * sin(a))) * f
                if warp:
                    p = warp(p, a, i)
                v.append(xyz(p))
                colors.append(tint(c, (0.94 + 0.06 * sin(a) + min(0, f - 1) * 2)))
                groups.append(r[5] if len(r) > 5 else weight)
                uv.append((j / n, dist * 1.6))
                if i:
                    b = base + i * n
                    loop_index = b + j
                    t = b + (j + 1) % n
                    faces.append((loop_index - n, t - n, t, loop_index))
        faces.extend([tuple(range(base, base + n)), tuple(range(len(v) - n, len(v)))])

    def cord(self, c, pts, r, b, n=8):
        d = (Vector(pts[-1][:3]) - Vector(pts[0][:3])).normalized()
        axis = min(
            [(1, 0, 0), (0, 1, 0), (0, 0, 1)], key=lambda a: abs(d.dot(Vector(a)))
        )
        self.rings(
            c,
            [
                (
                    *p[:3],
                    r if len(p) < 4 else p[3],
                    r if len(p) < 4 else p[3],
                    b if len(p) < 5 else p[4],
                )
                for p in pts
            ],
            b,
            n,
            axis,
        )

    def oval(self, c, p, r, b, n=10):
        x, y, z = p
        self.rings(
            c,
            [
                (x, y, z + r[2] * sin(a), r[0] * cos(a), r[1] * cos(a))
                for a in (-1.47, -0.86, -0.4, 0, 0.4, 0.86, 1.47)
            ],
            b,
            n,
        )

    def finish(self):
        for label, (v, faces, colors, groups, uv) in self.parts.items():
            data = bpy.data.meshes.new(label)
            data.from_pydata(v, [], faces)
            bm = bmesh.new()
            bm.from_mesh(data)
            bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
            bm.to_mesh(data)
            bm.free()
            data.update()
            obj = bpy.data.objects.new(label, data)
            bpy.context.collection.objects.link(obj)
            obj.parent = self.rig
            obj.modifiers.new("Tangent basis", "TRIANGULATE")
            obj.modifiers.new("Skin", "ARMATURE").object = self.rig
            data.materials.append(self.mat)
            attr = data.color_attributes.new(
                name="Dye", type="FLOAT_COLOR", domain="POINT"
            )
            attr.data.foreach_set("color", np.array(colors, dtype="f").ravel())
            uv0 = data.uv_layers.new(name="UV0")
            for f in data.polygons:
                f.use_smooth = len(f.vertices) == 4
                seam = (
                    max(uv[j][0] for j in f.vertices)
                    - min(uv[j][0] for j in f.vertices)
                    > 0.6
                    and f.use_smooth
                )
                for loop_index in f.loop_indices:
                    x, y = uv[data.loops[loop_index].vertex_index]
                    uv0.data[loop_index].uv = (x + int(seam and x == 0), y)
            lookup = {}
            for i, g in enumerate(groups):
                for key, k in ({g: 1} if isinstance(g, str) else g).items():
                    if key not in lookup:
                        lookup[key] = obj.vertex_groups.new(name=key)
                    if k > 0:
                        lookup[key].add([i], k, "REPLACE")

    def animate(self, actions, pose):
        rig = self.rig
        ad = rig.animation_data_create()
        for name, count in actions.items():
            ad.action = bpy.data.actions.new(name)
            for frame in range(count + 1):
                changes = pose(name, frame / count)
                for bone in rig.pose.bones:
                    loc, rot, scale = changes.get(
                        bone.name, ((0, 0, 0), (0, 0, 0), (1, 1, 1))
                    )
                    # Upright edit bones have local Y up and local Z facing forward.
                    bone.location = (loc[0], loc[2], loc[1])
                    bone.rotation_mode = "XYZ"
                    bone.rotation_euler = (rot[0], rot[2], rot[1])
                    bone.scale = scale
                    for path in ["location", "rotation_euler", "scale"]:
                        bone.keyframe_insert(data_path=path, frame=frame + 1)
            action = ad.action
            ad.action = None
            track = ad.nla_tracks.new()
            track.name = name
            track.strips.new(name, 1, action)
            track.mute = True
        ad.nla_tracks[0].mute = False
        bpy.context.scene.frame_end = next(iter(actions.values()))
        bpy.context.scene.frame_set(1)

    def save(self, file, source=True):
        if source:
            bpy.ops.object.select_all(action="DESELECT")
            for o in self.rig.children:
                o.select_set(True)
            bpy.ops.wm.save_as_mainfile(filepath=str(out / (file + ".blend")))
        bpy.ops.export_scene.gltf(
            filepath=str(out / (file + "-raw.glb")),
            export_format="GLB",
            export_apply=True,
            export_tangents=True,
            export_vertex_color="ACTIVE",
            export_animation_mode="NLA_TRACKS",
            export_force_sampling=True,
            export_optimize_animation_size=True,
            export_def_bones=False,
        )


def move(v=(0, 0, 0), r=(0, 0, 0), s=(1, 1, 1)):
    return v, r, s
