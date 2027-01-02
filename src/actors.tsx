import { useEffect, useMemo, useState } from "react";
import { Canvas, createPortal, useFrame, useThree } from "@react-three/fiber";
import * as T from "three";
import { mounted, play } from "./mounted";
import { modelLoader } from "./models";
import { input } from "./world";
import { disposeModel } from "./cast";

const params = new URLSearchParams(location.search);
const mount = params.has("varkhen");
const pilot = params.has("pilot");
const level = params.get("lod") === "1" ? "-far" : "";
const busy = params.has("activity");
const single = params.has("face")
  ? T.MathUtils.clamp(Number(params.get("face")) || 0, 0, 7) | 0
  : -1;
const ids = mount
  ? ["varkhen" + level, pilot ? "pilot" : "citizen0" + level]
  : Array.from(
      { length: single < 0 ? 8 : 1 },
      (_, i) => "citizen" + (single < 0 ? i : single) + level,
    );
const jobs = ["Talk", "Talk", "Carry", "Work", "Idle", "Walk", "Talk", "Idle"];
const seed = Number(params.get("seed")) || 19;
const offset = (index: number) =>
  T.MathUtils.euclideanModulo(Math.sin(seed + index * 137) * 8389, 3);

function Props({ cast }: { cast: T.Group[] }) {
  const bowl = useMemo(
    () =>
      new T.LatheGeometry(
        [
          [0, 0.015],
          [0.12, 0.015],
          [0.155, 0.084],
          [0.168, 0.109],
          [0.16, 0.117],
          [0.145, 0.115],
          [0.132, 0.083],
          [0.1, 0.031],
          [0, 0.031],
        ].map(([x, y]) => new T.Vector2(x, y)),
        24,
      ),
    [],
  );
  useEffect(() => () => bowl.dispose(), [bowl]);
  return (
    <>
      {createPortal(
        <group position={[0, 1, 0.35]}>
          <mesh geometry={bowl} castShadow>
            <meshStandardMaterial color="#a75a38" />
          </mesh>
          {[-1, 0, 1].map((x) => (
            <mesh key={x} position={[x * 0.086, 0.112, x === 0 ? 0.05 : -0.03]}>
              <icosahedronGeometry args={[0.06, 1]} />
              <meshStandardMaterial color="#862c28" />
            </mesh>
          ))}
        </group>,
        cast[2],
      )}
      <group position={[-0.445, 0, 0.425]}>
        <mesh castShadow receiveShadow position-y={0.94}>
          <boxGeometry args={[0.77, 0.07, 0.48]} />
          <meshStandardMaterial color="#703e26" />
        </mesh>
        {[-1, 1].map((x) => (
          <mesh key={x} position={[x * 0.29, 0.46, 0]}>
            <boxGeometry args={[0.068, 0.92, 0.37]} />
            <meshStandardMaterial color="#4f3024" />
          </mesh>
        ))}
        <mesh geometry={bowl} position-y={0.975}>
          <meshStandardMaterial color="#b56a47" />
        </mesh>
      </group>
    </>
  );
}

