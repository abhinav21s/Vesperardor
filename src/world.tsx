import { City } from "./city";
import { level } from "./geography";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as T from "three";
import { Travel, gesture, opening } from "./route";
import { avenue } from "./study";
import { exterior, tunnel, leaf } from "./exterior";
import { weather } from "./surface";
import { Fire, type Hearth } from "./fire";
import { escarpment } from "./geology";
import { ribs, vaultWidth } from "./exterior";
import { Cloth, Sky } from "./elements";
import { Population, type Cast } from "./cast";
import { duration, sequence } from "./sequence";

function input(el: HTMLCanvasElement, t: Travel) {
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
export function World({
  first,
  cast,
  intro,
  finish,
  next,
  reduced,
  travel,
}: {
  first: number[];
  cast: Cast;
  intro: boolean;
  finish: () => void;
  next?: number[];
  reduced: boolean;
  travel: Travel;
}) {
  const gl = useThree((s) => s.gl);
  const cliffs = useMemo(() => escarpment(cast.cliff), [cast]);
  const fires = useMemo(
    () =>
      [-1, 1].flatMap((s) =>
        first.map((z) => [s * 5.14, 22.49, z, 1.12] as Hearth),
      ),
    [first],
  );
  const torch = useMemo(
    () =>
      [-1, 1].flatMap((s) =>
        ribs.map(
          (i) => [s * (vaultWidth(i) - 1.31), 2.1, -i - 0.5, 0.82] as Hearth,
        ),
      ),
    [],
  );
  const hall = useMemo(() => exterior(first), [first]);
  const city = useMemo(() => next && weather(avenue(next)), [next]);
  const doors = useMemo(() => [leaf(-1), leaf(1)], []);
  const passage = useMemo(tunnel, []);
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
    travel.tick(dt, camera.position);
    const approach = intro ? cue.approach : 0;
    camera.position.z += approach * 30;
    camera.position.x -= approach * 11;
    camera.position.y += approach * 9;

    const d = travel.distance;
    const smooth = T.MathUtils.smoothstep;
    const inside = smooth(d, 28, 37),
      reveal = smooth(d, 54, 66);
    outdoors.current.visible = d < 36;
    passage.visible = d < 69;
    const s = travel.station;
    if (city) city.visible = d > 44 && s < 210;
    const secret = smooth(s, 374, 393) - smooth(s, 440, 458);
    const lake = smooth(s, 440, 458) - smooth(s, 556, 591);
    const treeView = smooth(s, 450, 458) - smooth(s, 464, 477);
    const later = smooth(s, 64, 100);
    const fog = scene.fog as T.Fog;
    fog.near = 10 - 8 * inside + 7 * reveal;
    const shade = smooth(d, 20, 32);
    fog.far = 136 - 112 * shade + 154 * reveal - 85 * later - 63 * secret;
    fog.color
      .set(0xc78473)
      .lerp(new T.Color(0x19131a), shade)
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
    sun.current.intensity = 3.4 * (1 - inside) + 2.1 * reveal - 1.86 * secret;
    ambient.current.intensity =
      1.62 - 1.41 * inside + 2.22 * reveal - 1.97 * secret;
    ambient.current.color.set(0xffeeee).lerp(new T.Color(0x8beaff), lake);
    lamp.current.color.set(0xff993f).lerp(new T.Color(0x89faff), lake);
    const tilt = reduced
      ? 0
      : 0.16 +
        0.24 * smooth(d, 0, 14) -
        0.41 * smooth(d, 15, 28) -
        0.47 * smooth(d, 28, 35) +
        0.56 * smooth(d, 55, 64) -
        0.14 * smooth(d, 64, 70) +
        0.12 * smooth(d, 77, 88) -
        0.06 * later +
        0.75 * Math.atan((level(s + 2) - level(s - 2)) / 4);
    camera.rotation.set(
      tilt +
        0.21 * treeView +
        travel.pitch +
        (reduced ? 0 : travel.height * 0.23),
      travel.bearing -
        0.53 * treeView -
        0.53 * smooth(s, 698, 715) +
        travel.yaw +
        0.31 * approach,
      0,
      "YXZ",
    );
    const gap = intro ? cue.opening : opening(d);
    doors.forEach((o, i) => (o.position.x = (i ? 1 : -1) * 4.35 * gap));
    lamp.current.position.set(
      camera.position.x - Math.sin(travel.bearing) * 3,
      camera.position.y + 2,
      camera.position.z - Math.cos(travel.bearing) * 3,
    );
    lamp.current.intensity =
      60 +
      80 * inside -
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
        position={[0, 14, -24]}
        intensity={95}
        color="#fb8c47"
        distance={14}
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
      <Model object={passage} />
      <group position={[0, 20, -8]} rotation-x={-Math.atan2(16, 30)}>
        <Fire sites={torch} />
        {torch
          .filter((_, i) => [1, 3, 9, 12].includes(i))
          .map(([x, y, z], i) => (
            <pointLight
              key={i}
              position={[x, y + 0.63, z]}
              color="#ff983c"
              intensity={105}
              distance={10}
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
        {doors.map((o) => (
          <Model key={o.uuid} object={o} />
        ))}
      </group>
      {city && next && (
        <>
          <City travel={travel} cast={cast} />
          <Model object={city} />
          <Cloth stations={next} />
        </>
      )}
      <Population cast={cast} />
    </>
  );
}
