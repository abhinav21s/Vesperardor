import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
export function Cloth({ stations }: { stations: number[] }) {
  const g = useMemo(() => new T.BoxGeometry(0.045, 3.8, 2, 1, 20, 6), []);
  const base = useMemo(() => g.attributes.position.array.slice(), [g]);
  useFrame(({ clock, camera }) => {
    if (camera.position.z > -28 || camera.position.z < -115) return;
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
      {stations.slice(0, 4).flatMap((z, i) =>
        [-1, 1]
          .filter((s) => (s > 0 ? i !== 1 : i !== 2))
          .map((s) => (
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
