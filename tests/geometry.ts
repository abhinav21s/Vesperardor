import { readFileSync } from "node:fs";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
export async function geometry(name: string) {
  const data = readFileSync("public/assets/" + name + ".glb");
  const size = data.readUInt32LE(12);
  const doc = JSON.parse(data.toString("utf8", 20, 20 + size));
  // Decode geometry in Node. The browser loads the original textures.
  for (const m of doc.materials) {
    delete m.normalTexture;
    delete m.occlusionTexture;
    delete m.pbrMetallicRoughness.baseColorTexture;
    delete m.pbrMetallicRoughness.metallicRoughnessTexture;
  }
  data.write(JSON.stringify(doc).padEnd(size), 20, size);
  const { scene } = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .parseAsync(Uint8Array.from(data).buffer, "");
  return scene;
}
