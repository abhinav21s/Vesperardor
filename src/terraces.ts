import * as T from "three";
import { kit } from "./study";
import { weather } from "./surface";
import { cityPoint, endStation, straight, turn } from "./geography";

// A continuous ribbon shares the camera's exact junctions and lake bend.
// The split pieces share a single lip where the underground galleries meet.
export function terraces() {
  const { box: b, pillar: p, add, finish } = kit();
  function road(start: number, end: number, half: number, branch = -1) {
    const vertices: number[] = [],
      indices: number[] = [];
    for (let i = 0; i <= Math.ceil(end - start); i++) {
      const s = Math.min(start + i, end);
      for (const sign of [-1, 1])
        vertices.push(...cityPoint(s, sign * half, branch).toArray());
      const a = i * 2;
      if (i) indices.push(a - 2, a - 1, a, a, a - 1, a + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    g.setAttribute(
      "uv",
      new T.Float32BufferAttribute(
        new Float32Array((vertices.length / 3) * 2),
        2,
      ),
    );
    g.setIndex(indices);
    g.computeVertexNormals();
    g.name = "floor";
    add(g, 0x978378, 0, 0, 0);
  }
  road(96, 407, 13);
  road(407, 457, 3.85);
  road(407, 457, 3.85, 1);
  road(457, endStation + 3, 3.7);
  // The public spine sits on substantial shelves over the lower city.
  for (let s = 112; s <= 368; s += 32) {
    const { y } = cityPoint(s, 0, 1);
    b(0x514652, 0, y - 12.3, -s, 25.8, 20, 32);
    for (const sign of [-1, 1]) {
      b(0x655359, sign * 15, y - 7, -s, 5, 10, 32);
      for (let j = -2; j <= 2; j++)
        p(0x776260, sign * 12, y - 8, j * 6 - s, 1.1, 1.6, 12);
    }
  }
  b(0x312837, 24, -12, -306, 152, 1, 215);
  // The north gallery is carved into the rock above the lake.
  for (let s = turn; s < endStation - 6; s += 3) {
    for (const sign of [-1, 1]) {
      const { x, y, z } = cityPoint(s, sign * 3.36, 1);
      p(0x574f55, x, y - 0.95, z, 0.23, 0.42, 3.8);
      p(0xa06a42, x, y + 1, z, 0.36, 0.27, 0.24);
      if ((s - turn) % 12 === 0) p(0xffb757, x, y + 1.36, z, 0.09, 0.21, 0.46);
    }
  }
  b(0x867974, 40, 12.84, -357, 20, 0.31, 13);
  b(0x624f58, 40, 6, -357, 19, 13, 12);
  b(0x806d67, 25, 12.83, -361, 32, 0.32, 5);
  for (const z of [-350.6, -358.6, -363.4]) {
    const start = z === -350.6 ? 31 : 12,
      end = z === -350.6 ? 49 : 30;
    for (let x = start; x <= end; x++)
      p(0x755c52, x, 13.52, z, 0.1, 0.17, 1.06);
    b(0xa06a42, (start + end) / 2, 14.06, z, end - start + 0.5, 0.14, 0.3);
  }
  for (let s = straight + 12; s < endStation - 14; s += 12) {
    const { y, z } = cityPoint(s, 0, 1);
    for (const x of [35, 45]) {
      b(0x6e6d76, x, y + 3, z, 2, 9, 13);
      b(0xa06a42, x, y + 4.5, z, 2.5, 0.25, 12);
    }
    b(0x706577, 40, y + 7, z, 12, 2, 13);
    for (const x of [36.4, 43.6]) {
      p(0x88746b, x, y + 2.6, z, 0.4, 0.48, 6.55);
      for (const u of [0.4, 0.73, 4.8, 5.1])
        p(0xa06a42, x, y + u, z, 0.62, 0.62, 0.19);
      b(0x254553, x < 40 ? 36 : 44, y + 2.55, z + 5, 0.28, 3.9, 4.5);
      for (let i = -3; i <= 3; i++)
        b(
          0xe2a454,
          x < 40 ? 36.19 : 43.81,
          y + 2.55 + Math.cos(i),
          z + 5 + i * 0.45,
          0.13,
          0.87,
          0.08,
          0.13,
        );
    }
    add(new T.TorusGeometry(4, 0.36, 8, 32, Math.PI), 0x80625b, 40, y + 2.5, z);
  }
  return weather(finish());
}
