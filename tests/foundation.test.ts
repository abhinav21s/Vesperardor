import assert from "node:assert/strict";
import test from "node:test";
import { Vector3, Raycaster, DoubleSide, Mesh } from "three";
import { geometry } from "./geometry";
import { acoustics } from "../src/wind";
import { Travel, halfWidth } from "../src/route";
import { manifests, Residency } from "../src/residency";
import { buildZone } from "../src/districts";

test("matching socket transforms and all regional dependencies", () => {
  for (const [index, m] of manifests.entries()) {
    if (index) assert.deepEqual(m.entry, manifests[index - 1].exit);
    const { residents } = buildZone(m.id);
    for (const [kind] of residents)
      if (kind === "gardener" || kind === "elder")
        assert.ok(m.required.includes(kind), m.id);
  }
  assert.deepEqual(manifests.at(-1)!.exit[0].point.toArray(), [40, 13, -355]);
});

test("the two acoustic transitions are continuous and reversible", () => {
  assert.equal(acoustics(0).reflection, 0);
  assert.ok(acoustics(43).reflection > 0.2);
  assert.equal(acoustics(70).reflection, 0);
  for (let d = 18; d <= 72; d += 0.1)
    assert.ok(Math.abs(acoustics(d).cutoff - acoustics(d - 0.1).cutoff) < 1.3);
});
for (const name of ["descent", "descent-compact"])
  test(name + " camera sweep clears stair, alcove and brackets", async () => {
    const group = await geometry(name);
    group.updateMatrixWorld();
    group.traverse((o) => {
      if (o instanceof Mesh) o.material.side = DoubleSide;
    });
    const travel = new Travel(),
      eye = new Vector3();
    const ray = new Raycaster();
    let clearance = Infinity;
    for (let d = 30; d <= 67; d += 0.25) {
      travel.distance = travel.goal = d;
      travel.tick(0, eye);
      if (d > 30 && d < 64)
        for (const lane of [-1, 0, 1]) {
          const p = eye.clone();
          p.x += lane * halfWidth(d);
          ray.set(p, new Vector3(0, -1, 0));
          const floor = ray.intersectObject(group)[0];
          assert.ok(
            floor && floor.distance > 1.47 && floor.distance < 2.4,
            "floor " + [d, lane, floor?.distance],
          );
          ray.set(p, new Vector3(0, 1, 0));
          const ceiling = ray.intersectObject(group)[0];
          assert.ok(
            ceiling && ceiling.distance > 1.8,
            "headroom " + [d, lane, ceiling?.distance],
          );
        }
      for (const offset of [-0.75, 0, 1.5]) {
        ray.set(
          eye.clone().add(new Vector3(0, offset, 0)),
          new Vector3(1, 0, 0),
        );
        for (const side of [-1, 1]) {
          ray.ray.direction.x = side;
          const hit = ray.intersectObject(group)[0];
          if (hit) clearance = Math.min(clearance, hit.distance - halfWidth(d));
          assert.ok(
            !hit || hit.distance > halfWidth(d) + 0.18,
            "clearance at " + [d, side, offset, hit?.distance],
          );
        }
      }
    }
    console.log(name, clearance);
  });

test("sub-millimetre offsets at the landing keep a finite camera heading", () => {
  const travel = new Travel();
  for (const d of [64 - 1e-7, 64, 64 + 1e-7]) {
    travel.distance = travel.goal = d;
    const eye = travel.tick(0, new Vector3());
    assert.ok(Number.isFinite(travel.bearing));
    assert.ok(eye.distanceTo(new Vector3(0, 5.7, -38)) < 1e-5);
  }
});
test("preload deduplicates, evicts and guards both directions", async () => {
  const releases: string[] = [],
    requests: string[] = [];
  const stream = new Residency(
    async (id) => {
      requests.push(id);
      return id;
    },
    (id) => releases.push(id),
  );
  stream.update(112);
  assert.equal(stream.constrain(0, 550), 64);
  await Promise.resolve();
  assert.deepEqual(requests, ["gardener"]);
  assert.equal(stream.constrain(112, 550), 416);
  stream.update(416);
  await Promise.resolve();
  assert.equal(stream.constrain(416, 710), 710);
  stream.update(710);
  assert.deepEqual(releases, ["gardener", "elder"]);
  assert.equal(stream.constrain(710, 112), 512);
  stream.update(512);
  await Promise.resolve();
  assert.equal(stream.constrain(512, 112), 416);
  stream.clear();
  assert.equal(stream.count, 0);
});

test("late completion after cancellation cannot replace the new lease", async () => {
  const disposed: number[] = [];
  let finish: (id: number) => void = () => {};
  let first = true;
  const stream = new Residency<number>(
    async () => {
      if (!first) return 2;
      first = false;
      return new Promise<number>((resolve) => {
        finish = resolve;
      });
    },
    (id) => disposed.push(id),
  );
  stream.update(112);
  stream.clear();
  stream.update(112);
  finish(1);
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(stream.get("gardener"), 2);
  assert.deepEqual(disposed, [1]);
  stream.clear();
  assert.deepEqual(disposed, [1, 2]);
});
