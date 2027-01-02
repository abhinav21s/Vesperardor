import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

export async function cliffAsset(signal: AbortSignal, far = false) {
  const response = await fetch(
    far ? "/stone/basalt-far.glb" : "/stone/basalt.glb",
    { signal },
  );
  if (!response.ok) throw Error("Missing cliff");
  const { scene } = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .parseAsync(await response.arrayBuffer(), "/");
  scene.updateMatrixWorld(true);
  let mesh: T.Mesh | undefined;
  scene.traverse((o) => {
    if (o instanceof T.Mesh) mesh = o;
  });
  if (!mesh) throw Error("Empty cliff");
  // Meshopt's normalized 16-bit coordinates cannot hold world-space meters.
  const pos = mesh.geometry.getAttribute("position");
  const meters = new T.Float32BufferAttribute(
    new Float32Array(pos.count * 3),
    3,
  );
  for (let i = 0; i < pos.count; i++)
    meters.setXYZ(i, pos.getX(i), pos.getY(i), pos.getZ(i));
  mesh.geometry.setAttribute("position", meters);
  mesh.geometry.applyMatrix4(mesh.matrixWorld);
  mesh.geometry.computeBoundingBox();
  const box = mesh.geometry.boundingBox!,
    size = box.getSize(new T.Vector3()),
    center = box.getCenter(new T.Vector3());
  mesh.geometry
    .translate(-center.x, -box.min.y, -center.z)
    .scale(1 / size.x, 1 / size.y, 1 / size.z);
  const mat = mesh.material as T.MeshStandardMaterial;
  mat.color.setRGB(0.52, 0.52, 0.63);
  mat.aoMap = mat.roughnessMap;
  return mesh;
}
type Shelf = [number, number, number, number, number, number, number, number];
export function shelves(source: T.Mesh, placements: Shelf[]) {
  const batch = new T.InstancedMesh(
    source.geometry,
    source.material,
    placements.length,
  );
  const o = new T.Object3D();
  placements.forEach(([x, y, z, w, h, d, yaw, roll], i) => {
    o.position.set(x, y, z);
    o.rotation.set(0, yaw, roll);
    o.scale.set(w, h, d);
    o.updateMatrix();
    batch.setMatrixAt(i, o.matrix);
  });
  batch.castShadow = batch.receiveShadow = true;
  return batch;
}
export function escarpment(source: T.Mesh) {
  // Interlock fault faces behind the gate and continue their bedding into the ravine.
  return shelves(source, [
    [-33, -25, -11, 49, 54, 23, 0.12, -0.11],
    [32, -27, -14, 45, 62, 22, -0.24, 0.14],
    [-31, 16, -8, 44, 33, 14, 0.08, 0.09],
    [32, 13, -10, 42, 46, 18, -0.1, -0.18],
    [0, 39, -10, 52, 32, 16, 0.04, -0.08],
    [-16, 36, -18, 47, 39, 27, -0.31, 0.18],
    [17, 55, -25, 47, 35, 23, 0.26, -0.25],
    [-57, -32, -30, 57, 63, 22, -0.53, -0.37],
    [-90, -24, -47, 66, 60, 28, -0.62, 0.14],
    [68, -30, -14, 57, 67, 25, 0.3, 0.18],
    [-16, -24, -4, 20, 44, 10, 0.14, -0.07],
    [17, -28, -4, 20, 47, 13, -0.05, 0.05],
  ]);
}
