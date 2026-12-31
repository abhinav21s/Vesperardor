import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { Travel, gesture, graph, validate, opening } from "../src/route";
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
  t.move({ horizontal: false, meters: 17 });
  settle();
  t.move({ horizontal: true, meters: 12 });
  settle();
  assert.equal(v.x, 5);
  t.move({ horizontal: true, meters: -14 });
  settle();
  assert.equal(v.x, -5);
  t.move({ horizontal: false, meters: -100 });
  settle();
  assert.equal(v.z, 0);
});
test("eye line and moving lane clearance", () => {
  for (const e of graph)
    for (let i = 0; i <= 200; i++) {
      const { x, y, z } = e.curve.getPointAt(i / 200);
      assert.ok(
        Math.abs(y - 1.7 - Math.min(4, Math.max(0, (58 + z) / 5))) < 0.01,
      );
      if (Math.abs(z + 30) < 1) assert.ok(opening(-z) * 4 > Math.abs(x) + 0.5);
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
        assert.ok(point.x * sign > 1.39);
        assert.ok(Math.abs(point.x) <= (z <= 32 ? 2.6 : z >= 58 ? 1.41 : 5));
        assert.ok(point.y - Math.min(4, Math.max(0, (58 - z) / 5)) > 0.94);
      }
    }
    assert.equal(point.x, 2.6 * sign);
  }
});
