import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
export function Fire({ stations }: { stations: number[] }) {
  const mesh = useRef<T.InstancedMesh>(null!);
  const dummy = useMemo(() => new T.Object3D(), []);
  const shape = useMemo(
    () =>
      new T.LatheGeometry(
        [
          [0.01, 0],
          [0.27, 0.12],
          [0.32, 0.34],
          [0.17, 0.62],
          [0.13, 0.86],
          [0.006, 1.24],
        ].map(([x, y]) => new T.Vector2(x, y)),
        10,
      ),
    [],
  );
  useFrame(({ clock }) => {
    let i = 0;
    for (const s of [-1, 1])
      for (const z of stations)
        for (const a of [-1, 0, 1]) {
          const t = clock.elapsedTime * 5 + i * 27;
          dummy.position.set(s * 5.14 + a * 0.19, 22.49, z);
          dummy.scale.set(
            0.86,
            a ? 0.55 + 0.16 * Math.cos(t) : 0.96 + 0.22 * Math.sin(t),
            0.87,
          );
          dummy.rotation.z = 0.16 * Math.sin(t * 0.74) + a * 0.12;
          dummy.updateMatrix();
          mesh.current.setMatrixAt(i++, dummy.matrix);
        }
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh
      ref={mesh}
      args={[shape, undefined, stations.length * 6]}
      frustumCulled={false}
    >
      <meshBasicMaterial color="#ffae43" toneMapped={false} />
    </instancedMesh>
  );
}
export function Cloth({ stations }: { stations: number[] }) {
  const g = useMemo(() => new T.BoxGeometry(0.045, 3.8, 2, 1, 20, 6), []);
  const base = useMemo(() => g.attributes.position.array.slice(), [g]);
  useFrame(({ clock, camera }) => {
    if (camera.position.z > -28) return;
    const attr = g.attributes.position;
    for (let i = 0; i < attr.count; i++) {
      const y = base[3 * i + 1],
        z = base[3 * i + 2];
      attr.setX(
        i,
        base[3 * i] +
          (1.9 - y) *
            0.064 *
            Math.sin(y * 2 + z * 1.5 + clock.elapsedTime * 1.8),
      );
    }
    attr.needsUpdate = true;
    g.computeVertexNormals();
  });
  return (
    <>
      {stations.flatMap((z) =>
        [-1, 1].map((s) => (
          <mesh
            key={s * z}
            castShadow
            position={[s * 7.75, 5, -z]}
            geometry={g}
          >
            <meshStandardMaterial
              color={s < 0 ? "#9a352b" : "#873149"}
              roughness={0.88}
            />
          </mesh>
        )),
      )}
    </>
  );
}
export function Sky() {
  return (
    <mesh position={[0, 10, 0]}>
      <sphereGeometry args={[228, 48, 24]} />
      <shaderMaterial
        side={T.BackSide}
        depthWrite={false}
        vertexShader={`varying vec3 dir;
 void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
        fragmentShader={`varying vec3 dir;
 void main(){
 vec3 p=normalize(dir);
 float d=distance(p,normalize(vec3(-.73,.13,-.58)));
 vec3 c=mix(vec3(1.1,.38,.16),vec3(.095,.07,.16),smoothstep(-.09,.55,p.y));
 c+=vec3(1.,.51,.18)*(.06/(.04+d*d)+3.*(1.-smoothstep(.036,.04,d)));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}
      />
    </mesh>
  );
}
