import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { SkinnedMesh, Vector3 } from "three";
import { mounted, lap } from "../src/mounted";

async function actor(id: string) {
  // Decode production skins and tracks without creating browser image bitmaps.
  const data = readFileSync("public/assets/" + id + ".glb");
  const size = data.readUInt32LE(12);
  const doc = JSON.parse(data.toString("utf8", 20, size + 20));
  for (const m of doc.materials) {
    assert.ok(
      m.normalTexture && m.pbrMetallicRoughness.metallicRoughnessTexture,
    );
    delete m.normalTexture;
    delete m.pbrMetallicRoughness.metallicRoughnessTexture;
  }
  data.write(JSON.stringify(doc).padEnd(size), 20, size);
  const result = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .parseAsync(Uint8Array.from(data).buffer, "");
  result.scene.animations = result.animations;
  return result.scene;
}

for (const suffix of ["", "-far"])
  test("contact and lane " + suffix, async () => {
    const beast = await actor("varkhen" + suffix);
    const pilot = await actor("citizen0" + suffix);
    const pair = mounted(beast, pilot);
    const point = new Vector3();
    const feet = beast.getObjectByName("Stride") as SkinnedMesh;
    let min = 1,
      max = -1,
      grip = 0,
      edge = 10,
      lamp = 10,
      slip = 0;
    const prev = new Map<string, Vector3>();
    for (let j = 0; j < Math.ceil((lap / 1.2) * 24); j++) {
      pair.update(j / 24);
      beast.updateMatrixWorld(true);
      let ground = 1;
      if (j < 24)
        for (let i = 0; i < feet.geometry.attributes.position.count; i++) {
          feet.getVertexPosition(i, point).applyMatrix4(feet.matrixWorld);
          ground = Math.min(ground, point.y);
        }
      if (j < 24) {
        min = Math.min(min, ground);
        max = Math.max(max, ground);
      }
      for (const s of [-1, 1]) {
        const hand = pilot
          .getObjectByName("Hand" + s)!
          .getWorldPosition(new Vector3());
        grip = Math.max(
          grip,
          hand.distanceTo(
            beast.getObjectByName("Grip" + s)!.getWorldPosition(point),
          ),
        );
        for (const f of [-1, 1]) {
          const id = "Sole" + s + "_" + f;
          const pos = beast
            .getObjectByName(id)!
            .getWorldPosition(new Vector3());
          const last = prev.get(id);
          if (last && pos.y < 0.0951 && last.y < 0.0951)
            slip = Math.max(slip, pos.distanceTo(last));
          prev.set(id, pos);
        }
      }
      if (j % 4 === 0)
        beast.traverse((o) => {
          if (o instanceof SkinnedMesh)
            for (let i = 0; i < o.geometry.attributes.position.count; i++) {
              o.getVertexPosition(i, point).applyMatrix4(o.matrixWorld);
              edge = Math.min(edge, point.x - 1.4);
              for (const z of [-60, -80, -90])
                lamp = Math.min(
                  lamp,
                  Math.hypot(point.x - 7, point.z - z) - 0.17,
                );
            }
        });
    }
    console.log({ min, max, edge, lamp, slip, grip });
    assert.ok(min > -0.004 && max < 0.006);
    assert.ok(edge > 0.1 && lamp > 0.05 && slip < 0.002 && grip < 0.003);
    pair.dispose();
  });
test("citizen variants share rig controls and deliver seven finite clips", async () => {
  const portraitWidths = new Set<number>();
  for (let i = 0; i < 8; i++) {
    for (const level of ["", "-far"]) {
      const person = await actor("citizen" + i + level);
      const face = person.getObjectByName("Portrait") as SkinnedMesh;
      assert.equal(face.skeleton.bones.length, 14);
      assert.deepEqual(person.animations.map((a) => a.name).sort(), [
        "Carry",
        "Idle",
        "Ride",
        "Sit",
        "Talk",
        "Walk",
        "Work",
      ]);
      for (const clip of person.animations) {
        assert.ok(clip.duration > 0 && clip.validate());
        for (const track of clip.tracks)
          assert.ok(track.values.every(Number.isFinite));
      }
      face.geometry.computeBoundingBox();
      if (!level)
        portraitWidths.add(
          face.geometry.boundingBox!.getSize(new Vector3()).x * face.scale.x,
        );
    }
  }
  assert.ok(portraitWidths.size >= 6);
});
