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
  "gardener",
  "varkhen",
  "aetherwing",
  "elder",
] as const;
export type Cast = Record<(typeof names)[number], T.Group> & {
  cliff: T.Mesh;
  distant: T.Mesh;
};
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
export function disposeModel(group: T.Object3D) {
  group.traverse((o) => {
    if (o instanceof T.Mesh) {
      o.geometry.dispose();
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
  await Promise.all(
    names.map(async (name) => {
      const response = await fetch("/" + name + ".glb", { signal });
      if (!response.ok) throw Error(name);
      const { scene } = await loader.parseAsync(
        await response.arrayBuffer(),
        "/",
      );
      if (signal.aborted) {
        disposeModel(scene);
        return;
      }
      models[name] = weather(scene);
    }),
  );
  return models;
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
  const { weaver, varkhen, aetherwing } = cast;
  const people = useMemo(
    () => [
      weaver,
      dressed(weaver, 0x435574, true),
      dressed(weaver, 0xb78539, false),
    ],
    [weaver],
  );
  const rider = useMemo(() => dressed(weaver, 0x2a5756, true), [weaver]);
  useEffect(() => {
    const saddle = joint(varkhen, "saddle");
    saddle.add(rider);
    rider.position.y = -0.81;
    for (const s of [-1, 1]) {
      joint(rider, "hip" + s).rotation.set(-1.08, 0, s * 0.81);
      joint(rider, "knee" + s).rotation.x = 1.18;
      joint(rider, "arm" + s).rotation.x = -0.82;
    }
    return () => {
      saddle.remove(rider);
      for (const item of [rider, ...people.slice(1)])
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
      const a = 0.14 * t - 0.42;
      aetherwing.position.set(
        -34 + 29 * sin(a),
        39 + 4 * cos(a * 2),
        12 + 9 * cos(a),
      );
      aetherwing.rotation.y = Math.PI / 2 + a;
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
    for (const [i, o] of [...people, varkhen].entries()) {
      const mount = o === varkhen;
      const a =
        t * (mount ? 0.115 : 0.087 + i * 0.006) + [0.3, 2.18, 4.37, 0.95][i];
      const walk = t * (mount ? 4.5 : 5.6) + i;
      o.position.set(
        (mount ? 4.6 : -4.84) + 1.28 * sin(a),
        0.021 * (1 - cos(2 * walk)),
        -77 + 12 * cos(a),
      );
      o.rotation.y = Math.atan2(1.28 * cos(a), -12 * sin(a));
      if (!mount) o.scale.setScalar([1, 0.91, 1.05][i]);
      for (const s of [-1, 1]) {
        if (mount) {
          for (const f of [-1, 1]) {
            const step = walk + (s > 0 ? Math.PI : 0) + (f > 0 ? 1.58 : 0);
            joint(o, "haunch" + s + "f" + f).rotation.x = 0.31 * sin(step);
            joint(o, "ankle" + s + "f" + f).rotation.x =
              0.38 * Math.max(0, cos(step));
          }
        } else {
          joint(o, "hip" + s).rotation.x = s * 0.42 * sin(walk);
          joint(o, "knee" + s).rotation.x = 0.54 * Math.max(0, s * cos(walk));
          joint(o, "arm" + s).rotation.x = -s * 0.31 * sin(walk);
        }
      }
    }
    joint(varkhen, "tail").rotation.y = 0.19 * sin(t * 2.25);
    joint(varkhen, "neck").rotation.x = 0.065 * sin(t * 4.5);
    joint(rider, "chest").rotation.x = 0.12 + 0.045 * cos(t * 4.5);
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
