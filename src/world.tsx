import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as T from "three";
import { Travel, gesture, opening } from "./route";
import { entrance, avenue, door } from "./study";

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
function Figures() {
  const person = useRef<T.Group>(null!),
    mount = useRef<T.Group>(null!);
  const time = useRef(0);
  useFrame((_, dt) => {
    const t = (time.current += Math.min(dt, 0.1));
    for (const [i, o] of [person.current, mount.current].entries()) {
      const phase = t * (i ? 0.11 : 0.09) + i * 2;
      o.position.z = -76 + 12 * Math.cos(phase);
      o.position.x = (i ? 4 : -5) + 1.2 * Math.sin(phase);
      o.rotation.y = Math.atan2(1.2 * Math.cos(phase), -12 * Math.sin(phase));
      o.position.y = 0.035 * Math.sin(t * 5 + i);
    }
  });
  function body(y: number, color: string) {
    return (
      <group position-y={y}>
        <mesh position-y={1}>
          <cylinderGeometry args={[0.23, 0.34, 0.93, 8]} />
          <meshStandardMaterial color={color} />
        </mesh>
        <mesh position-y={1.62}>
          <sphereGeometry args={[0.19, 10, 8]} />
          <meshStandardMaterial color="#b78059" />
        </mesh>
      </group>
    );
  }
  return (
    <>
      <group ref={person}>
        {body(0, "#bf5534")}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.13, 0.32, 0]}>
            <cylinderGeometry args={[0.12, 0.08, 0.64]} />
            <meshStandardMaterial color="#292038" />
          </mesh>
        ))}
      </group>
      <group ref={mount}>
        {[
          [0, 1, 0, 0.57, 0.57, 1.22],
          [0, 1.55, 1, 0.34, 0.57, 0.36],
          [0, 1.86, 1.42, 0.34, 0.27, 0.65],
          [0, 0.85, -1.38, 0.22, 0.19, 1],
        ].map(([x, y, z, a, b, c], i) => (
          <mesh key={i} position={[x, y, z]} scale={[a, b, c]}>
            <sphereGeometry args={[1, 12, 8]} />
            <meshStandardMaterial color="#325059" />
          </mesh>
        ))}
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh position={[s * 0.24, 2.18, 1.19]} rotation-x={-0.55}>
              <coneGeometry args={[0.11, 0.69]} />
              <meshStandardMaterial color="#ccac70" />
            </mesh>
            {[-1, 1].map((f) => (
              <mesh key={f} position={[s * 0.31, 0.5, f * 0.65]}>
                <cylinderGeometry args={[0.19, 0.11, 1]} />
                <meshStandardMaterial color="#283f42" />
              </mesh>
            ))}
          </group>
        ))}
        <group name="saddle">{body(0.95, "#c38a3e")}</group>
      </group>
    </>
  );
}
export function World({
  first,
  next,
  reduced,
  travel,
}: {
  first: number[];
  next?: number[];
  reduced: boolean;
  travel: Travel;
}) {
  const gl = useThree((s) => s.gl);
  const hall = useMemo(() => entrance(first), [first]);
  const city = useMemo(() => next && avenue(next), [next]);
  const doors = useMemo(() => [door(-1), door(1)], []);
  const lamp = useRef<T.PointLight>(null!);
  const stats = useRef({ time: 0, frames: [] as number[], last: 0 });
  useEffect(() => input(gl.domElement, travel), [gl, travel]);
  useFrame(({ camera }, delta) => {
    const m = stats.current;
    const dt = Math.min(0.1, delta);
    m.time += dt;
    travel.ready = !!city;
    travel.tick(dt, camera.position);
    const d = travel.distance;
    const tilt = reduced
      ? 0
      : 0.175 * Math.exp(-(((d - 16) / 8) ** 2)) +
        0.085 * T.MathUtils.smoothstep(d, 26, 35) -
        0.14 * T.MathUtils.smoothstep(d, 36, 42) +
        0.12 * T.MathUtils.smoothstep(d, 51, 62);
    camera.rotation.set(
      tilt + travel.pitch + (reduced ? 0 : travel.height * 0.23),
      travel.yaw,
      0,
      "YXZ",
    );
    doors.forEach((o, i) => (o.position.x = (i ? 1 : -1) * 4.35 * opening(d)));
    lamp.current.position.set(0, camera.position.y + 2, camera.position.z - 3);
    lamp.current.intensity = 60 + (reduced ? 0 : 4 * Math.sin(m.time * 3));
    m.frames.push(delta * 1000);
    if (m.frames.length > 240) m.frames.shift();
    if (m.time - m.last > 0.25) {
      m.last = m.time;
      const samples = [...m.frames].sort((a, b) => a - b);
      gl.domElement.dataset.profile = JSON.stringify({
        d,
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
      <hemisphereLight args={["#ffdfd5", "#9088ac", 1.2]} />
      <directionalLight
        position={[25, 35, 22]}
        color="#ffdbad"
        intensity={2.1}
      />
      <pointLight ref={lamp} color="#ff923a" distance={19} />
      {[-1, 1].map((s) => (
        <pointLight
          key={s}
          position={[s * 5, 8, -22]}
          color="#ff812e"
          intensity={150}
          distance={16}
        />
      ))}
      <Model object={hall} />
      {doors.map((o) => (
        <Model key={o.uuid} object={o} />
      ))}
      {city && (
        <>
          <Model object={city} />
          <Figures />
        </>
      )}
    </>
  );
}
