"""Run with blender --background --factory-startup --python-exit-code 1 --python tools/foundation.py."""
from pathlib import Path
import bpy
from mathutils import Vector

if not bpy.app.background:
    raise RuntimeError("Use a separate background process")
root = Path(__file__).resolve().parents[1]
source = root / "art/foundation"
review = root / "reviews/stage-01"
for folder in (source, review):
    folder.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"
scene.unit_settings.scale_length = 1
scene.render.engine = "CYCLES"
scene.cycles.samples = 4
scene.render.resolution_x = 800
scene.render.resolution_y = 480
scene.render.resolution_percentage = 100
scene.world = bpy.data.worlds.new("Studio")
scene.world.color = (0.18, 0.19, 0.22)
stone = bpy.data.materials.new("test_slate")
bronze = bpy.data.materials.new("test_bronze")
for material, color, metal in [(stone, (.16,.21,.25,1),0), (bronze,(.68,.35,.12,1),.6)]:
    material.use_nodes = True
    node = next(n for n in material.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    node.inputs["Base Color"].default_value = color
    node.inputs["Metallic"].default_value = metal
    node.inputs["Roughness"].default_value = .57

def block(name, pos, size, material):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos)
    obj = bpy.context.object
    obj.name = "test_" + name + "_lod0"
    obj.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(material)
    bevel = obj.modifiers.new("Edge", "BEVEL")
    bevel.width = min(.055, min(size)/5)
    bevel.segments = 2

for sign, side in [(-1,"west"),(1,"east")]:
    block(side,(sign*6,0,2.5),(.8,1,5),stone)
    for i in range(1,6):
        block(f"{side}_metre_{i}",(sign*6,0,i-.04),(.86,1.06,.08),bronze)
block("lintel",(0,0,5.4),(12.8,1,.8),stone)
block("key",(0,-.1,5.35),(.7,1.1,1),bronze)
sockets = {"entry":(0,-1,0),"exit":(0,1,0),"east":(5,0,0)}
for name, location in sockets.items():
    bpy.ops.object.empty_add(location=location)
    bpy.context.object.name = "socket_" + name

path = source / "route-test.glb"
bpy.ops.export_scene.gltf(filepath=str(path), export_format="GLB", export_yup=True,
                          export_apply=True, export_texcoords=True, export_tangents=True)
bpy.ops.object.camera_add(location=(5,-18,6))
scene.camera = bpy.context.object
scene.camera.rotation_euler = (Vector((0,0,2.8))-scene.camera.location).to_track_quat("-Z","Y").to_euler()
scene.camera.data.lens = 45
bpy.ops.object.light_add(type="AREA", location=(-3,-6,9))
lamp = bpy.context.object
lamp.rotation_euler = (Vector((0,0,3))-lamp.location).to_track_quat("-Z","Y").to_euler()
lamp.data.shape = "DISK"
lamp.data.size = 7
lamp.data.energy = 2200
bpy.ops.wm.save_as_mainfile(filepath=str(source/"route-test.blend"))
scene.render.filepath = str(review/"neutral.png")
bpy.ops.render.render(write_still=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(path))
for name, location in sockets.items():
    assert (bpy.data.objects["socket_"+name].matrix_world.translation - Vector(location)).length < .001
meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
assert len(meshes) == 14 and all(o.data.uv_layers and o.data.materials for o in meshes)
print("Round trip OK",len(meshes),"meshes",path.stat().st_size,"bytes")
