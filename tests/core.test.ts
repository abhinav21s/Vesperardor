import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import {
  Travel,
  gesture,
  graph,
  validate,
  opening,
  bend,
  halfWidth,
} from "../src/route";
import { Cache, validateDistricts, districts, load } from "../src/stream";
import { readFileSync } from "node:fs";
test("graph and manifest rejection", () => {
  assert.throws(() => validate(graph.slice(1)));
  assert.throws(() => validate([...graph, graph[0]]));
  assert.throws(() => validateDistricts([districts[0], districts[0]]));
});
test("required files", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    (path: string) => new Response(readFileSync("public" + path, "utf8")),
  );
  for (const d of districts) await load(d, new AbortController().signal);
});
test("wheel units and dominant axis", () => {
  assert.equal(gesture(0, 1, false, 1).meters, 0.16);
  assert.equal(gesture(0, -1, true, 2).meters, -4);
  assert.equal(gesture(0, 1, true).horizontal, true);
  assert.equal(gesture(9, 3).horizontal, true);
});
test("branch return, clamps and reverse", () => {
  const t = new Travel(),
    v = new Vector3();
  function settle() {
    for (let i = 0; i < 120; i++) t.tick(1 / 60, v);
  }
  t.move({ horizontal: false, meters: 100 });
  settle();
  assert.equal(t.distance, 20);
  t.ready = true;
  t.move({ horizontal: false, meters: 44 });
  settle();
  t.move({ horizontal: true, meters: 12 });
  settle();
  assert.equal(v.x, 5);
  t.move({ horizontal: true, meters: -14 });
  settle();
  assert.equal(v.x, -5);
  t.move({ horizontal: false, meters: -100 });
  settle();
  assert.equal(v.z, 22);
});
test("eye line and moving lane clearance", () => {
  for (const e of graph)
    for (let i = 0; i <= 200; i++) {
      const { x, y, z } = e.curve.getPointAt(i / 200);
      assert.ok(Math.abs(y - 1.7 - ground(z)) < 0.01);
      if (Math.abs(z + 8) < 1)
        assert.ok(opening(22 - z) * 4 > Math.abs(x) + 0.5);
      if (z < -58) assert.ok(Math.abs(x) < 2);
      if (z === -38) assert.ok(Math.abs(x) < 7);
    }
});
test("shared load survives one release, evicts on last release", async () => {
  const cache = new Cache<number>();
  let count = 0;
  const get = () =>
    cache.acquire("a", async (s) => {
      s.onabort = () => count++;
      return 1;
    });
  const a = get(),
    b = get();
  assert.equal(a.promise, b.promise);
  a.release();
  a.release();
  assert.equal(count, 0);
  assert.equal(await b.promise, 1);
  b.release();
  assert.equal(count, 1);
  const c = get();
  assert.notEqual(c.promise, b.promise);
  c.release();
});
test("lateral and vertical limits hold through the full route in both directions", () => {
  for (const sign of [-1, 1]) {
    const t = new Travel(),
      point = new Vector3();
    t.ready = true;
    t.move(gesture(400 * sign, 0));
    t.lift(100 * sign);
    for (let i = 0; i < 120; i++) t.tick(1 / 60, point);
    assert.equal(point.x, 2.6 * sign);
    assert.equal(t.height, sign > 0 ? 1.5 : -0.75);
    for (const end of [100, 0]) {
      t.move({ horizontal: false, meters: end ? 100 : -100 });
      for (let i = 0; i < 1600; i++) {
        t.tick(1 / 1000, point);
        const z = -point.z;
        const offset = point.x - bend((z - 8) / 30);
        assert.ok(offset * sign > 1.39);
        assert.ok(Math.abs(offset) <= halfWidth(t.distance) + 1e-6);
        assert.ok(
          Math.abs(point.x) <=
            (z < 8 ? 2.6 : z <= 38 ? 6.32 : z >= 58 ? 1.41 : 5),
        );
        assert.ok(point.y - ground(-z) > 0.94);
      }
    }
    assert.equal(point.x, 2.6 * sign);
  }
});

