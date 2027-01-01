import * as T from "three";
// Periodic multi-octave mineral grain. Derive tangent normals and roughness from
// the same height field so fissures break highlights on the actual surface.
function mineral() {
  const size = 512,
    H = new Float32Array(size * size);
  let seed = 919;
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let n = 4; n <= size; n *= 2) {
    const grid = Float32Array.from({ length: n * n }, random);
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const u = (x * n) / size,
          v = (y * n) / size,
          i = Math.floor(u),
          j = Math.floor(v),
          a = u - i,
          b = v - j;
        const at = (p: number, q: number) => grid[(p % n) + (q % n) * n] - 0.5;
        H[x + y * size] +=
          ((1 - b) * ((1 - a) * at(i, j) + a * at(i + 1, j)) +
            b * ((1 - a) * at(i, j + 1) + a * at(i + 1, j + 1))) *
          Math.pow(4 / n, 0.32);
      }
  }
  function tex(kind: string) {
    const bytes = new Uint8Array(size * size * 4);
    for (let i = 0; i < H.length; i++) {
      const h = H[i],
        grain = T.MathUtils.clamp(
          195 + 65 * h - 55 * Math.exp(-Math.abs(h + 0.13) * 97),
          55,
          250,
        );
      const dx = H[(i + 1) % H.length] - h,
        dy = H[(i + size) % H.length] - h;
      const values =
        kind === "normal"
          ? [128 - 133 * dx, 128 - 133 * dy, 245]
          : kind === "rough"
            ? [255, 246 - grain * 0.34, 255]
            : [grain, grain, grain];
      for (let j = 0; j < 3; j++)
        bytes[i * 4 + j] = T.MathUtils.clamp(values[j], 0, 255);
      bytes[i * 4 + 3] = 255;
    }
    const t = new T.DataTexture(bytes, size, size);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.generateMipmaps = true;
    t.magFilter = T.LinearFilter;
    t.minFilter = T.LinearMipmapLinearFilter;
    t.needsUpdate = true;
    return t;
  }
  return {
    map: tex("stone"),
    normalMap: tex("normal"),
    roughnessMap: tex("rough"),
  };
}
const photometry = new Map<
  string,
  {
    map: T.Texture;
    normalMap: T.Texture;
    aoMap: T.Texture;
    roughnessMap: T.Texture;
  }
>();
export async function stoneMaps() {
  const loader = new T.TextureLoader();
  await Promise.all(
    ["rock_face", "monastery_stone_floor", "byzantine_stone_wall"].map(
      async (name) => {
        if (photometry.has(name)) return;
        const [map, normalMap, arm] = await Promise.all(
          ["Diffuse", "nor_gl", "arm"].map((k) =>
            loader.loadAsync("/stone/" + name + "_" + k + ".webp"),
          ),
        );
        for (const t of [map, normalMap, arm]) {
          t.wrapS = t.wrapT = T.RepeatWrapping;
          t.anisotropy = 4;
        }
        map.colorSpace = T.SRGBColorSpace;
        photometry.set(name, { map, normalMap, aoMap: arm, roughnessMap: arm });
      },
    ),
  );
}
let atlas: ReturnType<typeof mineral> | undefined;
export function weather<TModel extends T.Object3D>(group: TModel) {
  atlas ??= mineral();
  group.traverse((o) => {
    if (
      !(o instanceof T.Mesh) ||
      !(o.material instanceof T.MeshStandardMaterial)
    )
      return;
    const maps = photometry.get(o.name);
    Object.assign(o.material, maps ?? atlas);
    if (maps) {
      o.material.color.setRGB(2.1, 2.12, 2.28);
      o.material.aoMapIntensity = 1.2;
    }
    if (o.name === "metal") {
      o.material.metalness = 0.51;
      o.material.roughness = 0.47;
    }
    o.castShadow = true;
    o.receiveShadow = true;
  });
  return group;
}
