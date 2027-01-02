import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS, EXTTextureWebP } from "@gltf-transform/extensions";
import { dedup, meshopt, weld } from "@gltf-transform/functions";
import {
  MeshoptEncoder,
  MeshoptDecoder,
  MeshoptSimplifier,
} from "meshoptimizer";
import { execFileSync } from "node:child_process";
import { stat } from "node:fs/promises";
await Promise.all([
  MeshoptEncoder.ready,
  MeshoptDecoder.ready,
  MeshoptSimplifier.ready,
]);
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    "meshopt.encoder": MeshoptEncoder,
    "meshopt.decoder": MeshoptDecoder,
  });
const compact = process.argv.includes("--compact");
const descent = process.argv.includes("--descent");
const entrance = descent || compact || process.argv.includes("--gate");
const assetName = (descent ? "descent" : "gate") + (compact ? "-compact" : "");
for (const level of entrance ? [0] : [0, 1]) {
  const doc = await io.read(
    entrance
      ? "art/entrance/" + assetName + "-raw.glb"
      : level
        ? "art/architecture/ashwing-far.glb"
        : "art/architecture/ashwing.glb",
  );
  await doc.transform(dedup());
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
        compact
          ? "scale=256:256"
          : entrance
            ? "scale=512:512"
            : level
              ? "scale=256:256"
              : "null",
        "-c:v",
        "libwebp",
        "-quality",
        compact || level ? "80" : "92",
        "-f",
        "webp",
        "pipe:1",
      ],
      { input: tex.getImage(), maxBuffer: 8000000 },
    );
    tex.setImage(bytes).setURI("").setMimeType("image/webp");
  }
  await doc.transform(
    weld(),
    meshopt({ encoder: MeshoptEncoder, level: "high" }),
  );
  const file = entrance
    ? "public/assets/" + assetName + ".glb"
    : "public/assets/ashwing-lod" + level + ".glb";
  await io.write(file, doc);
  const root = (await io.read(file)).getRoot();
  const meshes = root.listMeshes().flatMap((m) => m.listPrimitives());
  for (const p of meshes) {
    for (const key of [
      "POSITION",
      "NORMAL",
      "TANGENT",
      "TEXCOORD_0",
      "COLOR_0",
    ]) {
      if (!p.getAttribute(key)?.getArray().every(Number.isFinite))
        throw Error(key);
    }
  }
  console.log(
    file,
    (await stat(file)).size,
    "bytes",
    meshes.length,
    "primitives",
    meshes.reduce((sum, p) => sum + p.getIndices().getCount() / 3, 0),
    "triangles",
  );
  for (const t of root.listTextures())
    console.log(t.getName(), t.getSize(), t.getImage().length);
}