function ground(z: number) {
  if (z >= -8) return 20 - 2.16 * Math.max(0, Math.min(1, (z - 1.55) / 6.6));
  return (
    Math.min(4, Math.max(0, (58 + z) / 5)) +
    Math.min(16, Math.max(0, ((38 + z) * 16) / 30))
  );
}
import { sequence, duration } from "../src/sequence";
test("the camera crosses fully open doors before reaching the underground handoff", () => {
  let last = 0;
  for (let i = 0; i <= duration * 60; i++) {
    const { distance, opening } = sequence(i / 60);
    assert.ok(distance >= last);
    if (distance > 29.5) assert.equal(opening, 1);
    last = distance;
  }
  assert.equal(last, 64);
});
test("all exported models carry indexed geometry and required joints", () => {
  for (const [name, count] of Object.entries({
    watcher: 1,
    keeper: 1,
    weaver: 8,
    gardener: 8,
    varkhen: 12,
    aetherwing: 13,
    elder: 13,
  })) {
    const bytes = readFileSync("public/" + name + ".glb");
    assert.equal(bytes.toString("ascii", 0, 4), "glTF");
    const json = JSON.parse(
      bytes.toString("utf8", 20, 20 + bytes.readUInt32LE(12)),
    );
    assert.ok(json.extensionsRequired.includes("EXT_meshopt_compression"));
    assert.equal(json.skins[0].joints.length, count);
    const mesh = json.meshes[0].primitives[0];
    assert.ok(json.accessors[mesh.indices].count > 15000);
    for (const key of [
      "NORMAL",
      "POSITION",
      "WEIGHTS_0",
      "JOINTS_0",
      "TEXCOORD_0",
    ])
      assert.ok(key in mesh.attributes);
  }
});

import { cityStart, limit } from "../src/route";
import {
  cityPoint,
  level,
  stops,
  zone,
  width,
  endStation,
} from "../src/geography";
import { terraces } from "../src/terraces";
import { Raycaster } from "three";
test("both galleries have unbroken floors at both lateral limits across the lake and return", () => {
  const deck = terraces();
  const ray = new Raycaster();
  for (const [id, c, y] of stops) {
    assert.equal(zone(c), id);
    assert.equal(level(c), y);
  }
  for (const branch of [-1, 1])
    for (const side of [-1, 1]) {
      for (let s = 96.05; s < endStation; s += 0.42) {
        const point = cityPoint(s, width(s) * side, branch);
        point.y += 1;
        ray.set(point, new Vector3(0, -1, 0));
        assert.ok(
          ray
            .intersectObject(deck)
            .some((hit) => Math.abs(hit.distance - 1) < 0.06),
          "Missing floor at " + s,
        );
      }
    }
});
test("the fork locks on entry, reverses down the chosen path and returns to the palace", () => {
  for (const branch of [-1, 1]) {
    const t = new Travel(),
      p = new Vector3();
    t.ready = true;
    function go(s: number) {
      t.move({ horizontal: false, meters: s - 72 + cityStart - t.goal });
      // Include the bounded travel time as well as the ease-out at the destination.
      const frames = Math.ceil(Math.abs(t.goal - t.distance) / 4) + 130;
      for (let i = 0; i < frames; i++) {
        const previous = t.distance;
        t.tick(1 / 60, p);
        assert.ok(Math.abs(t.distance - previous) <= 4);
      }
      assert.equal(t.distance, t.goal);
    }
    go(401);
    t.move(gesture(100 * branch, 0));
    go(432);
    assert.equal(t.branch, branch);
    assert.ok(branch * p.x >= 6);
    t.move(gesture(-100 * branch, 0));
    go(800);
    assert.equal(t.distance, limit);
    assert.ok(Math.abs(p.x - 40) < 0.001);
    assert.equal(t.district, "royal-palace");
    assert.equal(t.bearing, -Math.PI);
    go(432);
    assert.equal(p.x, 6 * branch);
    go(72);
    assert.ok(Math.abs(p.z + 72) < 0.001);
  }
});

import { buildZone } from "../src/districts";
import { Mesh } from "three";
test("static district vertices keep clear of the camera envelope in both galleries", () => {
  for (const [id, c, y] of stops) {
    const { object } = buildZone(id);
    object.traverse((mesh) => {
      if (!(mesh instanceof Mesh)) return;
      const p = mesh.geometry.getAttribute("position");
      for (let i = 0; i < p.count; i++) {
        const s = c - p.getZ(i);
        const h = y + p.getY(i) - level(s);
        if (h < 0.75 || h > 3.42) continue;
        const x = Math.abs(p.getX(i)),
          mid = cityPoint(s, 0, 1).x;
        if (Math.abs(x - mid) < width(s) + 0.18)
          assert.fail(id + " obstruction at " + [x, h, s].join(","));
      }
    });
  }
});
