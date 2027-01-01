import * as T from "three";
import { kit } from "./study";
import { weather } from "./surface";
const { sin, cos, PI } = Math;
const rock = 0x454151,
  black = 0x211f29,
  bronze = 0xaf6736,
  edge = 0xedb269;
export function crag(w: number, h: number, seed: number) {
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
  g.name = "rock_face";
  return g;
}
export function exterior(stations: number[]) {
  const { box: b, pillar: p, add, finish } = kit();
  // A continuous cliff with an excavated slot for the doorway.
  b(black, 0, 37, -13, 14, 6, 10);
  // The cavern continues behind the descending vault. Its back wall occludes daylight.
  b(0x19131e, 0, 0, -66, 52, 57, 4);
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
    for (let i = 0; i < 6; i++)
      add(
        crag(31 + i * 4, 48 + Math.cos(i * 5) * 15 + i * 5, i + 2),
        0x887478,
        s * (63 + i * 19),
        -29,
        -88 + i * 25,
      );
    for (const x of [5.95, 15.48]) {
      p(0x827478, s * x, 29, -6.32, 0.73, 1, 20);
      for (const y of [21, 22, 23, 34, 37, 38, 39])
        p(y === 34 ? bronze : rock, s * x, y, -6.32, 1.16, 1.13, 0.46);
      for (let i = 0; i < 11; i++) {
        const a = (i * PI) / 10;
        p(
          0x524752,
          s * x + 0.82 * cos(a),
          28,
          -6.32 + 0.84 * sin(a),
          0.083,
          0.1,
          10,
        );
      }
      p(bronze, s * x, 40.2, -6.32, 0.03, 0.95, 2.2);
    }
    b(black, s * 14, 25, -13, 19, 36, 9);
    b(rock, s * 10.7, 37, -8, 12, 7, 1.6);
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
      for (let f = 0; f < 12; f++) {
        const a = (f * PI) / 6;
        p(
          bronze,
          s * 5.14 + 0.59 * cos(a),
          22.45,
          z + 0.59 * sin(a),
          0.015,
          0.078,
          0.68,
        );
      }
    }
    for (let i = 0; i < 30; i++) {
      const z = 53 - 1.8 * i;
      b(rock, s * 5.17, 20.11, z, 0.76, 0.22, 1.78);
      for (const f of [-0.74, 0, 0.74])
        p(0x72656a, s * 5.17, 20.52, z + f, 0.13, 0.2, 0.71);
      for (const k of [-1, 1])
        add(
          new T.BoxGeometry(0.1, 0.1, 0.81).rotateX(k * 0.76),
          bronze,
          s * 5.17,
          20.55,
          z + k * 0.37,
        );
      b(0x98827b, s * 5.17, 20.93, z, 0.89, 0.15, 1.79);
      b(bronze, s * 3.58, 20.008, z, 0.05, 0.016, 1.8);
    }
  }
  return weather(finish());
}
export const ribs = [1, 5, 10, 17, 23, 28, 33];
export const vaultWidth = (i: number) =>
  5.38 + 2.2 * Math.sin((i * Math.PI) / 32) ** 2;
