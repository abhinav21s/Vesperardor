import * as T from "three";
import { kit } from "./study";
import { weather } from "./surface";
const { sin, cos, PI } = Math;
const black = 0x211f29;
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
export function exterior() {
  const { box: b, add, finish } = kit();
  // Continue the lintel down to the sloping vault roof behind the doorway.
  b(black, 0, 32.45, -11.58, 16, 7.1, 7.12);
  b(0x19131e, 0, 0, -66, 52, 57, 4);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++)
      add(
        crag(31 + i * 4, 48 + Math.cos(i * 5) * 15 + i * 5, i + 2),
        0x887478,
        s * (63 + i * 19),
        -29,
        -88 + i * 25,
      );
  }
  return weather(finish());
}
