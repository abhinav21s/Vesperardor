import { MathUtils as M } from "three";
import { junction } from "./route";
export const duration = 30;
// Slower movement at the threshold and on reaching the terrace.
export function sequence(t: number) {
  const mix = (a: number, b: number) => M.smoothstep(t, a, b);
  const d = 20 * mix(0, 12) + 10 * mix(10, 17) + 34 * mix(16, duration);
  return {
    distance: Math.min(d, junction),
    approach: 1 - mix(0, 10),
    opening: mix(9.5, 13),
  };
}
