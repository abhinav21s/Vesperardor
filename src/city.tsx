import { manifests } from "./residency";
import { LakeAir } from "./lake";
import { useState, useMemo, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { type Cast, dressed } from "./cast";
import { type Travel } from "./route";
import { stops, cityPoint } from "./geography";
import { shelves } from "./geology";
import { terraces } from "./terraces";
import { buildZone, type Resident } from "./districts";
import { Fire } from "./fire";

const { sin, cos } = Math;
function Occupant({
  pose,
  cast,
  index,
  job,
}: {
  pose: Resident;
  cast: Cast;
  index: number;
  job: (typeof stops)[number][0];
}) {
  const [kind, x, z, yaw, size, y = 0] = pose;
  const person = kind === "weaver" || kind === "gardener";
  const flying = kind === "aetherwing";
  const source = cast[kind];
  const model = useMemo(() => {
    if (!source) throw Error("Missing regional model " + kind);
    const obj = person
      ? dressed(
          source,
          [0x99734c, 0x406685, 0xb14536, 0x633461][index % 4],
          index % 3 === 1,
        )
      : clone(source);
    obj.getObjectByName("saddle")?.clear();
    obj.traverse((b) => {
      if (b instanceof T.Bone) b.rotation.set(0, 0, 0);
    });
    obj.visible = true;
    obj.rotation.set(0, yaw, 0);
    obj.scale.setScalar(size);
    return obj;
  }, [source, kind, person, index, size, yaw]);
  useEffect(
    () => () =>
      model.traverse((o) => {
        if (o instanceof T.SkinnedMesh) {
          o.skeleton.dispose();
          if (person) o.geometry.dispose();
        }
      }),
    [model, person],
  );
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + index * 2.49 + z;
    model.position.set(x, y, z);
    if (person) {
      const drumming = job === "recreation" && y > 1;
      const harvesting = job === "gardens";
      const working = job === "artisans" || job === "marketplace";
      const lean = harvesting
        ? 0.35 + 0.31 * cos(t)
        : working
          ? 0.18 + 0.12 * cos(t * 1.23)
          : 0.06 + 0.065 * cos(t);
      model
        .getObjectByName("chest")!
        .rotation.set(lean, 0.19 * sin(t * 0.81), 0);
      for (const s of [-1, 1]) {
        const arm = model.getObjectByName("arm" + s)!;
        arm.rotation.x = drumming
          ? -0.91 + s * 0.46 * sin(t * 6.6)
          : working
            ? -0.94 + 0.41 * sin(t * 2.03 + s)
            : harvesting
              ? -0.47 - 0.28 * cos(t + s)
              : -0.17 + 0.15 * sin(t * 0.91 + s);
        arm.rotation.z = 0.12 * s;
      }
    } else {
      model.getObjectByName("tail")!.rotation.y = 0.26 * sin(t);
      model.getObjectByName("neck")!.rotation.x = 0.14 * sin(t * 0.71);
      if (kind === "elder") {
        model.getObjectByName("neck")!.rotation.x =
          0.43 + 0.055 * sin(t * 0.44);
        model.getObjectByName("tail")!.rotation.y =
          0.36 + 0.045 * cos(t * 0.41);
        for (const s of [-1, 1]) {
          model.getObjectByName("mantle" + s)!.rotation.z =
            s * (0.08 + 0.038 * sin(t * 0.77));
          for (const f of [-1, 1])
            model.getObjectByName("haunch" + s + "f" + f)!.rotation.x =
              -f * 0.95;
        }
      }
      if (flying) {
        model.position.set(
          x + 10 * sin(t * 0.32),
          y + 1.5 * cos(t * 0.64),
          z + 8 * cos(t * 0.32),
        );
        model.rotation.y = t * 0.32 + Math.PI / 2;
        model.rotation.z = 0.25 * sin(t * 0.32);
        for (const s of [-1, 1]) {
          model.getObjectByName("wing" + s)!.rotation.z =
            s * (0.22 + 0.47 * sin(t * 2.25));
          for (const f of [-1, 1])
            model.getObjectByName("haunch" + s + "f" + f)!.rotation.x = 1.14;
        }
      }
    }
  });
  return <primitive object={model} />;
}

