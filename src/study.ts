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
  const pavement: T.BufferGeometry[] = [],
    masonry: T.BufferGeometry[] = [],
    metal: T.BufferGeometry[] = [],
    rock: T.BufferGeometry[] = [];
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
    const set =
      c === light
        ? lights
        : g.name === "rock_face"
          ? rock
          : g.name === "floor"
            ? pavement
            : g.name === "wall"
              ? masonry
              : [trim, gold, 0xaf6736, 0xedb269].includes(c)
                ? metal
                : solids;
    if (set === masonry || set === pavement) {
      const { position: P, normal: N, uv } = g.attributes;
      const scale = set === masonry ? 0.36 : 0.32;
      for (let i = 0; i < P.count; i++) {
        uv.setXY(
          i,
          (Math.abs(N.getX(i)) > 0.65 ? P.getZ(i) : P.getX(i)) * scale,
          (Math.abs(N.getY(i)) > 0.7 ? P.getZ(i) : P.getY(i)) * scale,
        );
        const a = 1.85 + 0.35 * N.getY(i);
        for (let j = 0; j < 3; j++) colors[i * 3 + j] *= a;
      }
    }
    set.push(g);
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
    const g = new T.BoxGeometry(w, h, d);
    if (w >= 1.1 && d >= 0.82 && h <= 0.41) g.name = "floor";
    else if (h >= 1.4 && Math.max(w, d) > 2.4) g.name = "wall";
    add(g, c, x, y, z, r);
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
    for (const set of [solids, lights, rock, pavement, masonry, metal]) {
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
      const mesh = group.children.at(-1)!;
      mesh.name =
        set === rock
          ? "rock_face"
          : set === masonry
            ? "byzantine_stone_wall"
            : set === pavement
              ? "monastery_stone_floor"
              : set === metal
                ? "metal"
                : "";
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
  b(dark, 0, -0.54, -77, 22, 1, 38);
  for (let row = 0; row < 19; row++) {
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
      b(trim, s * x, 0.006, -77, 0.065, 0.012, 38);
    for (const z of [60, 80, 90]) {
      p(dark, s * 7, 1.65, -z, 0.08, 0.17, 3.3);
      p(trim, s * 7, 3.31, -z, 0.37, 0.13, 0.22);
      p(light, s * 7, 3.78, -z, 0.21, 0.33, 0.72);
      p(trim, s * 7, 4.33, -z, 0, 0.36, 0.39);
    }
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
      if (i === 4) continue;
      if ((s === 1 && i === 1) || (s === -1 && i === 2)) {
        b(0x88796a, s * 19, -0.14, -z, 20, 0.28, 10);
        for (let j = 0; j < 15; j++)
          b(stone, s * (10 + j * 0.54), j * 0.14, -z - 2, 0.56, 0.3, 4);
        for (const x of [10, 17]) {
          p(0x61444b, s * x, 1.4, -z + 2, 0.54, 0.8, 2.8);
          p(trim, s * x, 2.85, -z + 2, 1, 0.6, 0.3);
          p(light, s * x, 3.22, -z + 2, 0.45, 0.58, 0.55);
        }
        continue;
      }
      const h = [8, 13, 18, 10, 14][s > 0 ? i : 4 - i];
      if ((s === 1 && i === 0) || i === 3) {
        p(stone, s * 13, h + 1, -z, 3.6, 4, 2);
        add(
          new T.SphereGeometry(
            3.9,
            32,
            16,
            0,
            Math.PI * 2,
            0,
            Math.PI / 2,
          ).scale(1, 0.78, 1),
          0x397476,
          s * 13,
          h + 2,
          -z,
        );
        p(gold, s * 13, h + 5.3, -z, 0.04, 0.39, 2);
      }
      for (let y = 2; y < h - 0.9; y += 3) {
        for (const dx of [-2, 0, 2]) {
          const x = s * 13 + dx;
          b(dark, x, y, -z + 4.91, 1.55, 2.52, 0.23);
          b((y + dx) % 3 ? light : 0x3b6871, x, y, -z + 5.05, 1.16, 2, 0.08);
          for (let k = -2; k <= 2; k++)
            b(0x593330, x + 0.24 * k, y, -z + 5.12, 0.075, 2, 0.1);
          for (const u of [-1, 0.35, 1])
            b(trim, x, y + u, -z + 5.16, 1.35, 0.09, 0.1);
        }
        if (y === 5) b(stone, s * 13, y - 1.2, -z + 5.37, 7, 0.28, 1.2);
      }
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
  // Gallery crossing from the archive to the dye house.
  b(stone, 0, 8, -93, 20, 1.2, 3.8);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++)
      b(0x836959, s * (7.7 - i * 0.56), 4.7 + i * 0.48, -93, 1.24, 0.58, 3.5);
    for (let i = -9; i <= 9; i++)
      p(trim, i, 9.12, -93 + s * 1.8, 0.075, 0.15, 1.2);
    b(trim, 0, 9.7, -93 + s * 1.8, 19, 0.16, 0.18);
  }
  ramp.name = "floor";
  add(ramp, 0x827672, 0, 0, 0);
  const g = finish();

  return g;
}
