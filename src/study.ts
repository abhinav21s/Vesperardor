import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const stone = 0x4a4755,
  trim = 0xa06a42,
  dark = 0x262332,
  gold = 0xe2a454,
  light = 0xffb757;
// Merge static solids per chunk, keeping emissive window and lamp cores separate.
export function kit() {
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
  return { box, pillar, add, finish };
}
export function avenue(stations: number[]) {
  const { box: b, pillar: p, add, finish } = kit();
  // Arched bays face the avenue. Wedge stones are extruded along the facade normal.
  function arch(x: number, y: number, z: number, r: number, width: number) {
    const count = 11;
    for (let j = 0; j < count; j++) {
      const a = (j * Math.PI) / count + 0.006,
        end = ((j + 1) * Math.PI) / count - 0.006;
      const shape = new T.Shape();
      const outer = r + width * (j === 5 ? 1.35 : 1);
      shape.moveTo(r * Math.cos(a), r * Math.sin(a));
      for (const [angle, size] of [
        [a, outer],
        [end, outer],
        [end, r],
      ])
        shape.lineTo(size * Math.cos(angle), size * Math.sin(angle));
      shape.closePath();
      const g = new T.ExtrudeGeometry(shape, {
        depth: 0.41,
        bevelEnabled: false,
      });
      g.translate(0, 0, -0.205).rotateY(-Math.PI / 2);
      add(indexed(g), j === 5 ? gold : j % 2 ? 0x736060 : 0x877060, x, y, z);
    }
  }
  function indexed(g: T.BufferGeometry) {
    if (!g.index)
      g.setIndex(
        Array.from({ length: g.attributes.position.count }, (_, i) => i),
      );
    return g;
  }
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
      b(i % 2 ? stone : 0x63565c, s * 13, h / 2, -z, 8, h, 9.8);
      for (const [w, y] of [
        [9.2, h - 0.4],
        [9.6, h - 0.1],
        [9.1, h + 0.25],
      ])
        b(y > h ? trim : dark, s * 13, y, -z, w, 0.27, 10.1);
      for (const f of [-4.25, -1.48, 1.48, 4.25]) {
        p(0x75625a, s * 8.1, 1.68, -z + f, 0.2, 0.28, 3.36);
        for (const y of [0.24, 0.55, 2.55, 2.83])
          p(trim, s * 8.1, y, -z + f, 0.38, 0.38, 0.14);
      }
      for (const f of [-2.88, 0, 2.88]) arch(s * 8.1, 2.48, -z + f, 1.16, 0.24);
      b(dark, s * 8.4, 4.05, -z, 1.92, 0.34, 9.9);
      b(trim, s * 8.39, 4.24, -z, 2, 0.1, 9.85);
      for (const y of [4.42, 5.14]) b(trim, s * 7.53, y, -z, 0.12, 0.11, 9.84);
      for (let j = -12; j <= 12; j++)
        p(dark, s * 7.53, 4.77, -z + j * 0.39, 0.05, 0.074, 0.76);
      for (const f of [-3, 3]) {
        b(0x583730, s * 8.54, 0.59, -z + f, 0.81, 1.18, 2.13);
        for (let j = -3; j <= 3; j++)
          b(trim, s * 8.1, 0.61, -z + f + 0.29 * j, 0.045, 1, 0.032);
      }
      for (let y = 2; y < h; y += 3) {
        b(trim, s * 12, y + 1, -z, 7, 0.24, 10);
        for (const f of [-3, 0, 3]) {
          b(dark, s * 8.9, y, -z + f, 0.3, 1.8, 1.5);
          b(light, s * 8.72, y, -z + f, 0.15, 1.35, 0.85);
          b(dark, s * 8.6, y, -z + f, 0.08, 1.4, 0.073);
          for (const dy of [-0.66, 0.31, 0.7])
            b(trim, s * 8.59, y + dy, -z + f, 0.12, 0.09, 1.1);
          if (y > 3) arch(s * 8.67, y + 0.52, -z + f, 0.52, 0.16);
        }
      }
      for (const f of [-4.5, 4.5])
        p(dark, s * 8.2, 5.58, -z + f, 0.15, 0.21, 2.78);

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
