/// <reference types="vite/client" />
import { LoadingManager, type WebGLRenderer } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import basisJS from "three/examples/jsm/libs/basis/basis_transcoder.js?url";
import basisWasm from "three/examples/jsm/libs/basis/basis_transcoder.wasm?url";

export function modelLoader(renderer: WebGLRenderer) {
  const manager = new LoadingManager();
  manager.setURLModifier((url) => {
    if (url === "basis_transcoder.js") return basisJS;
    if (url === "basis_transcoder.wasm") return basisWasm;
    return url;
  });
  const textures = new KTX2Loader(manager)
    .setWorkerLimit(1)
    .detectSupport(renderer);
  const loader = new GLTFLoader(manager)
    .setMeshoptDecoder(MeshoptDecoder)
    .setKTX2Loader(textures);
  return {
    prepareTextures: () => textures.init(),
    async load(url: string, signal: AbortSignal) {
      const response = await fetch(url, { signal });
      if (!response.ok) throw Error("Unable to load " + url);
      const data = await response.arrayBuffer();
      signal.throwIfAborted();
      const { scene, animations } = await loader.parseAsync(
        data,
        url.slice(0, url.lastIndexOf("/") + 1),
      );
      scene.animations = animations;
      return scene;
    },
    dispose: () => textures.dispose(),
  };
}
