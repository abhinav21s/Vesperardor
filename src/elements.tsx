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
 vec3 c=mix(vec3(.46,.36,.39),vec3(.065,.135,.26),smoothstep(-.09,.55,p.y));
 c+=vec3(.68,.57,.55)*(.025/(.12+d*d));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}
      />
    </mesh>
  );
}

// Small light-catching motes drift within the lantern bays on the world clock.
export function Dust({ reduced }: { reduced: boolean }) {
  const geometry = useMemo(() => {
    const g = new T.BufferGeometry(),
      pos = [];
    for (let i = 0; i < 270; i++) {
      const t = 2 + 26 * ((i * 0.618034) % 1);
      pos.push(
        1.1 + 3.36 * Math.sin(132 * i),
        20 - (t * 16) / 30 + 0.45 + 4.6 * ((i * 0.38177) % 1),
        -8 - t,
      );
    }
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    return g;
  }, []);
  const uniforms = useMemo(() => ({ seconds: { value: 0 } }), []);
  useFrame(({ clock }) => {
    uniforms.seconds.value = reduced ? 0 : clock.elapsedTime;
  });
  return (
    <points geometry={geometry}>
      <shaderMaterial
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={T.AdditiveBlending}
        vertexShader={`uniform float seconds;
varying float light;
void main(){
vec3 p=position;
p.x+=.19*sin(seconds*.27+p.z*8.);
p.y+=.28*sin(seconds*.42+p.x*23.);
vec4 eye=modelViewMatrix*vec4(p,1.);
light=smoothstep(1.,3.,-eye.z)*(1.-smoothstep(5.,12.,-eye.z))*(.13+.10*sin(p.y*14.+seconds*.4));
gl_Position=projectionMatrix*eye;gl_PointSize=clamp(12./max(1.,-eye.z),1.,3.);
}`}
        fragmentShader={`varying float light;
void main(){gl_FragColor=vec4(1.,.72,.43,light*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`}
      />
    </points>
  );
}