function Static({ object }: { object: T.Group }) {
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

function District({
  stop,
  root,
  cast,
  near,
}: {
  stop: (typeof stops)[number];
  root: [number, number, number];
  cast: Cast;
  near: boolean;
}) {
  const [id, c] = stop;
  const { object, residents, fires } = useMemo(() => buildZone(id), [id]);
  const wall = useMemo(() => {
    const cliff = near ? cast.cliff : cast.distant;
    if (c === 496)
      return shelves(cliff, [
        [-27, -14, -10, 29, 49, 57, 0.17, 0.08],
        [64, -15, -19, 27, 61, 57, -0.13, 0.06],
        [7, -13, -53, 74, 62, 27, 0.1, 0.06],
        [10, 23, -44, 28, 18, 14, 0, 0],
        [59, -14, -43, 31, 53, 31, 0.2, 0],
        [48, -9, -47, 38, 39, 21, -0.25, 0.15],
        [11, 35, -22, 112, 22, 91, 0.08, 0.12],
      ]);
    if (c === 432) return shelves(cliff, [[0, -6, 0, 4.85, 14, 23, 0, 0]]);
    if (c === 464)
      return shelves(cliff, [
        [-28, -11, 0, 31, 59, 46, 0.12, 0.14],
        [65, -8, -8, 29, 70, 46, 0.18, -0.13],
      ]);
    const a = c * 0.079;
    return shelves(cliff, [
      [-35, -13, 2, 26, 65 + 13 * sin(a), 44, 0.21, 0.05],
      [
        c > 380 ? 23 : c >= 272 ? 72 : 38,
        -14,
        -3,
        c > 380 ? 14 : 29,
        62 + 10 * cos(a),
        48,
        -0.12,
        -0.03,
      ],
      [2, 40 + 9 * sin(a), 0, 97, 31, 61, -0.12, 0.11 * cos(a)],
    ]);
  }, [cast, c, near]);
  useEffect(
    () => () => {
      wall.dispose();
    },
    [wall],
  );
  return (
    <group name={"district:" + id} position={root}>
      <Static object={object} />
      <primitive object={wall} />
      {near &&
        residents.map((pose, i) => (
          <Occupant job={id} key={i} cast={cast} pose={pose} index={i + c} />
        ))}
      {fires.length > 0 && <Fire sites={fires} />}
    </group>
  );
}

function Water({
  x,
  y,
  z,
  w,
  d,
}: {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
}) {
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      mist: { value: new T.Color() },
      reach: { value: 90 },
    }),
    [],
  );
  useFrame(({ clock, scene }) => {
    const fog = scene.fog as T.Fog;
    uniforms.mist.value.copy(fog.color);
    uniforms.reach.value = fog.far;
    uniforms.time.value = clock.elapsedTime;
  });
  return (
    <mesh position={[x, y, z]} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[w, d, 50, 40]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={`uniform float time;varying vec2 v;void main(){
 vec3 p=position;v=p.xy;p.z=.016*sin(v.x*1.7+v.y+time)+.012*cos(v.y*4.-time);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`}
        fragmentShader={`uniform float reach;uniform vec3 mist;uniform float time;varying vec2 v;void main(){
 vec2 p=v*.65;float h=0.;
 for(int i=0;i<5;i++){
  p=mat2(1.55,.91,-.91,1.55)*p;
  h+=sin(p.y+sin(p.x+.51*time)+time*.83)*cos(p.x*.87-time*.3)*(.63/float(i+1));
 }
 float dist=gl_FragCoord.z/gl_FragCoord.w;
 vec3 c=mix(vec3(.004,.033,.048),vec3(.034,.23,.25),smoothstep(-.7,.9,h));
 c+=vec3(.23,.55,.52)*pow(max(0.,h),8.);
 gl_FragColor=vec4(mix(c,mist,smoothstep(5.,reach,dist)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}
      />
    </mesh>
  );
}
export function City({ travel, cast }: { travel: Travel; cast: Cast }) {
  const [sample, setSample] = useState(0);
  const doors = useRef<T.Group>(null!);
  const deck = useMemo(terraces, []);
  const vista = useMemo(
    () =>
      shelves(cast.distant, [
        [-54, -16, -61, 42, 76, 52, 0.2, -0.18],
        [53, -18, -64, 39, 77, 58, -0.22, 0.13],
        [1, 45, -63, 107, 23, 73, -0.23, 0.09],
        [-30, -18, -100, 24, 56, 32, 0.1, 0.06],
        [29, -18, -91, 18, 48, 38, 0.22, -0.18],
      ]),
    [cast],
  );
  useEffect(
    () => () => {
      vista.dispose();
    },
    [vista],
  );
  useFrame(() => {
    const s = travel.station;
    const q = Math.round(s / 10) * 10;
    if (q !== sample) setSample(q);
    doors.current.children.forEach((o, i) => {
      o.position.x =
        (i ? 1 : -1) * (1.22 + 2.6 * T.MathUtils.smoothstep(s, 377, 385));
    });
  });
  const pt = cityPoint(sample, 0, travel.branch);
  return (
    <group name="districts" visible={sample >= 30}>
      <Static object={deck} />
      {sample < 170 && <primitive object={vista} />}
      {manifests.map(({ root, id }, index) => {
        const dist = Math.hypot(pt.x, pt.z - root[2]);
        return (
          dist < 112 && (
            <District
              key={id}
              root={root}
              stop={stops[index]}
              cast={cast}
              near={dist < 37}
            />
          )
        );
      })}
      <group ref={doors} position={[0, 14, -386]}>
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh>
              <boxGeometry args={[2.44, 10, 0.42]} />
              <meshStandardMaterial color="#433744" />
            </mesh>
            {[1, 1.5, 2].map((r) => (
              <mesh
                key={r}
                position={[-s * 1.22, 0, 0.24]}
                rotation-z={s < 0 ? -Math.PI / 2 : Math.PI / 2}
              >
                <torusGeometry args={[r, 0.053, 8, 32, Math.PI]} />
                <meshStandardMaterial color="#cf9456" />
              </mesh>
            ))}
          </group>
        ))}
      </group>
      {sample >= 130 &&
        sample <= 340 &&
        [-1, 1].map((s) => (
          <Water key={s} x={s * 1.91} y={2.077} z={-240} w={0.54} d={19} />
        ))}
      {sample >= 450 && sample <= 570 && <LakeAir />}
      {sample > 370 && sample < 645 && (
        <Water x={16} y={0.26} z={-491} w={128} d={128} />
      )}
    </group>
  );
}