function Studio({
  lit,
  onLoad,
}: {
  lit: boolean;
  onLoad: (mode: string) => void;
}) {
  const { gl } = useThree();
  const [cast, set] = useState<T.Group[]>([]);
  const controls = useMemo(
    () => ({
      radius: mount ? 6.7 : single < 0 ? 7.85 : 0.665,
      angle: mount ? 1.15 : 0,
      height: mount ? 1.35 : single < 0 ? 1 : 1.606,
      x: 0,
    }),
    [],
  );
  const focus = useMemo(() => ({ ...controls }), [controls]);
  const times = useMemo(() => [] as number[], []);
  const stage = useMemo(() => new T.Group(), []);
  useEffect(() => {
    const controller = new AbortController(),
      loader = modelLoader(gl);
    const loaded: T.Group[] = [];
    Promise.all(
      ids.map(async (id) => {
        const o = await loader.load(
          "/assets/" + id + ".glb",
          controller.signal,
        );
        if (controller.signal.aborted) {
          disposeModel(o);
          throw Error("cancelled");
        }
        o.traverse((mesh) => {
          if (mesh instanceof T.Mesh) {
            mesh.userData.actor = true;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            mesh.frustumCulled = false;
          }
        });
        loaded.push(o);
        return o;
      }),
    )
      .then((groups) => {
        if (!controller.signal.aborted) {
          set(groups);
          onLoad("ready");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) onLoad("error");
      });
    const off = input(gl.domElement, {
      move({ horizontal, meters }) {
        if (horizontal) {
          if (mount || single >= 0) controls.angle += meters * 0.23;
          else
            controls.x = T.MathUtils.clamp(
              controls.x + 0.43 * meters,
              -3.4,
              3.4,
            );
        } else
          controls.radius = T.MathUtils.clamp(
            controls.radius * Math.exp(-meters * 0.12),
            mount ? 3.25 : busy ? 4 : 0.39,
            13,
          );
      },
      lift(m) {
        controls.height = T.MathUtils.clamp(
          controls.height + m * 0.12,
          0.25,
          2.8,
        );
      },
      look(dx, dy) {
        controls.angle -= dx * 0.006;
        if (!mount && single < 0)
          controls.angle = T.MathUtils.clamp(controls.angle, -0.55, 0.55);
        controls.height = T.MathUtils.clamp(
          controls.height + dy * 0.003,
          0.2,
          3.2,
        );
      },
    });
    return () => {
      controller.abort();
      off();
      loaded.forEach(disposeModel);
      loader.dispose();
    };
  }, [gl, controls, onLoad]);
  const motion = useMemo<{ advance: (time: number) => void }>(
    () => ({ advance: () => {} }),
    [],
  );
  useEffect(() => {
    if (!cast.length) return;
    if (mount) {
      const pair = mounted(cast[0], cast[1]);
      stage.add(cast[0]);
      if (params.has("umber"))
        cast[0].traverse((o) => {
          if (o instanceof T.Mesh && !cast[1].getObjectById(o.id))
            o.material.color.set("#ffcb9f");
        });
      motion.advance = (time) => pair.update(time, false);
      return () => {
        pair.dispose();
        stage.clear();
      };
    }
    const mixers = cast.map((o, i) => {
      stage.add(o);
      if (single < 0)
        o.scale.y = [1, 1.06, 0.96, 0.99, 0.946, 0.988, 0.92, 1.012][i];
      o.position.x = single < 0 ? (i - 3.5) * 0.89 : 0;
      if (busy && i < 2) o.rotation.y = i === 0 ? 0.94 : -0.94;
      const selected = params.get("clip");
      return play(
        o,
        single >= 0 && selected && o.animations.some((a) => a.name === selected)
          ? selected
          : busy
            ? jobs[i]
            : "Idle",
      );
    });
    motion.advance = (t) =>
      mixers.forEach((m, i) => {
        const time = t + offset(i);
        m.setTime(time);
        if (busy && (i === 2 || i === 5)) {
          // Two one-way lanes. Recycle beyond the edge of the activity view.
          const sign = i === 2 ? -1 : 1;
          const d = T.MathUtils.euclideanModulo(time + 3, 18) - 9;
          const o = cast[i];
          o.position.set(sign * d, 0, sign * 1.45);
          o.rotation.y = (sign * Math.PI) / 2;
        }
      });
    return () => {
      mixers.forEach((m, i) => {
        m.stopAllAction();
        m.uncacheRoot(cast[i]);
      });
      stage.clear();
    };
  }, [cast, stage, motion]);
  useFrame(({ clock, camera }, dt) => {
    if (!cast.length) return;
    const t = clock.elapsedTime;
    motion.advance(t);
    for (const k of ["radius", "height", "x", "angle"] as const)
      focus[k] = T.MathUtils.damp(focus[k], controls[k], 11, dt);
    const { x, height, radius, angle } = focus;
    camera.position.set(
      x + radius * Math.sin(angle),
      height + 0.05 * radius,
      radius * Math.cos(angle),
    );
    camera.lookAt(x, height, 0);
    times.push(dt * 1000);
    if (times.length > 180) times.shift();
    if (t % 0.2 < dt) {
      const sorted = [...times].sort((a, b) => a - b);
      gl.domElement.dataset.profile = JSON.stringify({
        t,
        lit,
        ...focus,
        actors: cast.length,
        frames: sorted.length,
        p95: sorted[Math.floor(0.95 * sorted.length)],
        mean: times.reduce((a, b) => a + b) / times.length,
        ...gl.info.memory,
        calls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
        pose: cast[0]
          .getObjectByName(mount ? "Seat" : "Head")!
          .getWorldPosition(new T.Vector3())
          .toArray(),
      });
    }
  });
  return (
    <>
      <color attach="background" args={[lit ? "#161d2a" : "#6b747b"]} />
      <hemisphereLight
        args={[lit ? "#9abce9" : "#fffaf4", "#d1b79a", lit ? 1.18 : 1.85]}
      />
      <directionalLight
        castShadow
        position={[-3, 5, 5]}
        intensity={lit ? 0.86 : 2.35}
        color={lit ? "#94c9ff" : "#fff5e8"}
        shadow-mapSize={[1536, 1536]}
        shadow-normalBias={0.004}
        shadow-bias={-0.00012}
      />
      <directionalLight
        position={[2, 3, -3]}
        color="#c3deff"
        intensity={1.85}
      />
      {lit &&
        [-3, 0, 3].map((x) => (
          <pointLight
            key={x}
            position={[x + 0.78, 1.9, 1.69]}
            color="#ffb063"
            intensity={10}
            distance={5}
          />
        ))}
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color={lit ? "#333336" : "#737881"} />
      </mesh>
      <primitive object={stage} />
      {busy && !mount && single < 0 && cast.length === 8 && (
        <Props cast={cast} />
      )}
    </>
  );
}
export default function Actors() {
  const [lit, toggle] = useState(false),
    [state, change] = useState("loading");
  return (
    <>
      <Canvas
        shadows
        dpr={[0.8, 1.2]}
        camera={{ fov: 35, near: 0.025, far: 45 }}
      >
        <Studio lit={lit} onLoad={change} />
      </Canvas>
      {state === "ready" ? (
        <aside>
          <button onClick={() => toggle(!lit)}>
            {lit ? "Neutral light" : "Lantern light"}
          </button>
        </aside>
      ) : (
        <footer role="status">
          {state === "error" ? (
            <button onClick={() => location.reload()}>Retry</button>
          ) : (
            "Preparing modelsÃ¢â‚¬Â¦"
          )}
        </footer>
      )}
    </>
  );
}
