import { useMemo, useRef, useLayoutEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
export type Hearth = [number, number, number, number];
export function Fire({
  sites,
  fadeDistance = 0,
}: {
  sites: Hearth[];
  fadeDistance?: number;
}) {
  const ref = useRef<T.InstancedMesh>(null!);
  const uniforms = useMemo(
    () => ({ time: { value: 0 }, fadeDistance: { value: fadeDistance } }),
    [fadeDistance],
  );
  useLayoutEffect(() => {
    const obj = new T.Object3D();
    sites.forEach(([x, y, z, r], i) => {
      for (let j = 0; j < 3; j++) {
        obj.position.set(x, y + r * 0.62, z);
        obj.rotation.y = (j * Math.PI) / 3;
        obj.scale.set(r * 1.8, r * 1.9, r);
        obj.updateMatrix();
        ref.current.setMatrixAt(i * 3 + j, obj.matrix);
      }
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [sites]);
  useFrame(({ clock }) => {
    uniforms.time.value = clock.elapsedTime;
  });
  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, sites.length * 3]}
      frustumCulled={false}
    >
      <planeGeometry />
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={uniforms}
        side={T.DoubleSide}
        blending={T.AdditiveBlending}
        vertexShader={`varying vec2 v;varying float seed;
 void main(){v=uv;seed=float(gl_InstanceID)*17.3;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`}
        fragmentShader={`varying vec2 v; varying float seed;uniform float time;uniform float fadeDistance;
 float hash(vec2 p){return fract(sin(dot(p,vec2(53.38,37.14)))*14639.32);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 p=v-vec2(.5,.18); float t=time*1.75+seed;
 vec2 q=vec2(p.x*7.+seed,p.y*3.-t);
 float w=noise(q)*.56+noise(q*2.4)*.29+noise(q*5.)*.15;
 float h=p.y;float x=p.x+.26*h*sin(t*2.+h*9.)+.21*(w-.5);
 float f=1.-length(vec2(x*3.9,h*1.7))+(w-.6)*1.17;
 float a=smoothstep(.0,.5,f)*smoothstep(-.055,.04,h)*(1.-smoothstep(.59,.8,h));
 vec3 col=mix(vec3(.98,.115,.013),vec3(1.,.89,.39),smoothstep(.22,.88,f));
 float glow=.19*exp(-length(p-vec2(0,.16))*7.)*(1.-smoothstep(.32,.5,length(p-vec2(0,.16))));
 float fade=fadeDistance>0.?1.-smoothstep(.39*fadeDistance,fadeDistance,1./gl_FragCoord.w):1.;
 gl_FragColor=vec4(col,(a*.81+glow)*fade);
 }`}
      />
    </instancedMesh>
  );
}
