// Author cross-sections in metres, bind the resulting surfaces, then export.
import * as T from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { NodeIO } from "@gltf-transform/core";
import { EXTMeshoptCompression } from "@gltf-transform/extensions";
import { MeshoptEncoder } from "meshoptimizer";
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
};
await MeshoptEncoder.ready;
const io = new NodeIO()
  .registerExtensions([EXTMeshoptCompression])
  .registerDependencies({ "meshopt.encoder": MeshoptEncoder });
const { sin, cos, PI } = Math;
const brass = 0xc89150,
  slate = 0x716970,
  shade = 0x39333d,
  hair = 0x241c23,
  skin = 0xae7451;
function studio(name) {
  const verts = [],
    colors = [],
    uv = [],
    indices = [],
    weights = [],
    joints = [],
    bones = [];
  function bone(label, x = 0, y = 0, z = 0, parent) {
    const b = new T.Bone();
    b.name = label;
    b.position.set(x, y, z);
    parent?.add(b);
    bones.push(b);
    return b;
  }
  const root = bone(name + "Root");
  // Rows contain height, transverse and sagittal radii, center offsets and optional joint influence.
  function loft(color, rows, joint = root, fold = 0, n = 20, warp = null) {
    const base = verts.length / 3,
      c = new T.Color(color);
    rows.forEach(([y, w, d, x = 0, z = 0, other = joint, mix = 0], j) => {
      for (let i = 0; i <= n; i++) {
        const a = (2 * PI * i) / n,
          r = 1 + fold * cos(12 * a + y * 0.5);
        const p = [x + sin(a) * w * r, y, z + cos(a) * d * r];
        if (warp) warp(p, a, j);
        verts.push(...p);
        const ao = 0.87 + 0.13 * cos(a * 12 + y * 0.5) * Math.min(1, fold * 18);
        colors.push(c.r * ao, c.g * ao, c.b * ao);
        uv.push(i / n, j / (rows.length - 1));
        joints.push(bones.indexOf(joint), bones.indexOf(other), 0, 0);
        weights.push(1 - mix, mix, 0, 0);
        if (i && j) {
          const k = base + j * (n + 1) + i;
          indices.push(k - n - 2, k - n - 1, k, k - n - 2, k, k - 1);
        }
      }
    });
  }
  function oval(c, x, y, z, w, h, d, b = root, n = 12) {
    loft(
      c,
      Array.from({ length: 9 }, (_, i) => {
        const a = (PI * i) / 8;
        return [y - h * cos(a), w * sin(a), d * sin(a), x, z];
      }),
      b,
      0,
      n,
    );
  }
  function face(y, k, c, beard, b = root) {
    const sculpt = (col, rows) =>
      loft(
        col,
        rows.map(([h, w, d, x = 0, z = 0]) => [
          y + h * k,
          w * k,
          d * k,
          x * k,
          z * k,
        ]),
        b,
        0,
        28,
      );
    sculpt(c, [
      [-1, 0.22, 0.4, 0, 0.17],
      [-0.78, 0.58, 0.68],
      [-0.32, 0.77, 0.82],
      [0.05, 0.82, 0.86],
      [0.47, 0.8, 0.81],
      [0.85, 0.68, 0.65],
      [1, 0.1, 0.15],
    ]);
    sculpt(c, [
      [-0.32, 0.16, 0.13, 0, 0.92],
      [-0.2, 0.15, 0.19, 0, 0.94],
      [0.28, 0.08, 0.09, 0, 0.81],
    ]);
    for (const s of [-1, 1]) {
      oval(
        shade,
        s * 0.34 * k,
        y + 0.08 * k,
        0.777 * k,
        0.218 * k,
        0.078 * k,
        0.058 * k,
        b,
      );
      oval(
        c,
        s * 0.34 * k,
        y + 0.07 * k,
        0.813 * k,
        0.145 * k,
        0.055 * k,
        0.038 * k,
        b,
      );
      oval(
        beard,
        s * 0.345 * k,
        y + 0.214 * k,
        0.78 * k,
        0.282 * k,
        0.065 * k,
        0.075 * k,
        b,
      );
      oval(c, s * 0.8 * k, y - 0.05 * k, 0, 0.105 * k, 0.22 * k, 0.14 * k, b);
      for (let i = 0; i < 4; i++)
        sculpt(beard, [
          [-1.62, 0.015, 0.015, s * (0.7 + i * 0.13), 0.23],
          [-0.8, 0.21, 0.17, s * (0.69 + i * 0.09), 0.24 - i * 0.2],
          [0.25, 0.15, 0.2, s * (0.69 + i * 0.06), 0.28 - i * 0.21],
          [0.8, 0.18, 0.23, s * 0.57, 0.14 - i * 0.18],
        ]);
    }
    if (name === "gardener") {
      oval(
        0x7a3f38,
        0,
        y - 0.47 * k,
        0.825 * k,
        0.3 * k,
        0.059 * k,
        0.055 * k,
        b,
      );
      for (let i = 0; i < 12; i++) {
        oval(
          beard,
          0.028 * sin(i * 2),
          y + 0.025 - i * 0.049,
          -0.134 - 0.041 * sin(i * 0.25),
          0.072 - 0.002 * i,
          0.065,
          0.057,
          b,
        );
        if (i % 5 === 0)
          oval(brass, 0, y - i * 0.049, -0.16, 0.068, 0.012, 0.055, b);
      }
      return;
    }
    for (let i = -5; i <= 5; i++) {
      const a = i / 5;
      sculpt(beard, [
        [-1.87 + 0.52 * a * a, 0.006, 0.01, a * 0.56, 0.96 - 0.27 * a * a],
        [-1.3 + 0.27 * a * a, 0.11, 0.145, a * 0.69, 0.94 - 0.28 * a * a],
        [-0.82, 0.14, 0.15, a * 0.68, 0.79 - 0.36 * a * a],
        [-0.54 + 0.27 * a * a, 0.09, 0.14, a * 0.63, 0.82 - 0.35 * a * a],
      ]);
    }
    for (const s of [-1, 1])
      sculpt(beard, [
        [-0.75, 0.012, 0.02, s * 0.61, 0.76],
        [-0.5, 0.22, 0.14, s * 0.36, 0.91],
        [-0.38, 0.21, 0.12, s * 0.16, 0.95],
        [-0.3, 0.05, 0.04, 0, 0.97],
      ]);
  }
  async function save() {
    const g = new T.BufferGeometry();
    for (const [id, values, n] of [
      ["position", verts, 3],
      ["color", colors, 3],
      ["uv", uv, 2],
      ["skinWeight", weights, 4],
      ["skinIndex", joints, 4],
    ])
      g.setAttribute(
        id,
        id === "skinIndex"
          ? new T.Uint16BufferAttribute(values, n)
          : new T.Float32BufferAttribute(values, n),
      );
    g.setIndex(indices);
    g.computeVertexNormals();
    const mat = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.78,
      side: T.DoubleSide,
    });
    const mesh = new T.SkinnedMesh(g, mat);
    mesh.name = name;
    mesh.add(root);
    mesh.updateMatrixWorld(true);
    mesh.bind(new T.Skeleton(bones));
    const scene = new T.Scene();
    scene.add(mesh);
    const bytes = await new GLTFExporter().parseAsync(scene, { binary: true });
    const doc = await io.readBinary(new Uint8Array(bytes));
    doc
      .createExtension(EXTMeshoptCompression)
      .setRequired(true)
      .setEncoderOptions({
        method: EXTMeshoptCompression.EncoderMethod.QUANTIZE,
      });
    await io.write("public/" + name + ".glb", doc);
    console.log(name, indices.length / 3, "triangles", bones.length, "bones");
  }
  return { loft, face, oval, save, root, bone };
}
for (const side of [-1, 1]) {
  const { loft, face, oval, save } = studio(side < 0 ? "watcher" : "keeper");
  loft(
    slate,
    [
      [0, 3.5, 2.2],
      [0.5, 3.54, 2.24],
      [1, 3.24, 2.1],
      [4, 2.72, 1.86],
      [7.6, 1.88, 1.38],
      [9, 2.17, 1.52],
      [11.4, 3, 1.68],
      [12.25, 2.68, 1.43],
      [12.93, 1.08, 1.02],
      [13.6, 0.82, 0.8],
    ],
    undefined,
    0.082,
    96,
  );
  for (const y of [0.34, 7.8, 8.24]) {
    const w = y < 1 ? 3.8 : 2.19,
      d = y < 1 ? 2.43 : 1.68;
    loft(brass, [
      [y, w, d],
      [y + 0.13, w, d],
    ]);
  }
  for (const s of [-1, 1]) {
    loft(
      0x544f5a,
      [
        [0.08, 1.24, 1.52, s * 3, -0.49],
        [3, 1.35, 1.56, s * 2.74, -0.41],
        [7.6, 1.1, 1.55, s * 2.58, -0.24],
        [10.8, 1, 1.66, s * 2.65],
        [12.1, 1.1, 1.62, s * 2.4],
        [12.7, 0.55, 1, s * 1.7],
      ],
      undefined,
      0.11,
      64,
    );
    loft(
      slate,
      [
        [8.6, 0.5, 0.47, s * 1.18, 2],
        [9.1, 1.04, 0.86, s * 2.33, 1],
        [10.4, 0.86, 1, s * 2.77, 0.64],
        [11.8, 1, 0.94, s * 2.37, 0.47],
        [12.22, 0.28, 0.48, s * 1.96, 0.28],
      ],
      undefined,
      0.064,
      64,
    );
    loft(
      slate,
      [
        [8.55, 0.13, 0.15, s * 2, 1.43],
        [9.13, 1.22, 0.8, s * 1.68, 1.63],
        [9.84, 0.67, 0.68, s * 0.93, 2.31],
        [10.17, 0.52, 0.45, s * 0.72, 2.32],
      ],
      undefined,
      0.05,
      48,
    );
    for (let j = 0; j < 4; j++)
      oval(
        slate,
        s * (0.27 + j * 0.157),
        9.85 + s * 0.22 - j * 0.06,
        2.77 - j * 0.056,
        0.145,
        0.38,
        0.235,
      );
    for (let j = 0; j < 4; j++)
      loft(j === 0 ? brass : 0x878087, [
        [10.1 - j * 0.68, 0.03, 0.1, s * (3.45 - j * 0.15), 1.22],
        [11.9 - j * 0.31, 0.58, 0.31, s * (2.95 - j * 0.14), 1.16 + j * 0.11],
        [12.3 - j * 0.14, 0.68, 0.38, s * 2.42, 1.13 + j * 0.14],
        [12.89, 0.18, 0.15, s * 0.86, 0.81],
      ]);
  }
  face(14.01, 1.15, 0x938689, 0x554d55);
  loft(
    brass,
    [
      [14.61, 1.11, 1.08],
      [14.78, 1.14, 1.1],
      [14.94, 1.01, 1],
      [15.88, side > 0 ? 1.46 : 0.87, 1.22],
      [15.95, 1.15, 1.05],
      [16, 0.02, 0.02],
    ],
    undefined,
    0.035,
    64,
    (p, a, j) => {
      if (j === 3) p[1] += 0.41 * cos(a * (side > 0 ? 7 : 5));
    },
  );
  loft(brass, [
    [0, 0.36, 0.36, 0, 2.56],
    [0.55, 0.31, 0.31, 0, 2.56],
    [0.74, 0.135, 0.135, 0, 2.56],
    [10.45, 0.14, 0.14, 0, 2.56],
    [10.67, 0.38, 0.38, 0, 2.56],
    [11.47, 0.01, 0.01, 0, 2.56],
  ]);
  await save();
}
for (const name of ["weaver", "gardener"]) {
  const { loft, face, oval, save, bone, root } = studio(name);
  const chest = bone("chest", 0, 1, 0, root);
  loft(
    0x983e2c,
    [
      [0.52, 0.35, 0.235],
      [0.56, 0.36, 0.24],
      [0.97, 0.213, 0.16],
      [1.28, 0.268, 0.16],
      [1.41, 0.3, 0.145],
      [1.48, 0.112, 0.098],
    ],
    chest,
    0.048,
    48,
  );
  loft(
    brass,
    [
      [0.91, 0.232, 0.177],
      [0.99, 0.231, 0.174],
    ],
    chest,
  );
  if (name === "gardener") {
    loft(
      0x275458,
      [
        [0.082, 0.37, 0.325],
        [0.17, 0.36, 0.315],
        [0.56, 0.31, 0.2],
        [0.92, 0.22, 0.14],
      ],
      root,
      0.064,
      64,
    );
    loft(
      brass,
      [
        [0.12, 0.38, 0.338],
        [0.158, 0.38, 0.338],
      ],
      root,
      0.05,
      64,
    );
    loft(
      0x37968e,
      [
        [0.66, 0.357, 0.236],
        [0.81, 0.295, 0.212],
        [0.99, 0.257, 0.19],
        [1.4, 0.335, 0.178],
        [1.49, 0.155, 0.127],
      ],
      chest,
      0.036,
      48,
      (v) => {
        v[1] += 0.095 * v[0];
      },
    );
  }
  for (let i = -8; i <= 8; i++)
    oval(
      brass,
      0.036 * i,
      0.558,
      0.241 * Math.sqrt(1 - (i * i) / 102),
      0.012,
      0.022,
      0.013,
      chest,
      6,
    );
  for (let i = 0; i < 5; i++)
    oval(brass, 0, 1.12 + i * 0.068, 0.165, 0.013, 0.013, 0.014, chest, 8);
  oval(skin, 0, 1.48, 0, 0.1, 0.11, 0.09, chest);
  face(1.636, 0.142, skin, hair, chest);
  oval(hair, 0, 1.73, -0.006, 0.128, 0.08, 0.14, chest);
  for (const s of [-1, 1]) {
    const leg = bone("hip" + s, s * 0.122, 0.86, 0, root),
      shin = bone("knee" + s, 0, -0.42, 0, leg),
      arm = bone("arm" + s, s * 0.27, 0.37, 0, chest);
    loft(
      0x313142,
      [
        [0.07, 0.066, 0.074, s * 0.122, 0, shin, 1],
        [0.22, 0.105, 0.114, s * 0.122, 0, shin, 1],
        [0.435, 0.104, 0.12, s * 0.122, 0, shin, 0.54],
        [0.61, 0.14, 0.158, s * 0.122],
        [0.89, 0.104, 0.14, s * 0.122],
      ],
      leg,
    );
    oval(0x483027, s * 0.122, 0.061, 0.042, 0.082, 0.062, 0.153, shin);
    loft(
      0x913924,
      [
        [0.81, 0.055, 0.065, s * 0.317, 0.064],
        [1.08, 0.074, 0.085, s * 0.32],
        [1.34, 0.088, 0.098, s * 0.27],
        [1.41, 0.05, 0.06, s * 0.24],
      ],
      arm,
    );
    oval(skin, s * 0.317, 0.761, 0.075, 0.047, 0.095, 0.062, arm);
  }
  await save();
}
for (const kind of ["varkhen", "aetherwing", "elder"]) {
  const elder = kind === "elder",
    flying = kind === "aetherwing";
  const { loft, oval, save, bone, root } = studio(kind);
  const hide = elder ? 0x706d92 : 0x34545a,
    scute = elder ? 0xb0b9bc : 0x466769;
  const neck = bone("neck", 0, 1.16, 0.65, root),
    tail = bone("tail", 0, 1, -0.95, root);
  oval(hide, 0, 1.08, 0, 0.535, 0.57, 1.36, root, 24);
  loft(
    hide,
    [
      [0.8, 0.3, 0.4, 0, 0.69],
      [1.17, 0.49, 0.56, 0, 0.73],
      [1.57, 0.38, 0.39, 0, 1],
      [1.98, 0.25, 0.27, 0, 1.18],
      [2.14, 0.19, 0.23, 0, 1.29],
    ],
    neck,
  );
  oval(hide, 0, 2.05, 1.44, 0.325, 0.3, 0.51, neck);
  oval(scute, 0, 1.97, 1.86, 0.248, 0.168, 0.395, neck);
  oval(0x24353b, 0, 1.86, 1.8, 0.245, 0.087, 0.401, neck);
  loft(
    hide,
    [
      [0.22, 0.006, 0.006, 0, -3.14],
      [0.32, 0.067, 0.31, 0, -2.67],
      [0.46, 0.144, 0.51, 0, -2.17],
      [0.74, 0.198, 0.62, 0, -1.77],
      [1, 0.31, 0.64, 0, -1.27],
      [1.33, 0.25, 0.45, 0, -1.03],
    ],
    tail,
  );
  for (let i = 0; i < 7; i++)
    loft(
      0x839078,
      [
        [1.48 + i * 0.115, 0.117, 0.128, 0, 0.51 + i * 0.059],
        [1.7 + i * 0.106, 0.01, 0.01, 0, 0.27 + i * 0.05],
      ],
      neck,
    );
  for (const s of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const y = 1.18 + j * 0.145;
      for (let i = 0; i < 5; i++) {
        const a = i * 0.47 - 0.78;
        oval(
          (i + j) % 3 ? scute : 0x587b74,
          s * (0.48 - j * 0.045) * cos(a),
          y + 0.028 * (i % 2),
          0.75 + j * 0.084 + (0.51 - 0.042 * j) * sin(a),
          0.055,
          0.102,
          0.09,
          neck,
          7,
        );
      }
    }
    oval(0x2a2523, 0.298 * s, 2.144, 1.68, 0.027, 0.052, 0.015, neck);
    oval(0xe1a343, 0.265 * s, 2.14, 1.66, 0.048, 0.059, 0.081, neck);
    loft(
      brass,
      [
        [2.18, 0.102, 0.17, s * 0.24, 1.29],
        [2.46, 0.077, 0.12, s * 0.343, 1.05],
        [2.66, 0.006, 0.008, s * 0.37, 0.79],
      ],
      neck,
    );
    for (let i = 0; i < 9; i++)
      oval(
        scute,
        s * 0.477,
        1.19 - (i % 2) * 0.105,
        (i - 4) * 0.176,
        0.075,
        0.145,
        0.164,
        root,
        8,
      );
    for (const f of [-1, 1]) {
      const thigh = bone(
        "haunch" + s + "f" + f,
        s * 0.355,
        1.08,
        f * 0.79,
        root,
      );
      const foot = bone("ankle" + s + "f" + f, 0, -0.53, 0.12 * f, thigh);
      loft(
        hide,
        [
          [0.1, 0.103, 0.121, s * 0.37, f * 0.79, foot, 1],
          [0.3, 0.106, 0.118, s * 0.37, f * 0.7, foot, 1],
          [0.55, 0.123, 0.139, s * 0.37, f * 0.91, foot, 0.55],
          [0.91, 0.217, 0.272, s * 0.37, f * 0.83],
          [1.18, 0.19, 0.22, s * 0.355, f * 0.79],
          [1.38, 0.07, 0.11, s * 0.355, f * 0.79],
        ],
        thigh,
      );
      for (let k = -1; k <= 1; k++)
        loft(
          0xbaa37d,
          [
            [0.02, 0.002, 0.01, s * 0.37 + k * 0.074, f * 0.79 + 0.395],
            [0.069, 0.035, 0.07, s * 0.37 + k * 0.074, f * 0.79 + 0.29],
            [0.12, 0.021, 0.069, s * 0.37 + k * 0.074, f * 0.79 + 0.22],
          ],
          foot,
          0,
          8,
        );
      oval(shade, s * 0.37, 0.095, f * 0.79 + 0.069, 0.142, 0.095, 0.24, foot);
    }
    if (elder) {
      const wing = bone("mantle" + s, s * 0.37, 1.36, 0, root);
      for (let j = 0; j < 6; j++) {
        const a = j * 0.07;
        loft(
          j % 2 ? 0x405876 : 0x616887,
          [
            [1.02 + j * 0.14, 0.018, 0.016, s * (0.55 + a), -2.52 + j * 0.24],
            [1.22 + j * 0.13, 0.092, 0.95, s * (0.57 + a), -0.9],
            [1.51 + j * 0.095, 0.16, 1.05, s * (0.46 + a), -0.51],
            [1.71 + j * 0.103, 0.072, 0.31, s * (0.43 + a), 0.13],
            [1.93 + j * 0.083, 0.005, 0.01, s * (0.41 + a), -0.24],
          ],
          wing,
          0.071,
          18,
        );
      }
      for (let j = 0; j < 4; j++) {
        const x = s * (0.26 + j * 0.018);
        loft(
          0xcabfa7,
          [
            [1.91 + j * 0.097, 0.09, 0.18, x, 1.49],
            [2.03 + j * 0.127, 0.103, 0.14, x * 1.7, 1.14],
            [2.07 + j * 0.19, 0.071, 0.1, x * 2.1, 0.78],
            [2.13 + j * 0.26, 0.005, 0.008, x * 2.52, 0.42],
          ],
          neck,
          0.09,
          16,
        );
      }
      for (let i = 0; i < 12; i++) {
        const a = i * 0.056;
        oval(
          i % 2 ? 0xe9d1aa : scute,
          s * (0.3 - 0.14 * a),
          2.21 - 0.16 * a,
          1.47 + a,
          0.044,
          0.072,
          0.063,
          neck,
          10,
        );
      }
    }
    if (flying) {
      const wing = bone("wing" + s, s * 0.37, 1.36, 0, root);
      // Thin, closed membrane with scalloped trailing edge and a raised wrist.
      loft(
        0x783e32,
        [
          [0, 0.11, 0.14],
          [0.2, 0.18, 0.81],
          [0.58, 0.13, 1.65],
          [0.77, 0.085, 1.25],
          [1, 0.064, 1.43],
          [1.32, 0.06, 0.82],
          [1.7, 0.056, 0.97],
          [2, 0.04, 0.6],
          [2.46, 0.04, 0.69],
          [3.55, 0.004, 0.015],
        ],
        wing,
        0,
        24,
        (p) => {
          const [h, u, z] = p;
          p[0] = s * (0.3 + u * 1.39);
          p[1] = 1.4 + h + 0.56 * sin(u * 1.6);
          p[2] = z + 0.34 - u * 0.39;
        },
      );
    }
  }
  if (!flying && !elder) {
    oval(0x874339, 0, 1.528, 0, 0.51, 0.18, 0.49);
    bone("saddle", 0, 1.65, 0, root);
  }
  await save();
}
