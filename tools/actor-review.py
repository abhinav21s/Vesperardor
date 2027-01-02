"""Assemble editable review scenes from the original actors without touching live Blender."""

from pathlib import Path
import bpy
from mathutils import Vector

if not bpy.app.background:
    raise RuntimeError("Background only")
root = Path(__file__).resolve().parents[1]
folder = root / "art/actors"


def add(name, clip, x=0):
    with bpy.data.libraries.load(str(folder / (name + ".blend")), link=False) as (
        source,
        target,
    ):
        target.objects = source.objects
    col = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(col)
    for o in target.objects:
        col.objects.link(o)
    rig = next(o for o in col.objects if o.type == "ARMATURE")
    rig.location.x = x
    rig.name = name
    for t in rig.animation_data.nla_tracks:
        t.mute = t.name != clip
    return rig


def aim(o, target):
    o.rotation_euler = (Vector(target) - o.location).to_track_quat("-Z", "Y").to_euler()


for road in [True, False]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0
    sc = bpy.context.scene
    sc.world = bpy.data.worlds.new("Neutral")
    sc.world.color = (0.45, 0.5, 0.58)
    sc.render.engine = "CYCLES"
    sc.cycles.samples = 4
    sc.cycles.use_denoising = True
    sc.render.fps = 24
    sc.frame_end = 24 if road else 72
    if road:
        beast = add("varkhen", "Walk")
        rider = add("citizen0", "Ride")
        rider.parent = beast
        rider.parent_type = "BONE"
        rider.parent_bone = "Seat"
        rider.location = (0, -0.084, 0)
        rider.rotation_euler.x = -1.570796327
    else:
        for i in range(8):
            add("citizen" + str(i), "Idle", (i - 3.5) * 0.846).scale.z = [
                1,
                1.06,
                0.96,
                0.99,
                0.946,
                0.988,
                0.92,
                1.012,
            ][i]
    sc.frame_set(6)
    bpy.ops.mesh.primitive_plane_add(size=100)
    floor = bpy.context.object
    floor.name = "Review floor"
    mat = bpy.data.materials.new("Cool slate")
    mat.diffuse_color = (0.135, 0.143, 0.158, 1)
    floor.data.materials.append(mat)
    target = (0, 0, 1.34 if road else 0.925)
    bpy.ops.object.camera_add(location=(7, -4, 2.37) if road else (0, -10, 1.57))
    cam = sc.camera = bpy.context.object
    cam.data.lens = 50
    aim(cam, target)
    for loc, energy in [((-3, -4, 6), 550), ((3, -3, 4), 355), ((0, 2, 5), 415)]:
        bpy.ops.object.light_add(type="AREA", location=loc)
        key = bpy.context.object
        key.data.energy = energy
        key.data.size = 4
        aim(key, target)
    sc.render.resolution_x = 1248 if road else 1640
    sc.render.resolution_y = 774 if road else 575
    sc.render.resolution_percentage = 100
    name = "mounted" if road else "lineup"
    sc.render.filepath = str(
        root
        / ("reviews/stage-05" if road else "reviews/stage-06")
        / (name + "-blender.png")
    )
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            space = area.spaces.active
            space.region_3d.view_perspective = "CAMERA"
            space.overlay.show_overlays = False
            space.shading.color_type = "VERTEX"
    bpy.ops.object.select_all(action="DESELECT")
    bpy.ops.wm.save_as_mainfile(filepath=str(folder / (name + ".blend")), compress=True)
    bpy.ops.render.render(write_still=True)
