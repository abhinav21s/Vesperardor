import { Residency } from "./residency";
import { modelLoader } from "./models";
import { disposeModel } from "./cast";
import { City } from "./city";
import { level } from "./geography";
import { useState, useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as T from "three";
import { Travel, gesture, opening } from "./route";
import { avenue } from "./study";
import { exterior } from "./exterior";
import { weather } from "./surface";
import { Fire, type Hearth } from "./fire";
import { escarpment } from "./geology";
import torch from "./descent.json";
import { Dust } from "./elements";
import { Cloth, Sky } from "./elements";
import { Sentries, Population, type Cast } from "./cast";
import { duration, sequence } from "./sequence";

export function input(
  el: HTMLCanvasElement,
  t: Pick<Travel, "lift" | "move" | "look">,
) {
  let x = 0,
    y = 0,
    lifting = false;
  function wheel(e: WheelEvent) {
    if (e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    const g = gesture(
      e.deltaX,
      e.deltaY,
      e.shiftKey,
      e.deltaMode,
      el.clientHeight,
    );
    if (e.altKey) t.lift(-g.meters);
    else t.move(g);
  }
  function down(e: PointerEvent) {
    if (e.pointerType === "mouse" && e.button === 0)
      el.setPointerCapture(e.pointerId);
  }
  function drag(e: PointerEvent) {
    if (
      e.pointerType === "mouse" &&
      el.hasPointerCapture(e.pointerId) &&
      e.buttons === 1
    )
      t.look(e.movementX, e.movementY);
  }
  function start(e: TouchEvent) {
    const first = e.touches[0];
    if (!first) return;
    x = first.clientX;
    y = first.clientY;
    lifting = x >= el.clientWidth * 0.8;
  }
  function move(e: TouchEvent) {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    const g = gesture((x - touch.clientX) * 2, (y - touch.clientY) * 2);
    if (lifting && !g.horizontal) t.lift(g.meters);
    else t.move(g);
    x = touch.clientX;
    y = touch.clientY;
  }
  el.addEventListener("pointerdown", down);
  el.addEventListener("pointermove", drag);
  el.addEventListener("wheel", wheel, { passive: false });
  el.addEventListener("touchstart", start);
  el.addEventListener("touchend", start);
  el.addEventListener("touchmove", move);
  return () => {
    el.removeEventListener("pointerdown", down);
    el.removeEventListener("pointermove", drag);
    el.removeEventListener("wheel", wheel);
    el.removeEventListener("touchstart", start);
    el.removeEventListener("touchend", start);
    el.removeEventListener("touchmove", move);
  };
}
function Model({ object }: { object: T.Group }) {
  useEffect(
    () => () =>
      object.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      }),
    [object],
  );
  return <primitive object={object} />;
}
function Calibration({ loader }: { loader: ReturnType<typeof modelLoader> }) {
  const [model, setModel] = useState<T.Group>();
  useEffect(() => {
    const controller = new AbortController();
    let object: T.Group | undefined;
    loader
      .prepareTextures()
      .then(() => loader.load("/assets/route-test.glb", controller.signal))
      .then((group) => {
        if (controller.signal.aborted) {
          disposeModel(group);
          return;
        }
        object = group;
        const positions: Record<string, number[]> = {
          entry: [0, 0, 1],
          exit: [0, 0, -1],
          east: [5, 0, 0],
        };
        for (const [name, coords] of Object.entries(positions)) {
          const socket = group.getObjectByName("socket_" + name);
          if (
            !socket ||
            socket
              .getWorldPosition(new T.Vector3())
              .distanceTo(new T.Vector3(...coords)) > 0.001
          )
            throw Error("Invalid socket " + name);
        }
        setModel(group);
      })
      .catch((error) => {
        if (!controller.signal.aborted) console.error(error);
      });
    return () => {
      controller.abort();
      if (object) disposeModel(object);
    };
  }, [loader]);
  return model ? (
    <primitive object={model} name="calibration" position={[0, 0, -58]} />
  ) : null;
}
export type LoadNotice = { retry?: () => void };
export function World({
  notify,
  first,
  cast,
  intro,
  finish,
  next,
  reduced,
  travel,
}: {
  notify: (status: LoadNotice | null) => void;
  first: number[];
  cast: Cast;
  intro: boolean;
  finish: () => void;
  next?: number[];
  reduced: boolean;
  travel: Travel;
}) {
  const gl = useThree((s) => s.gl);
  const loader = useMemo(() => modelLoader(gl), [gl]);
  const stream = useMemo(
    () =>
      new Residency<T.Group>(async (id, signal) => {
        const model = await loader.load("/" + id + ".glb", signal);
        if (!model.getObjectByName(id === "elder" ? "neck" : "chest")) {
          disposeModel(model);
          throw Error("Invalid skeleton " + id);
        }
        return weather(model);
      }, disposeModel),
    [loader],
  );
  const localCast = useMemo(
    () => ({
      ...cast,
      get gardener() {
        return stream.get("gardener");
      },
      get elder() {
        return stream.get("elder");
      },
    }),
    [cast, stream],
  );
  const status = useRef("");
  useEffect(
    () => () => {
      stream.clear();
      loader.dispose();
    },
    [stream, loader],
  );
  const cliffs = useMemo(() => escarpment(cast.cliff), [cast]);
  const fires = useMemo(
    () =>
      [-1, 1].flatMap((s) =>
        first.map(
          (z) => [s * 5.14, (z === 2 ? 20 : 17.84) + 2.17, z, 1.12] as Hearth,
        ),
      ),
    [first],
  );
  const hall = useMemo(exterior, []);
  const city = useMemo(() => next && weather(avenue(next)), [next]);
  const swing = useRef(0);
  const doors = useMemo(
    () =>
      ["HingeWest", "HingeEast"].map((id) => cast.gate.getObjectByName(id)!),
    [cast],
  );
  const passage = useRef<T.Group>(null!);
  const outdoors = useRef<T.Group>(null!);
  const sun = useRef<T.DirectionalLight>(null!);
  const ambient = useRef<T.HemisphereLight>(null!);
  const timer = useRef(0);
  const lamp = useRef<T.PointLight>(null!);
  const stats = useRef({ time: 0, frames: [] as number[], last: 0 });
  useEffect(
    () => (intro ? undefined : input(gl.domElement, travel)),
    [gl, travel, intro],
  );
  useFrame(({ camera, scene }, delta) => {
    const m = stats.current;
    const dt = Math.min(0.1, delta);
    m.time += dt;
    travel.ready = !!city;
    if (intro && city && !document.hidden) timer.current += dt;
    const cue = sequence(timer.current);
    if (intro) {
      travel.goal = travel.distance = cue.distance;
      if (timer.current >= duration) finish();
    }
    const from = travel.station;
    stream.update(from);
    const requested = from + (travel.goal - travel.distance);
    const permitted = stream.constrain(from, requested);
    const blocked = Math.abs(requested - permitted) > 0.000001;
    const state = stream.failed ? "failed" : blocked ? "waiting" : "";
    if (state !== status.current) {
      status.current = state;
      notify(
        state === "failed"
          ? { retry: () => stream.retry() }
          : blocked
            ? {}
            : null,
      );
    }
    const goal = travel.goal;
    // Keep the queued gesture while loading. A failed load cancels travel past the safe lip.
    const safeGoal = blocked ? travel.distance + (permitted - from) : goal;
    if (stream.failed) travel.goal = safeGoal;
    // Keep rapid gestures queued before the swept volume until both leaves clear.
    const waiting = !intro && travel.distance <= 24 && swing.current < 1;
    travel.tick(
      dt,
      camera.position,
      waiting ? Math.min(24, safeGoal) : safeGoal,
    );
    const approach = intro ? cue.approach : 0;
    camera.position.z += approach * 30;
    camera.position.x -= approach * 11;
    camera.position.y += approach * 9;

    const d = travel.distance;
    const smooth = T.MathUtils.smoothstep;
    const inside = smooth(d, 28, 37),
      reveal = smooth(d, 54, 66);
    outdoors.current.visible = d < 36;
    passage.current.visible = d < 70;
    const s = travel.station;
    if (city) city.visible = d > 33 && s < 210;
    const secret = smooth(s, 374, 393) - smooth(s, 440, 458);
    const lake = smooth(s, 440, 458) - smooth(s, 556, 591);
    const treeView = smooth(s, 450, 458) - smooth(s, 464, 477);
    const later = smooth(s, 64, 100);
    const fog = scene.fog as T.Fog;
    fog.near = 10 - 8 * inside + 7 * reveal;
    const shade = smooth(d, 17, 25);
    const vault = smooth(d, 26, 34) * (1 - smooth(d, 54, 64));
    fog.far =
      136 -
      112 * shade +
      5 * vault +
      154 * smooth(d, 50, 66) -
      85 * later -
      63 * secret;
    fog.color
      .set(0x8498b2)
      .lerp(new T.Color(0x19131a), shade)
      .lerp(new T.Color(0x1b2434), vault * (1 - smooth(d, 38, 47)))
      .lerp(new T.Color(0x402632), vault * smooth(d, 39, 51))
      .lerp(new T.Color(0x544e65), reveal)
      .lerp(new T.Color(0x161526), secret)
      .lerp(new T.Color(0x418a99), lake);
    (scene.background as T.Color).copy(fog.color);
    sun.current.target.position.set(
      camera.position.x,
      level(s),
      T.MathUtils.lerp(0, camera.position.z - 21, reveal),
    );
    sun.current.target.updateMatrixWorld();
    sun.current.position.z = 24 + sun.current.target.position.z;
    sun.current.position.x = camera.position.x - 38;
    sun.current.color.set(0xbfd6ff).lerp(new T.Color(0xffd6ac), inside);
    sun.current.intensity = 2.45 * (1 - inside) + 2.1 * reveal - 1.86 * secret;
    ambient.current.intensity =
      1.62 - 1.41 * inside + 2.22 * reveal - 1.97 * secret;
    ambient.current.color
      .set(0xb9cef2)
      .lerp(new T.Color(0xffeeee), inside)
      .lerp(new T.Color(0x8beaff), lake);
    lamp.current.color
      .set(0xff993f)
      .lerp(new T.Color(0xabcaff), vault * (1 - 0.55 * smooth(d, 39, 53)))
      .lerp(new T.Color(0x89faff), lake);
    const tilt = reduced
      ? 0
      : 0.16 +
        0.24 * smooth(d, 0, 14) -
        0.41 * smooth(d, 15, 28) -
        0.4 * smooth(d, 28, 35) +
        0.49 * smooth(d, 52, 64) -
        0.14 * smooth(d, 64, 70) +
        0.12 * smooth(d, 77, 88) -
        0.06 * later +
        0.75 * Math.atan((level(s + 2) - level(s - 2)) / 4);
    camera.rotation.set(
      tilt -
        approach * 0.13 +
        (reduced ? 0 : 0.21 * treeView) +
        travel.pitch +
        (reduced ? 0 : travel.height * 0.23),
      travel.bearing -
        0.53 * treeView -
        0.53 * smooth(s, 698, 715) +
        travel.yaw -
        0.18 * approach,
      0,
      "YXZ",
    );
    const target = city ? opening(d) : 0;
    const swingStep = dt * 0.48;
    const gap = (swing.current = intro
      ? cue.opening
      : T.MathUtils.clamp(
          target,
          swing.current - swingStep,
          swing.current + swingStep,
        ));
    doors.forEach((o, i) => (o.rotation.y = (i ? 1 : -1) * 1.5 * gap));
    lamp.current.position.set(
      camera.position.x - Math.sin(travel.bearing) * 3,
      camera.position.y + 2,
      camera.position.z - Math.cos(travel.bearing) * 3,
    );
    lamp.current.intensity =
      6 +
      134 * inside -
      101 * vault -
      78 * reveal +
      7 * secret +
      (reduced ? 0 : 4 * Math.sin(m.time * 3));
    m.frames.push(delta * 1000);
    if (m.frames.length > 240) m.frames.shift();
    if (m.time - m.last > 0.25) {
      m.last = m.time;
      const samples = [...m.frames].sort((a, b) => a - b);
      gl.domElement.dataset.profile = JSON.stringify({
        d,
        station: s,
        depth: camera.position.z,
        eye: camera.position.y,
        passage: passage.current.visible,
        district: travel.district,
        branch: travel.branch,
        intro,
        seconds: timer.current,
        gap,
        cityVisible: city?.visible,
        x: camera.position.x,
        lift: travel.height,
        pitch: camera.rotation.x,
        yaw: camera.rotation.y,
        time: m.time,
        p95: samples[Math.floor(samples.length * 0.95)],
        mean: samples.reduce((a, b) => a + b, 0) / samples.length,
        calls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
        ...gl.info.memory,
        width: gl.domElement.width,
        height: gl.domElement.height,
        regionalModels: stream.count,
        districts:
          scene
            .getObjectByName("districts")
            ?.children.filter((o) => o.name.startsWith("district:")).length ??
          0,
        calibration: !!scene.getObjectByName("calibration"),
        chunks: city ? 2 : 1,
      });
    }
  });
  return (
    <>
      <color attach="background" args={["#695063"]} />
      <fog attach="fog" args={["#79586a", 12, 185]} />
      <hemisphereLight ref={ambient} args={["#eeddfb", "#97787b", 1.4]} />
      <directionalLight
        ref={sun}
        castShadow
        position={[-38, 58, 24]}
        color="#ffd6ac"
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-36}
        shadow-camera-right={36}
        shadow-camera-top={42}
        shadow-camera-bottom={-42}
        shadow-normalBias={0.055}
      />
      <pointLight
        position={[1.7, 16.5, -22]}
        intensity={67}
        color="#9dbdea"
        distance={14}
      />
      <pointLight
        position={[0, 29, -2.7]}
        color="#ffcd89"
        intensity={94}
        distance={10}
      />
      <pointLight ref={lamp} color="#ff923a" distance={19} />
      {[-1, 1].map((s) => (
        <pointLight
          key={s}
          position={[s * 7, 24, 1]}
          color="#ff8835"
          intensity={230}
          distance={19}
        />
      ))}
      {location.search === "?foundation" && <Calibration loader={loader} />}
      <group ref={passage}>
        <primitive object={cast.descent} />
        <Dust reduced={reduced} />
        <Fire sites={torch as Hearth[]} fadeDistance={27} />
        {torch.map(([x, y, z], i) => (
          <pointLight
            key={i}
            position={[x, y + 0.46, z]}
            color={i < 2 ? "#ffbd78" : "#ff923d"}
            intensity={i < 2 ? 26 : 73}
            distance={9}
          />
        ))}
      </group>
      <group ref={outdoors}>
        <Sky />
        <Model object={hall} />
        <primitive object={cast.watcher} position={[-10.7, 21.84, -3]} />
        <primitive object={cast.keeper} position={[10.7, 21.84, -3]} />
        <primitive object={cliffs} />
        <Fire sites={fires} />
        <primitive object={cast.gate} />
        <Sentries source={cast.guard} />
      </group>
      {city && next && (
        <>
          <City travel={travel} cast={localCast} />
          <Model object={city} />
          <Cloth stations={next} />
        </>
      )}
      <Population cast={cast} />
    </>
  );
}
