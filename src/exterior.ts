import * as T from "three";
import { kit } from "./study";
import { weather } from "./surface";
const { sin, cos, PI } = Math;
const rock = 0x454151,
  black = 0x211f29,
  bronze = 0xaf6736,
  edge = 0xedb269;
function crag(w: number, h: number, seed: number) {
  const columns = 36,
    rows = 24,
    vs = [],
    uv = [],
    idx = [];
  for (let y = 0; y <= rows; y++)
    for (let x = 0; x <= columns; x++) {
      const a = (x / columns) * 2 * PI,
        b = y / rows;
      const u = a + b * 0.25 + 0.13 * sin(seed + 6 * b);
      const relief =
        0.14 * sin(7 * u + seed) +
        0.08 * cos(13 * u + seed) +
        0.065 * sin(22 * a + seed + b * 2) +
        0.063 * cos(5 * y + 11 * a);
      const r =
        w *
        (1 + relief) *
        Math.pow(1 - b, 0.48 + 0.23 * sin(seed * 19)) *
        (1 + 0.16 * sin(13 * b + seed) + 0.07 * cos(22 * b + seed));
      vs.push(
        sin(a) * r + w * b * (0.38 * sin(seed * 11) + 0.15 * cos(8 * b + seed)),
        h * b + h * 0.078 * sin(8 * a + seed) * sin(b * PI),
        cos(a) * r * 0.73,
      );
      uv.push(x * 0.41, y * 0.39);
      if (x && y) {
        const k = y * (columns + 1) + x;
        idx.push(
          k - columns - 2,
          k - columns - 1,
          k,
          k - columns - 2,
          k,
          k - 1,
        );
      }
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(vs, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
export function exterior(stations: number[]) {
  const { box: b, pillar: p, add, finish } = kit();
  // A continuous cliff with an excavated slot for the doorway.
  b(black, 0, 37, -13, 14, 6, 10);
  // The cavern continues behind the descending vault. Its back wall occludes daylight.
  b(0x19131e, 0, 0, -66, 52, 57, 4);
  for (let i = -4; i <= 4; i++)
    add(crag(10, 46 + sin(i * 3) * 14, i + 26), rock, i * 8, 33, -18);
  for (let i = -10; i <= 10; i++) {
    const h = 35 + 12 * sin(i * 13.7) + 9 * cos(i * 2.7);
    add(
      crag(4.2, h, i),
      i % 2 ? rock : 0x514954,
      i * 2.1,
      39 - Math.abs(i) * 0.76,
      -9.7 + sin(i) * 1.2,
    );
  }
  for (let i = 0; i < 7; i++)
    b(i % 2 ? bronze : rock, 0, 34.5 + i * 0.72, -8.5, 13 - i * 1.3, 0.68, 1);
  b(rock, 0, 30, -11, 10, 8, 5);
  for (let i = 0; i < 24; i++) {
    const a = (i * PI) / 12;
    b(bronze, 1.29 * cos(a), 35.74 + 1.29 * sin(a), -7.78, 0.13, 0.35, 0.19, a);
    b(edge, 0.82 * cos(a), 35.74 + 0.82 * sin(a), -7.75, 0.7, 0.068, 0.21, a);
  }
  b(black, 0, 35.85, -8.15, 6, 3.66, 0.55);

  b(black, 0, 18.94, 23, 12, 1.85, 62);
  for (let i = 0; i < 41; i++)
    for (let j = -3; j <= 3; j++)
      b(
        [0x726a65, 0x605862, 0x695f61, 0x655a59][(i * 3 + j + 4) % 4],
        j * 1.65,
        19.92,
        53.25 - i * 1.5,
        1.638,
        0.16,
        1.484,
      );
  for (const s of [-1, 1]) {
    for (const [i, x] of [35, 46, 57, 68, 78, 94, 119].entries()) {
      add(
        crag(14 + i, 92 + sin(i * 3 + s) * 25 - i * 5, i + s),
        i % 2 ? 0x5d5360 : rock,
        s * x,
        -27,
        -35 - i * 2,
      );
      add(
        crag(22, 43 + 17 * cos(i + s), i),
        0x684e53,
        s * (x + 36),
        -25,
        -4 + sin(i) * 29,
      );
    }
    for (let i = 0; i < 18; i++) {
      const x = 8.6 + i * 1.52;
      add(
        crag(2.3 + i * 0.23, 76 + 14 * cos(i * 7 + s), i),
        i % 3 ? 0x504954 : 0x6d5f60,
        s * x,
        -16,
        -12 + i * 0.28,
      );
    }
    b(black, s * 14, 21, -13, 19, 28, 9);
    b(rock, s * 10.7, 18.4, -3, 10.8, 5.5, 8);
    for (let j = 0; j < 4; j++)
      b(
        j === 2 ? bronze : rock,
        s * 10.7,
        20.2 + j * 0.47,
        -3,
        10.4 - j * 0.34,
        0.46,
        8 - j * 0.37,
      );
    for (const x of [4.22, 4.66, 5.14, 5.6]) {
      const r = x - 4;
      b(r < 0.5 ? bronze : black, s * x, 27, -7.62, 0.4, 14, 1.3);
      b(edge, s * x, 27, -6.94, 0.067, 14, 0.09);
      for (let i = 0; i < 20; i++) {
        const a = ((i + 0.5) * PI) / 40;
        b(
          r < 0.5 ? bronze : rock,
          s * x * cos(a),
          34 + x * sin(a),
          -7.6,
          0.46,
          (x * PI) / 40 + 0.025,
          1.4,
          s * a,
        );
      }
    }
    for (const z of stations) {
      b(rock, s * 5.14, 20.94, z, 1.3, 2, 1.3);
      b(bronze, s * 5.14, 21.97, z, 1.46, 0.14, 1.46);
      p(black, s * 5.14, 22.22, z, 0.67, 0.29, 0.5);
      p(edge, s * 5.14, 22.47, z, 0.71, 0.68, 0.09);
    }
    for (let i = 0; i < 30; i++) {
      const z = 53 - 1.8 * i;
      b(rock, s * 5.17, 20.43, z, 0.76, 0.86, 1.77);
      b(0x98827b, s * 5.17, 20.93, z, 0.89, 0.15, 1.79);
      b(bronze, s * 3.58, 20.008, z, 0.05, 0.016, 1.8);
    }
  }
  return weather(finish());
}
export function tunnel() {
  const { box: b, pillar: p, finish } = kit();
  // 16 m drop in 30 m of run. The descending vault hides the lower terrace.
  const root = new T.Group();
  for (let i = 0; i < 34; i++) {
    const z = -i - 0.5;
    b(i % 2 ? rock : 0x554c50, 0, -0.2, z, 15, 0.4, 0.985);
    b(black, 0, 9, z, 15, 2, 1.02);
    for (const s of [-1, 1]) {
      b(rock, s * 6.5, 4, z, 1.5, 10, 1.02);
      b(bronze, s * 3, 0.01, z, 0.05, 0.02, 1);
      if (i % 4 === 0) {
        b(black, s * 5.38, 2.3, z, 0.83, 5.5, 0.93);
        p(bronze, s * 4.73, 2.15, z, 0.38, 0.23, 0.52);
        p(0xffb757, s * 4.73, 2.67, z, 0.075, 0.25, 0.63);
        for (let j = 0; j < 10; j++) {
          const a = ((j + 0.5) * PI) / 20;
          b(
            j % 2 ? 0x71615b : rock,
            s * 5.4 * cos(a),
            4 + 4.1 * sin(a),
            z,
            0.7,
            0.84,
            0.96,
            s * a,
          );
        }
      }
    }
  }
  const g = finish();
  g.rotation.x = -Math.atan2(16, 30);
  g.position.set(0, 20, -8);
  root.add(g);
  return weather(root);
}
export function leaf(s: number) {
  const { box: b, finish } = kit();
  b(0x211f28, s * 2.01, 27, -7.86, 4.02, 14, 0.47);
  for (const x of [0.09, 0.31, 3.67, 3.95])
    b(bronze, s * x, 27, -7.57, 0.14, 14, 0.15);
  for (const y of [20.35, 20.77, 26.95, 33.23, 33.65])
    b(bronze, s * 2, y, -7.53, 3.92, 0.19, 0.18);
  for (let i = 0; i < 32; i++) {
    const a = ((i + 0.5) * PI) / 32 - PI / 2;
    for (const r of [0.87, 1.13, 2.8, 3.05])
      b(
        r === 2.8 ? edge : bronze,
        s * r * cos(a),
        27 + r * sin(a),
        -7.38,
        0.105,
        r * 0.1,
        0.16,
        s * a,
      );
    if (i % 2)
      b(
        edge,
        s * 1.94 * cos(a),
        27 + 1.94 * sin(a),
        -7.43,
        i % 4 === 1 ? 1.43 : 0.85,
        0.082,
        0.16,
        s * a,
      );
    for (const x of [0.27, 3.7])
      b(edge, s * x, 20.35 + i * 0.425, -7.37, 0.124, 0.124, 0.13, 0.785);
  }
  const g = weather(finish());
  g.traverse((o) => {
    if (o instanceof T.Mesh) {
      o.material.metalness = 0.47;
      o.material.roughness = 0.57;
    }
  });
  return g;
}