export function tunnel() {
  const { box: b, pillar: p, add, finish } = kit();
  const root = new T.Group();
  for (let i = 0; i < 34; i++) {
    const z = -i - 0.5,
      w = vaultWidth(i);
    for (let j = -3; j <= 3; j++)
      b(
        (i + j) % 3 ? 0x756a62 : 0x615965,
        2.26 * j,
        -0.2,
        z,
        2.245,
        0.4,
        0.992,
      );
    b(black, 0, 11, z, 20, 2, 1.03);
    for (const s of [-1, 1]) {
      b(rock, s * (w + 1.27), 4, z, 1.65, 13, 1.18);
      for (const x of [2.95, 3.16])
        b(bronze, s * x, 0.009, z, 0.06, 0.018, 0.99);
      if (i % 3 === 0)
        add(
          crag(1.25, 5 + sin(i) * 2, i + s),
          0x928c86,
          s * (w + 0.42),
          -0.28,
          z,
        );
      if (i % 6 === 3)
        for (let k = 0; k < 8; k++)
          p(
            k % 2 ? 0x467878 : 0x3c5869,
            s * (w - 1.21 + k * 0.14),
            0.86,
            z + sin(k),
            0.04,
            0.24,
            2 + sin(k),
            s * cos(k) * 0.33,
          );
      if (!ribs.includes(i)) continue;
      p(0x817567, s * w, 2.64, z, 0.57, 0.77, 5.3);
      for (const h of [0.23, 0.58, 1.05, 4.52, 4.88, 5.2])
        p(
          h === 1.05 || h === 4.52 ? bronze : rock,
          s * w,
          h,
          z,
          0.92,
          0.93,
          0.22,
        );
      for (let k = 0; k < 8; k++)
        p(
          bronze,
          s * w + 0.63 * cos((k * PI) / 4),
          2.8,
          z + 0.63 * sin((k * PI) / 4),
          0.045,
          0.085,
          3.6,
        );
      b(black, s * (w - 0.71), 1.7, z, 1.46, 0.25, 0.46);
      p(bronze, s * (w - 1.31), 1.94, z, 0.48, 0.19, 0.43);
      for (let j = 0; j < 15; j++) {
        const a = ((j + 0.5) * PI) / 30;
        b(
          j % 2 ? 0x837166 : rock,
          s * w * cos(a),
          5.1 + 4.7 * sin(a),
          z,
          1,
          (Math.hypot(w * sin(a), 4.7 * cos(a)) * PI) / 30 - 0.016,
          1.15,
          s * a,
        );
        for (const f of [-1, 1])
          b(
            bronze,
            s * (w - 0.38) * cos(a),
            5.1 + 4.3 * sin(a),
            z + f * 0.58,
            0.14,
            0.75,
            0.07,
            s * a,
          );
      }
    }
  }
  // Relief of the first crossing: a winged serpent above three ancestral boats.
  for (const s of [-1, 1])
    for (const z of [-14, -21]) {
      const x = s * 6.5;
      b(0x344251, x, 3.6, z, 0.24, 4.3, 4.3);
      for (const y of [1.5, 5.7]) b(bronze, x, y, z, 0.45, 0.14, 4.48);
      const line = (
        u: number,
        v: number,
        a: number,
        c: number,
        color: number,
        r = 0.043,
      ) => {
        const path = new T.LineCurve3(
          new T.Vector3(x - s * 0.19, v, z + u),
          new T.Vector3(x - s * 0.19, c, z + a),
        );
        add(new T.TubeGeometry(path, 1, r, 6), color, 0, 0, 0);
      };
      for (let j = 0; j < 28; j++) {
        const q = j / 28;
        line(
          q * 3.6 - 1.8,
          4 + 0.37 * sin(7 * q),
          ((j + 1) / 28) * 3.6 - 1.8,
          4 + 0.37 * sin((7 * (j + 1)) / 28),
          edge,
          0.075,
        );
        if (j < 9)
          line(
            -0.6 + j * 0.12,
            4.23,
            -1.8 + j * 0.19,
            5.38 - 0.3 * sin(j * 0.4),
            bronze,
          );
      }
      for (const a of [-1, 0, 1]) {
        line(a - 0.43, 3.16, a, 2.77, bronze);
        line(a, 2.77, a + 0.43, 3.16, bronze);
        line(a, 2.78, a, 3.52, edge);
      }
      for (let j = 0; j < 10; j++) {
        const q = -1.8 + j * 0.39;
        line(q, 1.94, q + 0.12, 2.3, edge, 0.025);
        line(q + 0.12, 2.3, q + 0.24, 2 + (j % 3) * 0.1, edge, 0.025);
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
