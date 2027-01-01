import * as T from "three";
import { kit } from "./study";
import { weather } from "./surface";
import type { Zone } from "./geography";
import type { Hearth } from "./fire";

const bronze = 0xa06a42,
  gold = 0xe2a454,
  slate = 0x51495b,
  sand = 0xae9482,
  wood = 0x693f32,
  light = 0xffb757,
  jade = 0x297c76,
  ruby = 0x983343,
  ink = 0x25202d;
const sides = [-1, 1];
const { sin, cos, PI } = Math;
export type Resident = [
  kind: "weaver" | "gardener" | "varkhen" | "aetherwing" | "elder",
  x: number,
  z: number,
  yaw: number,
  size: number,
  y?: number,
];
export function buildZone(id: Zone) {
  const { box: b, pillar: p, add, finish } = kit();
  const residents: Resident[] = [],
    fires: Hearth[] = [];
  function oval(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    add(new T.SphereGeometry(1, 12, 8).scale(w, h, d), c, x, y, z);
  }
  function vessel(x: number, y: number, z: number, r: number, c = 0xb56842) {
    const pts = [
      [0.01, 0],
      [0.55, 0],
      [0.98, 0.65],
      [1, 0.98],
      [0.81, 1.32],
      [0.43, 1.52],
      [0.45, 1.68],
      [0.57, 1.77],
      [0.55, 1.85],
      [0.35, 1.85],
      [0.32, 1.51],
    ].map(([a, h]) => new T.Vector2(a * r, h * r));
    add(new T.LatheGeometry(pts, 16), c, x, y, z);
    p(bronze, x, y + r * 1.29, z, 0.86 * r, 0.91 * r, 0.09 * r);
  }
  function column(x: number, z: number, h: number, r = 0.5, c = sand) {
    p(c, x, h / 2, z, 0.8 * r, r, h);
    for (const [y, w, a] of [
      [0.25, 1.55, 0.5],
      [0.58, 1.34, 0.19],
      [0.8, 1.11, 0.15],
      [h - 0.78, 1, 0.21],
      [h - 0.45, 1.27, 0.47],
      [h - 0.14, 1.62, 0.27],
    ])
      p(a < 0.3 ? bronze : c, x, y, z, r * w, r * w, a);
  }
  function arch(x: number, z: number, r: number, h: number) {
    for (const s of sides) column(x + s * r, z, h, r * 0.12);
    for (let i = 0; i < 21; i++) {
      const a = ((i + 0.5) * PI) / 21;
      b(
        i === 10 ? gold : i % 2 ? 0x836d68 : sand,
        x + r * cos(a),
        h + r * sin(a),
        z,
        r * 0.148,
        r * (i === 10 ? 0.38 : 0.24),
        r * 0.3,
        a - PI / 2,
      );
    }
    add(new T.TorusGeometry(r * 0.87, 0.06, 6, 30, PI), bronze, x, h, z);
  }
  function brazier(x: number, z: number) {
    p(slate, x, 0.66, z, 0.18, 0.48, 1.32);
    p(bronze, x, 1.41, z, 0.59, 0.26, 0.4);
    p(gold, x, 1.63, z, 0.62, 0.62, 0.08);
    fires.push([x, 1.58, z, 1.02]);
  }
  function table(x: number, z: number, w: number, d: number) {
    b(wood, x, 0.88, z, w, 0.16, d);
    for (const a of sides)
      for (const v of sides)
        p(
          wood,
          x + a * (w / 2 - 0.14),
          0.43,
          z + v * (d / 2 - 0.14),
          0.07,
          0.105,
          0.86,
        );
  }
  function tree(x: number, y: number, z: number, k: number, c: number) {
    const limb = (pts: number[][], r: number) =>
      add(
        new T.TubeGeometry(
          new T.CatmullRomCurve3(
            pts.map(([a, h, v]) => new T.Vector3(a * k, h * k, v * k)),
          ),
          12,
          r * k,
          8,
        ),
        0x64504a,
        x,
        y,
        z,
      );
    limb(
      [
        [0, -0.3, 0],
        [0.35, 1, 0],
        [-0.26, 2.4, 0.25],
        [0.12, 3.85, 0],
      ],
      0.31,
    );
    for (let j = 0; j < 11; j++) {
      const a = j * 2.4,
        u = cos(a),
        v = sin(a),
        h = 2.98 + j * 0.21,
        w = 2.45 - j * 0.1;
      limb(
        [
          [0.28, 1.05, 0],
          [0, 2, 0.15],
          [u * w * 0.7, h - 0.73, v * w * 0.6],
          [u * w, h, v * w],
        ],
        0.133,
      );
      limb(
        [
          [0.28, 1.17, 0],
          [0.75 * u, 0.21, 0.75 * v],
          [2 * u, -0.12, 2 * v],
        ],
        0.16,
      );
      for (let i = 0; i < 4; i++)
        oval(
          i === 2 ? 0x609082 : c,
          x + k * (u * w + 0.61 * cos(i * 2)),
          y + k * (h + 0.19 * sin(i * 5)),
          z + k * (v * w + 0.66 * sin(i * 2)),
          0.96 * k,
          0.5 * k,
          0.91 * k,
        );
    }
  }
  function books(x: number, z: number) {
    b(wood, x, 1.95, z, 4.5, 4, 0.38);
    for (let j = 0; j < 6; j++) {
      b(bronze, x, 0.25 + j * 0.6, z + 0.29, 4.55, 0.09, 0.56);
      for (let i = 0; i < 25; i++)
        b(
          [jade, ruby, 0xc08c4a, 0x604751, 0x364e6a][(i * i + j + i) % 5],
          x + (i - 12) * 0.17,
          0.52 + 0.6 * j,
          z + 0.38,
          0.145,
          0.4 + 0.11 * sin(i * j),
          0.31,
        );
    }
  }
  function dome(x: number, z: number, h: number, r: number) {
    p(slate, x, h / 2, z, r * 0.94, r, h);
    p(0x584f5d, x, -14, z, r * 1.13, r * 1.6, 28);
    for (let y = 3; y < h; y += 4) {
      p(bronze, x, y, z, r * 1.07, r * 1.07, 0.25);
      for (let i = 0; i < 16; i++) {
        const a = (i * PI) / 8;
        p(
          (i + y) % 3 ? light : ink,
          x + r * 0.96 * cos(a),
          y - 1.3,
          z + r * 0.96 * sin(a),
          0.24,
          0.27,
          1.65,
        );
      }
    }
    add(
      new T.SphereGeometry(r * 1.09, 32, 16, 0, PI * 2, 0, PI / 2),
      jade,
      x,
      h,
      z,
    );
    p(gold, x, h + r, z, 0.05, 0.39, 2.6);
  }
  // Outer retaining walls carry the upper neighborhoods and cross galleries.
  function quarter(x: number, z: number, h: number, w: number, c: number) {
    b(c, x, h / 2 - 14, z, w, h + 28, 9);
    for (let y = 2; y < h - 0.5; y += 3.6) {
      b(wood, x, y + 1.4, z, w + 0.65, 0.22, 9.56);
      for (const a of sides) {
        for (let i = -2; i <= 2; i++) {
          const u = x + i * w * 0.177,
            lit = (i * 3 + Math.floor(y) + x) % 5;
          b(ink, u, y, z + a * 4.55, 1.15, 1.95, 0.18);
          if (lit) b(light, u, y, z + a * 4.58, 0.69, 1.45, 0.2);
          b(wood, u, y, z + a * 4.71, 0.08, 1.66, 0.1);
        }
        for (let i = -2; i <= 2; i++) {
          b(ink, x + (a * w) / 2, y, z + i * 1.61, 0.21, 2.2, 1.2);
          b(
            i % 2 ? light : jade,
            x + a * (w / 2 + 0.08),
            y,
            z + i * 1.61,
            0.17,
            1.67,
            0.67,
          );
        }
      }
    }
    for (let i = 0; i < 3; i++)
      b(
        i === 1 ? bronze : slate,
        x,
        h + 0.27 * i,
        z,
        w + 1 - i * 0.32,
        0.29,
        10 - i * 0.3,
      );
    if (h > 16) {
      p(c, x, h + 1, z, w * 0.38, w * 0.39, 2);
      add(
        new T.SphereGeometry(w * 0.4, 20, 10, 0, 2 * PI, 0, PI / 2).scale(
          1,
          0.8,
          1,
        ),
        jade,
        x,
        h + 2,
        z,
      );
      p(gold, x, h + w * 0.34 + 2, z, 0.02, 0.24, 1.8);
    }
  }
  switch (id) {
    case "marketplace":
      for (const [x, z, color] of [
        [-5, 8, ruby],
        [6.5, 5, jade],
        [-6, 1, 0x375799],
        [5, -3, 0xcd7429],
        [-5, -7, jade],
      ]) {
        const f = Math.sign(x);
        for (const u of sides)
          for (const a of sides)
            p(wood, x + u * 1.75, 1.57, z + a * 2, 0.065, 0.1, 3.14);
        for (let i = -4; i <= 4; i++) {
          const roof = new T.BoxGeometry(4.68, 0.085, 0.49, 14, 1, 1);
          const pos = roof.attributes.position;
          for (let k = 0; k < pos.count; k++) {
            const dx = pos.getX(k);
            pos.setY(k, pos.getY(k) + 0.13 * dx * dx + 0.15 * f * dx);
          }
          roof.computeVertexNormals();
          add(roof, i % 2 ? color : 0xe6c387, x, 2.82, z + i * 0.49);
          b(
            i % 2 ? color : 0xe6c387,
            x - f * 2.3,
            3.01,
            z + i * 0.49,
            0.09,
            0.39,
            0.5,
          );
        }
        table(x - f * 0.93, z, 1.32, 3.94);
        for (let j = -1; j <= 1; j++) {
          p(wood, x - f * 0.93, 1.07, z + j * 1.21, 0.54, 0.38, 0.22);
          for (let k = 0; k < 13; k++)
            oval(
              [0xfdb549, 0xaf3741, 0x89a549][j + 1],
              x - f * 0.93 + cos(k * 2.4) * 0.12 * Math.sqrt(k),
              1.41 - 0.02 * k,
              z + j * 1.21 + sin(k * 2.4) * 0.12 * Math.sqrt(k),
              0.125,
              0.13,
              0.13,
            );
          vessel(x + f * 1.36, 0, z + j * 1.2, 0.4 + j * 0.075);
        }
        residents.push([
          z > 1 ? "gardener" : "weaver",
          x + f * 0.32,
          z,
          -f * 1.4,
          0.98,
        ]);
      }
      for (const s of sides) {
        dome(s * 11, -6, 12 + s * 4, 3.1);
        b(slate, s * 12, 3, 4, 2, 6, 12);
      }
      for (const z of [10, 3, -4]) {
        const line = new T.CatmullRomCurve3([
          new T.Vector3(-11, 8, z),
          new T.Vector3(0, 5, z),
          new T.Vector3(11, 8, z),
        ]);
        add(new T.TubeGeometry(line, 20, 0.028, 5), wood, 0, 0, 0);
        for (let i = -8; i <= 8; i++) {
          const pt = line.getPoint((i + 10) / 20);
          oval(i % 3 ? light : ruby, pt.x, pt.y - 0.31, z, 0.21, 0.35, 0.21);
        }
      }
      break;
    case "residential":
      quarter(16, -3, 17, 9, 0x846864);
      quarter(-16, 6, 12, 8, 0xb68466);
      quarter(-20, -8, 25, 9, slate);
      arch(0, -11, 6, 5);
      b(sand, 0, 11.6, -11, 34, 0.65, 3);
      b(bronze, 0, 12.6, -10, 34, 0.14, 0.18);
      for (let i = -16; i <= 16; i++) p(wood, i, 12.23, -10, 0.05, 0.09, 0.94);
      for (const s of sides) {
        b(0xb29482, s * 11.5, 3, 0, 1, 6.1, 19);
        for (const z of [-6, 6]) {
          b(sand, s * 7.6, 3.1, z, 8, 6.3, 0.61);
          column(s * 4, z, 5, 0.35);
          b(0xa06a42, s * 7, 4.8, z, 8, 0.3, 1.1);
        }
        b(slate, s * 7.7, 5.28, 0, 8, 0.46, 13);
        for (const z of [-4.05, 4.05]) column(s * 4, z, 5, 0.29);
        b(s === 1 ? ruby : jade, s * 7, 0.019, 0, 5, 0.03, 6);
        for (const z of [-2.78, 2.78]) b(gold, s * 7, 0.04, z, 4.8, 0.02, 0.09);
        table(s * 7, 4, 3, 1.4);
        for (let i = -1; i <= 1; i++)
          vessel(s * 7 + i, 0.96, 4, 0.22 + i * 0.07);
        books(s * 7, -5.44);
        b(wood, s * 9.9, 0.4, 0, 1.43, 0.8, 4.3);
        for (let i = -1; i <= 1; i++)
          oval(0xba6152, s * 9.9, 0.93, i * 1.22, 0.69, 0.24, 0.55);
        residents.push([
          s > 0 ? "gardener" : "weaver",
          s * 6,
          -3.96,
          -s * 0.7,
          1,
        ]);
        tree(s * 7, 0, 9, 1.14, 0x698642);
      }
      break;
    case "recreation":
      quarter(18, 6, 10, 9, 0xb98665);
      quarter(-19, -4, 16, 11, slate);
      dome(16, -7, 22, 4.6);
      for (let j = 0; j < 5; j++)
        p(slate, -9, 0.23 + j * 0.44, 0, 5 - j * 0.52, 5 - j * 0.52, 0.47);
      p(bronze, 6, 0.43, 1, 3.4, 3, 0.86);
      p(0x40989d, 6, 0.89, 1, 3.2, 3.2, 0.06);
      for (let j = 0; j < 3; j++) {
        p(sand, 6, 1.4 + j, 1, 0.24, 0.52, 1);
        p(bronze, 6, 1.84 + j, 1, 1.64 - 0.47 * j, 0.28, 0.43);
      }
      for (const z of [-6, 7]) {
        table(-4, z, 1.66, 1.66);
        for (let i = 0; i < 8; i++)
          for (let j = 0; j < 8; j++)
            b(
              (i + j) % 2 ? sand : ink,
              -4 + (i - 3.5) * 0.17,
              0.98,
              z + (j - 3.5) * 0.17,
              0.17,
              0.04,
              0.17,
            );
        for (let j = -2; j <= 2; j++)
          p(
            j % 2 ? ruby : jade,
            -4 + j * 0.17,
            1.09,
            z + (j % 2 ? 0.5 : -0.5),
            0.047,
            0.076,
            0.18,
          );
      }
      for (let i = -1; i <= 1; i++) {
        residents.push([
          i ? "gardener" : "weaver",
          -8,
          i * 1.35,
          1.57,
          1,
          2.35,
        ]);
        p(wood, -6.9, 2.74, i * 1.35, 0.41, 0.33, 0.8);
      }
      residents.push(
        ["weaver", -4, -4.66, PI, 1],
        ["gardener", -4, -7.3, 0, 1],
      );
      tree(10, 0, -6, 1.55, 0x638b59);
      break;
    case "artisans":
      quarter(-15, -4, 19, 8, slate);
      quarter(16, 5, 14, 10, 0x6e5044);
      for (const s of sides) {
        b(sand, s * 10, 3.2, 0, 1, 6.4, 20);
        for (const z of [-9, 0, 9]) column(s * 3.8, z, 5.3, 0.29);
        b(wood, s * 7, 5.51, 0, 7.5, 0.46, 19);
        table(s * 5, 5, 2.6, 4);
      }
      for (let j = 0; j < 7; j++)
        vessel(
          5 + 0.64 * sin(j * 2),
          0.96,
          3.6 + j * 0.46,
          0.19 + 0.08 * (j % 3),
          j % 2 ? jade : 0xb25632,
        );
      for (const x of [-6, -4]) b(wood, x, 2, 4, 0.17, 2.3, 0.19);
      for (const y of [1, 1.8, 3.1]) b(bronze, -5, y, 4, 2.4, 0.14, 0.2);
      for (let i = -20; i <= 20; i++)
        b(i % 3 ? gold : ruby, -5 + i * 0.045, 2, 4, 0.015, 2, 0.016);
      for (let i = 0; i < 19; i++)
        b(i % 5 ? jade : gold, -5, 1.1 + i * 0.057, 4.03, 1.82, 0.056, 0.02);
      for (let i = 0; i < 3; i++) {
        b(slate, 5, 1.1, -5 - i * 0.6, 4, 2.2, 0.62);
        b(light, 5, 1.27, -4.67, 1.62, 1.15, 0.1);
      }
      p(slate, 5, 3.7, -5.5, 0.84, 1.88, 3.2);
      brazier(5, -3.9);
      for (let i = 0; i < 6; i++)
        vessel(-4 - (i % 2) * 1.3, 0, -2 - i, 0.5 - 0.03 * i);
      residents.push(
        ["gardener", -5, 4.67, PI, 1],
        ["weaver", 3.7, -3, -0.58, 1.05],
        ["gardener", 6.9, 5, -1.6, 1],
      );
      break;
    case "gardens":
      for (const side of sides)
        for (const x of [1.59, 2.23])
          b(slate, side * x, 0.067, 0, 0.09, 0.155, 19.1);
      for (const s of sides) {
        for (let j = 0; j < 3; j++) {
          const x = s * (4.2 + j * 3),
            h = 0.4 + j * 0.62;
          b(0x796758, x, h / 2, 0, 2.65, h, 18);
          b(0x403429, x, h + 0.02, 0, 2.3, 0.14, 17.7);
          for (let i = 0; i < 14; i++) {
            const z = 8 - i * 1.21;
            for (let k = -2; k <= 2; k++)
              add(
                new T.SphereGeometry(1, 7, 5).scale(
                  0.13,
                  0.34 + 0.1 * cos(i),
                  0.24,
                ),
                [0x528b49, 0x8b9b4d, 0x23755a][j],
                x + k * 0.29,
                h + 0.3,
                z,
                k * -0.5,
              );
            oval(
              j === 0 ? 0xcd5734 : 0xeab953,
              x,
              h + 0.59,
              z,
              0.16,
              0.2,
              0.16,
            );
          }
        }
        for (const z of [-7, 5]) tree(s * 9, 1.8, z, 1.45 + 0.32 * s, 0x547739);
        residents.push([
          s < 0 ? "gardener" : "weaver",
          s * 2.38,
          s * 4,
          s * 1.4,
          0.97,
        ]);
      }
      break;
    case "transportation":
      quarter(24, -4, 13, 11, 0x947d68);
      dome(-16, 3, 17, 5);
      for (let j = -1; j <= 1; j++) {
        b(wood, 7, 1.01, j * 6, 3, 0.42, 4.3);
        for (const s of sides) {
          b(0x823c31, 7 + s * 1.34, 1.6, j * 6, 0.26, 1.19, 4.3);
          for (const a of sides) {
            const z = j * 6 + a * 1.31,
              x = 7 + s * 1.66;
            add(
              new T.TorusGeometry(0.75, 0.091, 8, 24).rotateY(PI / 2),
              bronze,
              x,
              0.76,
              z,
            );
            for (let i = 0; i < 6; i++)
              add(
                new T.BoxGeometry(0.07, 0.064, 1.49).rotateX((i * PI) / 6),
                wood,
                x,
                0.76,
                z,
              );
          }
        }
      }
      for (let i = -1; i <= 1; i++) {
        b(wood, -7, 1, 3 + i * 6, 7, 0.27, 0.22);
        for (const x of [-4, -9]) column(x, 3 + i * 6, 4, 0.27);
      }
      b(0x72473a, -6.8, 4.2, 0, 7, 0.42, 19, 0.08);
      residents.push(
        ["varkhen", -6, 6, 0.8, 1.2],
        ["varkhen", -5, 0, 0.53, 1],
        ["weaver", -3.2, 1, -1.6, 1],
        ["gardener", 4, -4, 1.3, 1],
      );
      break;
    case "dragon-sanctuary":
      quarter(34, 3, 9, 8, slate);
      quarter(48, 8, 16, 12, 0x855654);
      dome(24, -7, 14, 4);
      for (const [x, z, h] of [
        [-7, 6, 1],
        [8, 0, 2.4],
        [-9, -5, 4],
      ]) {
        p(slate, x, h / 2, z, 3.13, 4.3, h);
        for (let i = 0; i < 7; i++)
          add(
            new T.TorusGeometry(2.01 + 0.15 * sin(i), 0.13, 6, 21).rotateX(
              1.56 + 0.11 * sin(i * 2),
            ),
            wood,
            x,
            h + 0.062 * i,
            z,
          );
        for (let i = -1; i <= 1; i++)
          oval(
            0xb6aa80,
            x + i * 0.67,
            h + 0.54,
            z + 0.21 * sin(i * 3),
            0.35,
            0.56,
            0.37,
          );
      }
      residents.push(
        ["aetherwing", -6, 0, 1.5, 1.3, 9],
        ["varkhen", 5, 5, -0.6, 1.23],
        ["weaver", 3, 7, 2.3, 0.95],
      );
      break;
    case "ancient-temple":
      quarter(17, 3, 21, 10, 0x736054);
      quarter(57, 7, 14, 9, 0x856c67);
      dome(27, 7, 18, 3.6);
      for (let i = 0; i < 20; i++) {
        const a = (i * PI) / 10;
        if (i % 10 === 0) continue;
        column(10 * sin(a), 10 * cos(a), 12, 0.66);
        if (i % 3 === 1) brazier(8 * sin(a), 8 * cos(a));
      }
      for (const r of [4, 5.4, 7.3, 10])
        add(
          new T.TorusGeometry(r, 0.056, 6, 72).rotateX(PI / 2),
          gold,
          0,
          0,
          0,
        );
      for (const y of [11.8, 12.4, 13])
        add(
          new T.TorusGeometry(10, 0.44, 8, 48).rotateX(PI / 2),
          bronze,
          0,
          y,
          0,
        );
      for (const s of sides) {
        arch(0, s * 9, 3.25, 6);
        p(sand, s * 5, 1.05, 0, 1.7, 2, 2.1);
        vessel(s * 5, 2.1, 0, 1.09, jade);
      }
      residents.push(
        ["gardener", -3, 3, -0.8, 0.98],
        ["weaver", 3, -4, 0.64, 1],
      );
      break;
    case "royal-palace":
      b(sand, 0, 9, -10, 8, 9, 1);
      for (let i = -3; i <= 3; i++) {
        b(wood, i, 7, -9.42, 0.88, 3.65, 0.21);
        b(gold, i, 7, -9.28, 0.21, 2.97, 0.13);
      }
      for (const s of sides) {
        for (let j = 0; j < 6; j++)
          b(bronze, s * 6, 1 + j * 1.7, -9.42, 7, 0.12, 0.14);
        for (let i = 0; i < 14; i++)
          p(sand, s * (3 + i * 0.47), 5.74, -9.24, 0.05, 0.11, 0.9);
      }
      for (const s of sides) {
        dome(s * 12, 7, 19 + 3 * s, 4);
        for (const z of [8, 1, -5.5]) column(s * 9, z, 13, 0.87);
        b(0x91808c, s * 11, 6.7, -3, 1, 13.4, 16);
        b(sand, s * 6, 6.7, -10, 7, 13.4, 1);
        if (s > 0) for (const z of [7, 0]) arch(0, z, 4.8, 7.65);
      }
      b(slate, 0, 14, 0, 25, 2, 22);
      b(ruby, 0, 0.012, 0, 3.4, 0.022, 20);
      for (const x of [-1.5, 1.5]) b(gold, x, 0.03, 0, 0.08, 0.02, 20);
      books(-6.7, -9.2);
      table(6.3, -7.6, 4.5, 2);
      for (let i = -2; i <= 2; i++)
        vessel(6.3 + i * 0.8, 0.96, -7.6, 0.18, jade);
      for (let i = 0; i < 4; i++)
        b(0x947661, -5, 0.17 + i * 0.34, 2, 5.2 - i * 0.61, 0.36, 4 - i * 0.46);
      b(gold, -5, 2.68, 1.5, 1.89, 3.7, 0.26);
      b(ruby, -5, 2.78, 1.68, 1.54, 2.91, 0.22);
      b(ruby, -5, 1.93, 2.24, 1.86, 0.22, 1.33);
      for (const s of sides) column(-5 + s, 2.6, 2.51, 0.17);
      for (let i = -5; i <= 5; i++)
        b(
          gold,
          -5 + i * 0.22,
          4.49,
          1.47,
          0.15,
          1.81 - 0.24 * Math.abs(i),
          0.22,
          -i * 0.13,
        );
      residents.push(
        ["weaver", -3.4, 5, 0.3, 1.08],
        ["gardener", 3.6, 5, -0.52, 1],
        ["weaver", 7, -8.7, 0.4, 1],
      );
      break;
    case "secret-chamber":
      for (const s of sides) {
        b(slate, s * 8, 4, 0, 2, 15, 32);
        b(slate, s * 5, 5, 14, 5.4, 15, 1);
        for (const z of [-6, 1, 8]) {
          column(s * 5.8, z, 6, 0.47);
          brazier(s * 4.56, z);
        }
      }
      b(slate, 0, 7.4, 0, 16, 2, 32);
      arch(0, 13, 2.8, 3.8);
      p(ink, -4, 1, -2, 1.82, 1.36, 2);
      for (let i = 0; i < 4; i++)
        add(
          new T.TorusGeometry(1.16 + i * 0.18, 0.04, 6, 38).rotateY(i * 0.68),
          gold,
          -4,
          3.37,
          -2,
        );
      oval(light, -4, 3.37, -2, 0.46, 0.46, 0.46);
      residents.push(["varkhen", 4, -3, -0.6, 0.65]);
      break;
    case "forbidden-passages":
      b(slate, 0, 3, 0, 5, 18, 24);
      b(ink, 0, 8, 0, 26, 3, 34);
      for (const s of sides) {
        b(slate, s * 11, 2, 0, 3, 18, 35);
        for (let j = -2; j <= 2; j++) {
          if (s > 0) {
            column(8.8, j * 4, 5 + 0.37 * j, 0.45);
            vessel(8.7, 0, j * 4 + 1.6, 0.54, 0x695450);
          } else
            for (let k = 0; k < 6; k++)
              p(
                0x488383,
                -9.4 + 0.11 * k,
                0.8,
                j * 4 + sin(k),
                0.02,
                0.24,
                2.2 + cos(k),
                -0.067 * k,
              );
        }
        arch(6 * s, 7, 2.78, 3.54);
        brazier(s * 3.62, -6);
      }
      residents.push(
        ["varkhen", -8.16, 2, 0.08, 0.8],
        ["varkhen", -3.58, -3, -0.2, 0.72],
        ["varkhen", 8.28, -3, -0.06, 0.47],
      );
      break;
    case "forgotten-realm":
      p(slate, 17, -2, -15, 9, 13, 3.2);
      p(slate, 13, -1.62, -7, 7.65, 9, 3);
      b(slate, -5, -1.04, -2, 4, 2, 24);
      for (let i = 0; i < 14; i++) {
        const a = i * 2.4,
          r = 5 + (i % 3);
        p(
          i % 2 ? 0x8f93da : 0x66cec9,
          17 + cos(a) * r,
          2,
          -15 + sin(a) * r,
          0.05,
          0.87,
          7.4 + 1.6 * cos(a),
          0.23 * cos(a),
        );
      }
      tree(17, -1, -15, 5.35, 0x58c7b7);
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4,
          r = 6 + i * 0.36;
        oval(
          0xa7e7ce,
          17 + r * cos(a),
          13 + 7 * sin(a * 4),
          -15 + r * sin(a),
          0.42,
          0.64,
          0.42,
        );
      }
      for (const z of [-13, -5, 1, 6]) column(-6, z, 4 + 0.23 * z, 0.67);
      residents.push(
        ["aetherwing", -4, -8, 0.6, 1.7, 11],
        ["elder", 13, -7, -1.14, 3.14, -1.64],
      );
      break;
    case "return-passage":
      b(slate, -6, -1.04, 2, 7, 2, 20);
      for (let i = 0; i < 5; i++) {
        column(-5 - i * 1.1, -5 + i * 3, 4 + i, 0.61);
        vessel(-4, 0, i * 3 - 4, 0.5, jade);
      }
      arch(0, -5, 3.4, 4);
      residents.push(["aetherwing", 15, -15, -0.8, 1.5, 8]);
      break;
  }
  // Bake direct firelight into the static vertex colors once at construction.
  // This bounds the live light count even in the larger ceremonial chambers.
  const object = weather(finish());
  if (fires.length)
    for (const mesh of object.children) {
      if (!(mesh instanceof T.Mesh) || mesh.material.isMeshBasicMaterial)
        continue;
      const { position, normal, color } = mesh.geometry.attributes;
      const dir = new T.Vector3(),
        n = new T.Vector3(),
        pt = new T.Vector3();
      for (let i = 0; i < position.count; i++) {
        pt.fromBufferAttribute(position, i);
        n.fromBufferAttribute(normal, i);
        let illuminance = 0;
        for (const [x, y, z] of fires) {
          dir.set(x, y + 0.5, z).sub(pt);
          const d2 = dir.lengthSq();
          if (d2 < 49)
            illuminance += (Math.max(0, dir.normalize().dot(n)) * 5) / (1 + d2);
        }
        color.setXYZ(
          i,
          color.getX(i) * (1 + illuminance),
          color.getY(i) * (1 + 0.41 * illuminance),
          color.getZ(i) * (1 + 0.095 * illuminance),
        );
      }
    }
  return { object, residents, fires };
}
