import { mounted, play } from "./mounted";
import { useEffect, useMemo, useRef } from "react";
import * as T from "three";
import { useFrame } from "@react-three/fiber";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { cliffAsset } from "./geology";
import { weather, stoneMaps } from "./surface";
export const names = [
  "watcher",
  "keeper",
  "weaver",
  "varkhen",
  "aetherwing",
] as const;
export type Cast = Record<(typeof names)[number], T.Group> & {
  gardener?: T.Group;
  elder?: T.Group;
  descent: T.Group;
  gate: T.Group;
  guard: T.Group;
  roadMount: T.Group;
  roadRider: T.Group;
  cliff: T.Mesh;
  distant: T.Mesh;
};
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
export function disposeModel(group: T.Object3D) {
  group.traverse((o) => {
    if (o instanceof T.Mesh) {
      o.geometry.dispose();
      if (o.userData.actor)
        for (const v of Object.values(o.material))
          if (v instanceof T.Texture) v.dispose();
      o.material.dispose();
    }
    if (o instanceof T.SkinnedMesh) o.skeleton.dispose();
  });
}
export async function loadCast(signal: AbortSignal) {
  const models = {} as Cast;
  signal.addEventListener(
    "abort",
    () => Object.values(models).forEach(disposeModel),
    { once: true },
  );
  await Promise.all([
    stoneMaps(),
    cliffAsset(signal, true).then((c) => {
      if (signal.aborted) disposeModel(c);
      else models.distant = c;
    }),
    cliffAsset(signal).then((c) => {
      if (signal.aborted) disposeModel(c);
      else models.cliff = c;
    }),
  ]);
  if (signal.aborted) return models;
  models.distant.material = models.cliff.material;
  // Select once per load so a resize never swaps the hinges during a crossing.
  const compact = matchMedia("(max-width: 600px)").matches;
  const assets: Partial<Record<keyof Cast, string>> = {
    descent: compact ? "descent-compact" : "descent",
    gate: compact ? "gate-compact" : "gate",
    guard: compact ? "citizen1-far" : "citizen1",
    roadMount: "varkhen",
    roadRider: "citizen0",
  };
  await Promise.all(
    (
      ["descent", "gate", "guard", "roadMount", "roadRider", ...names] as const
    ).map(async (name) => {
      const actor = assets[name];
      const response = await fetch(
        actor ? "/assets/" + actor + ".glb" : "/" + name + ".glb",
        { signal },
      );
      if (!response.ok) throw Error(name);
      const { scene, animations } = await loader.parseAsync(
        await response.arrayBuffer(),
        "/",
      );
      if (signal.aborted) {
        disposeModel(scene);
        return;
      }
      if (actor) {
        scene.animations = animations;
        scene.traverse((o) => {
          if (o instanceof T.Mesh) {
            o.castShadow = true;
            o.receiveShadow = true;
            o.userData.actor = true;
          }
        });
        models[name] = scene;
      } else models[name] = weather(scene);
    }),
  );
  if (!signal.aborted) {
    // These two entrance meshes share the same Ashwing surfaces and lifetime.
    const finishes = new Map<string, T.Material>();
    models.gate.traverse((o) => {
      if (o instanceof T.Mesh) finishes.set(o.material.name, o.material);
    });
    models.descent.traverse((o) => {
      if (!(o instanceof T.Mesh)) return;
      const shared = finishes.get(o.material.name);
      if (shared) o.material = shared;
    });
  }
  return models;
}
export function Sentries({ source }: { source: T.Group }) {
  const pair = useMemo(
    () =>
      [-1, 1].map((s) => {
        const guard = clone(source) as T.Group;
        guard.animations = source.animations;
        guard.scale.setScalar(s < 0 ? 1.03 : 0.96);
        guard.position.set(s * 3.78, 20, s < 0 ? -1.48 : -2.02);
        guard.rotation.y = -s * (s < 0 ? 0.34 : 0.62);
        const mixer = play(guard, "Idle");
        const idle = mixer.clipAction(
          source.animations.find((a) => a.name === "Idle")!,
        );
        const walk = mixer
          .clipAction(source.animations.find((a) => a.name === "Walk")!)
          .play();
        walk.paused = true;
        return { guard, mixer, walk, idle, s };
      }),
    [source],
  );
  useEffect(
    () => () =>
      pair.forEach(({ guard, mixer }) => {
        mixer.stopAllAction();
        mixer.uncacheRoot(guard);
        guard.traverse((o) => {
          if (o instanceof T.SkinnedMesh) o.skeleton.dispose();
        });
      }),
    [pair],
  );
  useFrame(({ camera, clock }, delta) => {
    if (camera.position.z < -12) return;
    for (const { guard, mixer, walk, idle, s } of pair) {
      // Two metre strides along each side of the landing, pausing to look inward.
      const t = (clock.elapsedTime + (s < 0 ? 3 : 12)) % 20;
      const leg = t % 10,
        outbound = t < 10;
      const u = Math.min(1, leg / 2.8);
      const blend =
        T.MathUtils.smoothstep(leg, 0, 0.24) *
        (1 - T.MathUtils.smoothstep(leg, 2.56, 2.8));
      walk.time = ((u * 2) % 1) * walk.getClip().duration;
      walk.setEffectiveWeight(blend);
      idle.setEffectiveWeight(1 - blend);
      guard.position.z = -1.96 + 2 * guard.scale.x * (outbound ? u : 1 - u);
      const turn =
        0.18 * T.MathUtils.smootherstep(leg, 2.8, 4.3) +
        0.82 * T.MathUtils.smootherstep(leg, 8.1, 10);
      guard.rotation.y = -s * Math.PI * (outbound ? turn : 1 - turn);
      mixer.update(delta);
    }
  });
  return (
    <>
      {pair.map(({ guard }) => (
        <primitive key={guard.uuid} object={guard} />
      ))}
    </>
  );
}
function joint(group: T.Object3D, id: string) {
  return group.getObjectByName(id)!;
}
export function dressed(source: T.Group, cloth: number, blond: boolean) {
  const copy = clone(source);
  copy.traverse((o) => {
    if (!(o instanceof T.SkinnedMesh)) return;
    o.geometry = o.geometry.clone();
    const c = o.geometry.attributes.color;
    const fabric = new T.Color(cloth),
      hair = new T.Color(0xd8ae72);
    for (let i = 0; i < c.count; i++) {
      const r = c.getX(i),
        g = c.getY(i);
      if (r > 0.18 && g < 0.062)
        c.setXYZ(i, fabric.r * r * 3, fabric.g * r * 3, fabric.b * r * 3);
      else if (blond && r < 0.02 && g < 0.014)
        c.setXYZ(i, hair.r, hair.g, hair.b);
    }
  });
  return copy;
}
export function Population({ cast }: { cast: Cast }) {
  const { weaver, roadMount: varkhen, roadRider: rider, aetherwing } = cast;
  const people = useMemo(
    () => [
      weaver,
      dressed(weaver, 0x435574, true),
      dressed(weaver, 0xb78539, false),
    ],
    [weaver],
  );
  const pair = useRef<ReturnType<typeof mounted> | null>(null);
  useEffect(() => {
    const rig = mounted(varkhen, rider);
    pair.current = rig;
    return () => {
      rig.dispose();
      pair.current = null;
      for (const item of people.slice(1))
        item.traverse((o) => {
          if (o instanceof T.Mesh) o.geometry.dispose();
          if (o instanceof T.SkinnedMesh) o.skeleton.dispose();
        });
    };
  }, [varkhen, rider, people]);
  const time = useRef(0);
  useFrame(({ camera }, dt) => {
    const t = (time.current += Math.min(0.1, dt));
    const outside = camera.position.z > -9;
    aetherwing.visible = outside;
    if (outside) {
      const a = 0.14 * t - 0.31;
      aetherwing.position.set(
        -30 + 25 * sin(a),
        41 + 3 * cos(a * 2),
        19 - 6 * cos(a),
      );
      aetherwing.rotation.y = Math.atan2(25 * cos(a), 6 * sin(a));
      aetherwing.scale.setScalar(1.12);
      aetherwing.rotation.z = 0.24 * cos(a);
      for (const s of [-1, 1])
        joint(aetherwing, "wing" + s).rotation.z =
          s * (0.16 + 0.51 * sin(t * 2.2) * (0.55 + 0.45 * cos(t * 0.71)));
      for (const s of [-1, 1])
        for (const f of [-1, 1])
          joint(aetherwing, "haunch" + s + "f" + f).rotation.x = 1.22;
      joint(aetherwing, "tail").rotation.y = 0.23 * sin(t * 2);
    }
    varkhen.visible = camera.position.z < -27 && camera.position.z > -120;
    people.forEach((p) => (p.visible = varkhen.visible));
    if (!varkhen.visible) return;
    pair.current?.update(t + 6);
    for (const [i, o] of people.entries()) {
      const a = t * (0.087 + i * 0.006) + [0.3, 2.18, 4.37][i];
      const walk = t * 5.6 + i;
      o.position.set(
        -4.84 + 1.28 * sin(a),
        0.021 * (1 - cos(2 * walk)),
        -77 + 12 * cos(a),
      );
      o.rotation.y = Math.atan2(1.28 * cos(a), -12 * sin(a));
      o.scale.setScalar([1, 0.91, 1.05][i]);
      for (const s of [-1, 1]) {
        joint(o, "hip" + s).rotation.x = s * 0.42 * sin(walk);
        joint(o, "knee" + s).rotation.x = 0.54 * Math.max(0, s * cos(walk));
        joint(o, "arm" + s).rotation.x = -s * 0.31 * sin(walk);
      }
    }
  });
  return (
    <group dispose={null}>
      <primitive object={aetherwing} />
      <primitive object={varkhen} />
      {people.map((o) => (
        <primitive key={o.uuid} object={o} />
      ))}
    </group>
  );
}
const { sin, cos } = Math;
