import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, meshopt } from "@gltf-transform/functions";
import { MeshoptEncoder } from "meshoptimizer";
import { mkdir, stat } from "node:fs/promises";

await MeshoptEncoder.ready;
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ "meshopt.encoder": MeshoptEncoder });
const doc = await io.read("art/foundation/route-test.glb");
await doc.transform(
  dedup(),
  meshopt({ encoder: MeshoptEncoder, level: "medium" }),
);
await mkdir("public/assets", { recursive: true });
const path = "public/assets/route-test.glb";
await io.write(path, doc);
const triangles = doc
  .getRoot()
  .listMeshes()
  .flatMap((mesh) => mesh.listPrimitives())
  .reduce((total, p) => total + p.getIndices().getCount() / 3, 0);
console.log(
  path,
  (await stat(path)).size,
  "bytes",
  triangles,
  "unique triangles",
);
