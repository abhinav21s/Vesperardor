import { useEffect, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { modelLoader } from "./models";
import { input } from "./world";

function release(group: T.Group) {
  const textures = new Set<T.Texture>();
  group.traverse((obj) => {
    if (!(obj instanceof T.Mesh)) return;
    obj.geometry.dispose();
    for (const material of [obj.material].flat()) {
      for (const value of Object.values(material))
        if (value instanceof T.Texture) textures.add(value);
      material.dispose();
    }
  });
  textures.forEach((t) => {
    t.dispose();
    t.source.data?.close?.();
  });
}

type Mode = "loading" | "ready" | "error";
function Bay({
  lit,
  level,
  onState,
}: {
  lit: boolean;
  level: number;
  onState: (s: Mode) => void;
}) {
  const { gl, scene } = useThree();
  const [bay, setBay] = useState<T.Group>();
  const target = useMemo(
    () => ({ z: 7.9, x: 0, height: 1.66, yaw: 0, pitch: 0 }),
    [],
  );
  const intervals = useMemo(() => [] as number[], []);
  useEffect(() => {
    const pmrem = new T.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04);
    scene.environment = env.texture;
    room.dispose();
    pmrem.dispose();
    return () => {
      scene.environment = null;
      env.dispose();
    };
  }, [gl, scene]);
  useEffect(() => {
    const controller = new AbortController();
    const loader = modelLoader(gl);
    let model: T.Group | undefined;
    loader
      .load("/assets/ashwing-lod" + level + ".glb", controller.signal)
      .then((group) => {
        if (controller.signal.aborted) {
          release(group);
          return;
        }
        model = group;
        group.traverse((obj) => {
          if (!(obj instanceof T.Mesh)) return;
          obj.castShadow =
            !obj.material.emissiveIntensity || obj.material.emissive.r === 0;
          obj.receiveShadow = true;
          if (obj.material.map) obj.material.map.anisotropy = 4;
        });
        setBay(group);
        onState("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) onState("error");
      });
    return () => {
      controller.abort();
      if (model) release(model);
      loader.dispose();
    };
  }, [gl, level, onState]);
  useEffect(() => {
    if (!bay) return;
    scene.environmentIntensity = lit ? 0.26 : 0.55;
    bay.traverse((obj) => {
      if (obj instanceof T.Mesh && obj.material.emissive.r > 0)
        obj.material.emissiveIntensity = lit ? 5 : 0;
    });
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.needsUpdate = true;
    return () => {
      gl.shadowMap.autoUpdate = true;
    };
  }, [bay, lit, gl, scene]);
  useEffect(() => {
    if (!bay) return;
    return input(gl.domElement, {
      move({ horizontal, meters }) {
        if (horizontal)
          target.x = T.MathUtils.clamp(target.x + meters * 0.64, -3.3, 3.3);
        else target.z = T.MathUtils.clamp(target.z - meters * 0.52, 2.38, 8.45);
      },
      lift(meters) {
        target.height = T.MathUtils.clamp(
          target.height + 0.19 * meters,
          0.95,
          3.12,
        );
      },
      look(dx, dy) {
        target.yaw = T.MathUtils.clamp(target.yaw - 0.003 * dx, -0.45, 0.45);
        target.pitch = T.MathUtils.clamp(
          target.pitch - 0.003 * dy,
          -0.52,
          0.62,
        );
      },
    });
  }, [bay, gl, target]);
  useFrame(({ camera, clock }, dt) => {
    const pos = camera.position;
    const damp = (a: number, b: number) => T.MathUtils.damp(a, b, 11, dt);
    pos.set(
      damp(pos.x, target.x),
      damp(pos.y, target.height),
      damp(pos.z, target.z),
    );
    camera.rotation.set(
      damp(camera.rotation.x, 0.085 + target.pitch),
      damp(camera.rotation.y, Math.atan2(pos.x * 0.63, pos.z) + target.yaw),
      0,
      "YXZ",
    );
    if (!bay) return;
    intervals.push(dt * 1000);
    if (intervals.length > 180) intervals.shift();
    if (clock.elapsedTime % 0.25 < dt) {
      const sorted = [...intervals].sort((a, b) => a - b);
      gl.domElement.dataset.profile = JSON.stringify({
        x: pos.x,
        pitch: camera.rotation.x,
        z: pos.z,
        height: pos.y,
        lit,
        level,
        width: gl.domElement.width,
        heightPx: gl.domElement.height,
        frames: intervals.length,
        p95: sorted[Math.floor(0.95 * sorted.length)],
        mean: intervals.reduce((a, b) => a + b, 0) / intervals.length,
        ...gl.info.memory,
        calls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
      });
    }
  });
  return (
    <>
      <color attach="background" args={["#181f28"]} />
      <hemisphereLight
        args={[lit ? "#bad6ff" : "#fffdfa", "#9d8981", lit ? 0.77 : 1.55]}
      />
      <directionalLight
        position={[-4, 7, 4.6]}
        intensity={lit ? 1.3 : 2.2}
        color={lit ? "#a5ceff" : "#ffffff"}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-normalBias={0.014}
        shadow-bias={-0.0002}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
      />
      {lit &&
        [-1, 1].map((s) => (
          <pointLight
            key={s}
            color="#ffac57"
            intensity={12}
            position={[s * 1.23, 2.3, 1.36]}
            distance={5.7}
            decay={2}
          />
        ))}
      {bay && <primitive object={bay} />}
    </>
  );
}

export default function Benchmark() {
  const [lit, toggle] = useState(true);
  const [state, change] = useState<Mode>("loading");
  const [attempt, retry] = useState(0);
  const level = new URLSearchParams(location.search).get("lod") === "1" ? 1 : 0;
  return (
    <>
      <Canvas
        shadows
        dpr={[0.8, 1.35]}
        camera={{ position: [0, 1.66, 7.9], fov: 44, near: 0.06, far: 35 }}
        onCreated={({ gl }) =>
          gl.domElement.addEventListener(
            "webglcontextlost",
            () => change("error"),
            { once: true },
          )
        }
        key={attempt}
      >
        <Bay lit={lit} level={level} onState={change} />
      </Canvas>
      {state === "loading" ? (
        <footer role="status">Loading basalt and bronze…</footer>
      ) : state === "error" ? (
        <footer role="alert">
          Study unavailable{" "}
          <button
            onClick={() => {
              change("loading");
              retry(attempt + 1);
            }}
          >
            Retry
          </button>
        </footer>
      ) : (
        <aside>
          <button aria-pressed={lit} onClick={() => toggle(!lit)}>
            {lit ? "Neutral light" : "Lantern light"}
          </button>
        </aside>
      )}
    </>
  );
}
