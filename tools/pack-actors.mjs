import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS, EXTTextureWebP } from "@gltf-transform/extensions";
import { dedup, meshopt, weld, resample } from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder } from "meshoptimizer";
import { execFileSync } from "node:child_process";
import { stat } from "node:fs/promises";
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    "meshopt.encoder": MeshoptEncoder,
    "meshopt.decoder": MeshoptDecoder,
  });
for (const id of process.argv.slice(2)) {
  const doc = await io.read("art/actors/" + id + "-raw.glb");
  await doc.transform(dedup(), resample(), weld());
  doc.createExtension(EXTTextureWebP).setRequired(true);
  for (const tex of doc.getRoot().listTextures()) {
    const bytes = execFileSync(
      "ffmpeg",
      [
        "-v",
        "error",
        "-i",
        "pipe:0",
        "-vf",
        id.includes("far") ? "scale=128:128" : "null",
        "-c:v",
        "libwebp",
        "-quality",
        "88",
        "-f",
        "webp",
        "pipe:1",
      ],
      { input: tex.getImage() },
    );
    tex.setImage(bytes).setURI("").setMimeType("image/webp");
  }
  await doc.transform(meshopt({ encoder: MeshoptEncoder, level: "high" }));
  const path = "public/assets/" + id + ".glb";
  await io.write(path, doc);
  const root = (await io.read(path)).getRoot();
  const prim = root.listMeshes().flatMap((m) => m.listPrimitives());
  for (const p of prim)
    for (const k of [
      "POSITION",
      "WEIGHTS_0",
      "JOINTS_0",
      "NORMAL",
      "COLOR_0",
      "TEXCOORD_0",
    ])
      if (!p.getAttribute(k)?.getArray().every(Number.isFinite)) throw Error(k);
  console.log(
    id,
    (await stat(path)).size,
    "bytes",
    prim.reduce((sum, p) => sum + p.getIndices().getCount() / 3, 0),
    "triangles",
    root.listTextures().length,
    "maps",
    root.listSkins()[0].listJoints().length,
    "bones",
    root
      .listAnimations()
      .map((a) => a.getName())
      .join(" "),
  );
}
