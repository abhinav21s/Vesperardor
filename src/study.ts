import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const stone = 0x4a4755,
  trim = 0xa06a42,
  dark = 0x262332,
  gold = 0xe2a454,
  light = 0xffb757;
// Merge static solids per chunk, keeping emissive window and lamp cores separate.
function kit() {
  const solids: T.BufferGeometry[] = [],
    lights: T.BufferGeometry[] = [];
  function add(
    g: T.BufferGeometry,
    c: number,
    x: number,
    y: number,
    z: number,
    r = 0,
  ) {
    g.rotateZ(r).translate(x, y, z);
    const color = new T.Color(c);
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) color.toArray(colors, i);
    g.setAttribute("color", new T.BufferAttribute(colors, 3));
    (c === light ? lights : solids).push(g);
  }
  function box(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0,
  ) {
    add(new T.BoxGeometry(w, h, d), c, x, y, z, r);
  }
  function pillar(
    c: number,
    x: number,
    y: number,
    z: number,
    a: number,
    b: number,
    h: number,
    r = 0,
  ) {
    add(new T.CylinderGeometry(a, b, h, 10), c, x, y, z, r);
  }
  function finish() {
    const group = new T.Group();
    for (const set of [solids, lights]) {
      if (!set.length) continue;
      group.add(
        new T.Mesh(
          mergeGeometries(set),
          set === lights
            ? new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false })
            : new T.MeshStandardMaterial({
                vertexColors: true,
                roughness: 0.79,
              }),
        ),
      );
    }
    return group;
  }
  return { box, pillar, finish };
}
export function entrance(stations: number[]) {
  const { box: b, pillar: p, finish } = kit();
  b(dark, 0, 3.4, -16, 24, 1, 44);
  for (let i = 0; i < 28; i++)
    for (let j = -2; j <= 2; j++)
      b(
        i % 3 === 0 ? stone : 0x403e4b,
        j * 4,
        3.94,
        3.25 - i * 1.5,
        3.98,
        0.12,
        1.47,
      );
  for (const s of [-1, 1]) {
    b(trim, s * 2, 4.01, -16, 0.085, 0.02, 44);
    b(dark, s * 10.7, 11, -13, 2, 17, 35);
    for (const d of stations) {
      const x = s * 9;
      b(stone, x, 7, -d, 1.6, 6, 1.5);
      for (const y of [4.5, 9.6, 10]) b(trim, x, y, -d, 2, 0.24, 1.8);
      if (d < 22) {
        b(dark, s * 4, 4.7, -d, 0.72, 1.4, 0.72);
        p(trim, s * 4, 5.5, -d, 0.6, 0.25, 0.32);
        p(light, s * 4, 5.97, -d, 0.07, 0.36, 0.65);
      }
    }
    // Distinct staff and mantle silhouettes.
    const x = s * 6.5;
    b(stone, x, 4.9, -26, 4, 1.8, 4);
    b(trim, x, 5.75, -26, 4.15, 0.18, 4.15);
    p(0x575363, x, 8.7, -26, 1.05, 1.84, 5.8);
    p(trim, x, 9, -26, 1.45, 1.5, 0.3);
    p(stone, x, 11.45, -26, 1.45, 2.06, 1.5);
    p(gold, x, 12.13, -26, 1.13, 1.45, 0.25);
    p(0x817066, x, 13, -26, 0.94, 0.7, 1.7);
    p(dark, x, 13.71, -26, 1, 1.03, 0.5);
    p(trim, x, 14.34, -26, s > 0 ? 0.23 : 0.92, 1, 0.9);
    for (const a of [-1, 1]) {
      p(stone, x + a * 1.65, 10, -26, 0.51, 0.44, 3.2, a * 0.12);
      b(dark, x + a * 0.37, 13.12, -25.19, 0.45, 0.11, 0.16, a * 0.08);
      p(gold, x + a * 0.88, 14.18, -26, 0.02, 0.25, s > 0 ? 1.9 : 1, -a * 0.38);
      b(trim, x + a * 0.72, 10.9, -24.32, 0.16, 2.2, 0.16, -a * 0.56);
    }
    p(trim, x - s * 1.95, 9.35, -24.92, 0.11, 0.14, 7);
    p(gold, x - s * 1.95, 13.38, -24.92, 0, 0.38, 1.2);
    b(stone, s * 7.5, 11, -31, 7, 16, 1.5);
    b(trim, s * 4.2, 9, -29.68, 0.44, 10, 0.45);
    b(dark, s * 8.5, 5, -34, 1, 2, 8);
  }
  b(dark, 0, 21, -13, 24, 4, 36);
  b(stone, 0, 16.5, -30, 9, 5, 1.5);
  for (const d of stations)
    for (let i = 0; i < 19; i++) {
      const a = ((i + 0.5) * Math.PI) / 19;
      b(
        i % 2 ? stone : 0x585260,
        9 * Math.cos(a),
        10 + 9 * Math.sin(a),
        -d,
        1.18,
        1.51,
        1.5,
        a,
      );
    }
  return finish();
}
export function door(s: number) {
  const { box: b, finish } = kit();
  b(dark, s * 2, 9, -30, 4, 10, 0.6);
  for (const x of [0.13, 0.46, 3.72]) b(trim, s * x, 9, -29.64, 0.16, 10, 0.18);
  for (const y of [4.4, 5, 8.8, 13, 13.6])
    b(trim, s * 2, y, -29.59, 4, 0.22, 0.16);
  for (const size of [2.1, 1.78, 0.7])
    for (let i = 0; i < 16; i++) {
      const a = ((i + 0.5) * Math.PI) / 16 - Math.PI / 2;
      b(
        size === 0.7 ? light : gold,
        s * size * Math.cos(a),
        8.8 + size * Math.sin(a),
        -29.44,
        0.09,
        size * 0.194,
        0.17,
        s * a,
      );
    }
  return finish();
}
export function avenue(stations: number[]) {
  const { box: b, pillar: p, finish } = kit();
  const ramp = new T.BoxGeometry(16, 0.6, Math.hypot(20, 4) + 0.14);
  ramp.rotateX(-Math.atan(0.2)).translate(0, 1.7, -48);
  b(dark, 0, -0.54, -87, 22, 1, 58);
  for (let row = 0; row < 29; row++) {
    for (let j = -3; j <= 3; j++)
      b(
        (row + j) % 3 ? stone : 0x444250,
        j * 3,
        -0.03,
        -59 - row * 2,
        2.975,
        0.06,
        1.976,
      );
  }
  for (const s of [-1, 1]) {
    for (const x of [1.55, 1.75, 6.5])
      b(trim, s * x, 0.006, -87, 0.065, 0.012, 58);
    for (const [x, h] of [
      [8, 8],
      [14, 14],
      [19, 20],
      [23, 16],
      [28, 30],
      [32, 24],
      [38, 36],
      [47, 21],
    ])
      p(dark, s * x, 60 - h / 2, -102 + x * 0.4, 7, 0.35, h, s * 0.12);
    for (const z of [60, 70, 80, 90, 100]) {
      p(dark, s * 7, 1.65, -z, 0.08, 0.17, 3.3);
      p(trim, s * 7, 3.31, -z, 0.37, 0.13, 0.22);
      p(light, s * 7, 3.78, -z, 0.21, 0.33, 0.72);
      p(trim, s * 7, 4.33, -z, 0, 0.36, 0.39);
    }
  }
  for (let i = 0; i < 32; i++)
    b(stone, 0, i * 0.5 - 0.25, -111 - i * 0.84, 15, 0.55, 0.88);
  for (const s of [-1, 1])
    for (let i = 0; i < 6; i++) {
      const h = 3 + i * 2.6;
      b(dark, s * 9, h / 2, -111 - i * 5, 3, h, 5);
      b(trim, s * 9, h, -111 - i * 5, 3.2, 0.25, 5);
      b(light, s * 9, h + 0.55, -111 - i * 5, 0.6, 1, 0.6);
    }
  b(0x372636, 0, -11, -105, 240, 2, 140);
  b(0x413a50, 0, 62, -108, 240, 8, 180);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      b(dark, s * 7.7, 4.3 - i * 0.4, -39 - i * 2, 0.6, 1.3, 2);
      b(trim, s * 7.7, 4.99 - i * 0.4, -39 - i * 2, 0.7, 0.13, 2);
    }
    b(light, s * 10, -9.94, -50, 1.8, 0.2, 28);
    for (const [i, z] of stations.entries()) {
      const h = [11, 8, 15, 10, 18][s > 0 ? i : 4 - i];
      b(stone, s * 13, h / 2, -z, 8, h, 9.8);
      for (let y = 2; y < h; y += 3) {
        b(trim, s * 12, y + 1, -z, 7, 0.24, 10);
        for (const f of [-3, 0, 3]) {
          b(dark, s * 8.9, y, -z + f, 0.3, 1.8, 1.5);
          b(light, s * 8.72, y, -z + f, 0.15, 1.35, 0.75);
        }
      }
      for (const f of [-4, 4]) p(dark, s * 8.2, 3, -z + f, 0.4, 0.54, 6);
      b(0x832f35, s * 7.75, 5, -z, 0.15, 3.8, 2);
      b(trim, s * 7.75, 3.34, -z, 0.17, 0.12, 2);
      b(trim, s * 8.4, 6.9, -z, 1.7, 0.17, 2.2);
      b(dark, s * 8.3, 1.31, -z, 0.32, 2.62, 2.1);
      b(trim, s * 8.1, 1.3, -z, 0.12, 2.6, 0.08);
    }
    for (const [x, z, h] of [
      [36, 74, 24],
      [53, 91, 17],
      [26, 100, 30],
      [66, 127, 37],
      [43, 137, 26],
      [18, 124, 19],
      [82, 102, 28],
    ]) {
      const height = h + s * 4;
      p(stone, s * x, height / 2 - 5, -z, 6, 9, height + 10);
      p(trim, s * x, height + 2, -z, 0, 8, 7);
      for (let y = 3; y < height; y += 4)
        for (let j = -2; j <= 2; j++)
          b(light, s * x + j * 2, y, -z + 6.5, 0.75, 1.7, 1.3);
    }
    for (const x of [32, 74, 101])
      p(dark, s * x, 24, -x - 24, 8, 6, 72, s * 0.08);
  }
  // Royal terraces and stepped spires.
  for (let i = 0; i < 5; i++)
    b(stone, 0, -6 + i * 5, -149, 88 - i * 10, 5, 38 - i * 3);
  for (const x of [-20, -12, 0, 12, 20]) {
    const h = 40 - Math.abs(x) * 0.68;
    p(stone, x, h / 2, -147, 4, 6, h);
    for (let j = 0; j < 4; j++) p(trim, x, h + j * 2, -147, 4 - j, 6 - j, 2);
    p(gold, x, h + 10, -147, 0, 0.46, 6);
    for (let j = -1; j <= 1; j++) b(light, x + j * 2, h - 5, -143, 1, 6, 0.8);
  }
  const g = finish();
  g.add(new T.Mesh(ramp, new T.MeshStandardMaterial({ color: stone })));
  return g;
}
