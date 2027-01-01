import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";

// Water sheets fall from the ledge beyond the bend. Phase accelerates with
// distance below the lip so streaks stretch out towards the plunge pool.
export function LakeAir() {
  const uniforms = useMemo(() => ({ t: { value: 0 } }), []);
  const dust = useMemo(
    () =>
      Float32Array.from({ length: 1260 }, (_, i) => {
        const n = Math.sin(i * 97.48) * 428.63;
        return (n - Math.floor(n)) * [43, 21, 59][i % 3];
      }),
    [],
  );
  useFrame(({ clock }) => {
    uniforms.t.value = clock.elapsedTime;
  });
  return (
    <>
      <points position={[-7, 1, -516]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <shaderMaterial
          transparent
          depthWrite={false}
          uniforms={uniforms}
          vertexShader={`uniform float t;varying float f;
 void main(){vec3 p=position; p.y+=.44*sin(t*.55+p.x);p.x+=.36*cos(p.y+t*.33);
 vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
 gl_PointSize=clamp(47./-v.z,1.,5.);f=(.47+.28*sin(t+p.x))*(1.-smoothstep(24.,44.,-v.z));}`}
          fragmentShader={`varying float f;void main(){gl_FragColor=vec4(.72,1.,.93,f*(1.-smoothstep(.12,.5,length(gl_PointCoord-.5))));}`}
        />
      </points>
      {[-1, 0, 1].map((i) => (
        <mesh key={i} position={[10 + i * 4, 14, -536 + Math.abs(i)]}>
          <planeGeometry args={[4.35, 29, 20, 52]} />
          <shaderMaterial
            transparent
            depthWrite={false}
            uniforms={uniforms}
            vertexShader={`varying vec2 v;void main(){v=uv;vec3 p=position;p.z+=4.*sqrt(1.-v.y)+.35*sin(p.x*6.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`}
            fragmentShader={`uniform float t;varying vec2 v;void main(){
 float u=v.x+.023*cos(v.y*4.+t);float a=sqrt(1.01-v.y)-.32*t;
 float stream=sin(102.*u+1.4*sin(13.*a))+sin(43.*u+4.*a)+.6*cos(179.*u+15.*a);
 float opacity=smoothstep(.0,.24,min(u,1.-u))*(.45+.14*stream);
 gl_FragColor=vec4(.49,.82,.89,opacity);}`}
          />
        </mesh>
      ))}
      <pointLight
        position={[13, 5, -475]}
        color="#57eedd"
        intensity={440}
        distance={24}
      />
    </>
  );
}
