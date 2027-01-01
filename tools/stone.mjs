import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { simplify, meshopt } from "@gltf-transform/functions";
import { MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
const src = "tools/stone-source/",
  out = "public/stone/";
mkdirSync(out, { recursive: true });
for (const name of [
  "monastery_stone_floor",
  "byzantine_stone_wall",
  "rock_face",
])
  for (const map of ["Diffuse", "nor_gl", "arm"]) {
    const key = name + "_" + map;
    execFileSync("ffmpeg", [
      "-v",
      "error",
      "-y",
      "-i",
      src + key + ".jpg",
      "-quality",
      map === "Diffuse" ? "84" : "79",
      out + key + ".webp",
    ]);
  }
await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ "meshopt.encoder": MeshoptEncoder });
const doc = await io.read(src + "coastal_cliff_02.gltf");
for (const tex of doc.getRoot().listTextures()) {
  const data = execFileSync(
    "ffmpeg",
    [
      "-v",
      "error",
      "-i",
      "pipe:0",
      "-q:v",
      "5",
      "-f",
      "image2pipe",
      "-vcodec",
      "mjpeg",
      "pipe:1",
    ],
    { input: tex.getImage(), maxBuffer: 4000000 },
  );
  tex.setImage(data).setURI("");
}
await doc.transform(
  simplify({ simplifier: MeshoptSimplifier, ratio: 0.016, error: 0.012 }),
  meshopt({ encoder: MeshoptEncoder, level: "medium" }),
);
console.log(
  doc.getRoot().listMeshes()[0].listPrimitives()[0].getIndices().getCount() / 3,
);
await io.write(out + "basalt.glb", doc);

// Distant formations share the same textures as the foreground scan.
const distant = await io.read(src + "coastal_cliff_02.gltf");
for (const mat of distant.getRoot().listMaterials()) mat.dispose();
for (const tex of distant.getRoot().listTextures()) tex.dispose();
await distant.transform(
  simplify({ simplifier: MeshoptSimplifier, ratio: 0.0026, error: 0.05 }),
  meshopt({ encoder: MeshoptEncoder, level: "medium" }),
);
console.log(
  distant
    .getRoot()
    .listMeshes()[0]
    .listPrimitives()[0]
    .getIndices()
    .getCount() / 3,
);
await io.write(out + "basalt-far.glb", distant);
