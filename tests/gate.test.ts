import { test } from "node:test";
import assert from "node:assert/strict";
import { geometry } from "./geometry";
import { Box3, Raycaster, Vector3 } from "three";
import { graph, halfWidth } from "../src/route";
import { sequence } from "../src/sequence";
for (const name of ["gate", "gate-compact"])
  test(
    name + " sweep, landing, twelve treads and camera corridor",
    async () => {
      const scene = await geometry(name);
      let lip = Infinity,
        clearance = Infinity;
      for (const s of [-1, 1]) {
        const pivot = scene.getObjectByName(s < 0 ? "HingeWest" : "HingeEast")!;
        assert.ok(
          pivot.position.distanceTo(new Vector3(4.24 * s, 20, -7.045)) < 0.001,
        );
        for (let i = 0; i <= 60; i++) {
          pivot.rotation.y = (s * 1.5 * i) / 60;
          scene.updateMatrixWorld(true);
          const b = new Box3().setFromObject(pivot, true);
          lip = Math.min(lip, -2 - b.max.z);
          if (i === 60)
            clearance = Math.min(
              clearance,
              (s < 0 ? -b.max.x : b.min.x) - halfWidth(27),
            );
        }
      }
      console.log({ lip, clearance });
      assert.ok(lip > 0.45 && clearance > 0.3);
      for (let i = 0; i <= 30 * 60; i++) {
        const cue = sequence(i / 60);
        if (cue.distance >= 24) assert.equal(cue.opening, 1);
      }
      const ray = new Raycaster();
      for (const x of [-2.6, 0, 2.6]) {
        for (const z of [
          22,
          11,
          ...Array.from({ length: 12 }, (_, i) => 7.875 - 0.55 * i),
          0,
          -3.23,
          -7.46,
        ]) {
          const p = graph[0].curve.getPointAt((22 - z) / 30);
          p.x = x;
          ray.set(p, new Vector3(0, -1, 0));
          const hit = ray.intersectObject(scene)[0];
          assert.ok(
            hit && Math.abs(hit.distance - 1.7) < 0.13,
            JSON.stringify({ x, z, d: hit?.distance }),
          );
        }
        ray.set(new Vector3(x, 21.7, -2), new Vector3(0, 0, -1));
        assert.ok(!ray.intersectObject(scene).some((hit) => hit.distance < 6));
      }
    },
  );
