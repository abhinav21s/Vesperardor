import { MathUtils as M, Vector3 } from "three";
// Station is horizontal distance along the city spine. The return curves around
// the lake and rises to a second terrace on the east side of the same palace.
export const stops = [
  ["marketplace", 112, 0],
  ["residential", 144, 0],
  ["recreation", 176, 0],
  ["artisans", 208, 0],
  ["gardens", 240, 2],
  ["transportation", 272, 4],
  ["dragon-sanctuary", 304, 7],
  ["ancient-temple", 336, 10],
  ["royal-palace", 368, 13],
  ["secret-chamber", 400, 9],
  ["forbidden-passages", 432, 5],
  ["forgotten-realm", 464, 1],
  ["return-passage", 496, 1],
] as const;
export type Zone = (typeof stops)[number][0];
export const turn = 504,
  radius = 20,
  straight = turn + Math.PI * radius,
  endStation = straight + 149;
export function level(s: number) {
  if (s >= turn) return 1 + 12 * M.clamp((s - straight) / 120, 0, 1);
  let y = 0;
  for (const [, center, h] of stops) {
    if (s < center - 22) break;
    if (s < center - 10) return M.lerp(y, h, (s - center + 22) / 12);
    y = h;
  }
  return y;
}
export const fork = (s: number) =>
  (M.smoothstep(s, 407, 423) - M.smoothstep(s, 441, 457)) * 6;
export const heading = (s: number) => M.clamp((s - turn) / radius, 0, Math.PI);
export function cityPoint(
  s: number,
  side: number,
  branch: number,
  target = new Vector3(),
) {
  const a = heading(s);
  const across = side + fork(s) * branch;
  return target.set(
    radius * (1 - Math.cos(a)) + across * Math.cos(a),
    level(s),
    -Math.min(s, turn) -
      radius * Math.sin(a) +
      Math.max(0, s - straight) +
      across * Math.sin(a),
  );
}
export function zone(s: number) {
  if (s < 96) return "ember-avenue";
  if (s > endStation - 13) return "royal-palace";
  return stops[Math.min(stops.length - 1, Math.floor((s - 96) / 32))][0];
}
export function width(s: number) {
  // Lateral excursions enter the home's sitting room and the royal council bay.
  return (
    1.4 +
    6.7 * (M.smoothstep(s, 139, 143) - M.smoothstep(s, 145, 149)) +
    5.8 * (M.smoothstep(s, 368, 371) - M.smoothstep(s, 372.4, 375.3)) +
    2.4 * M.smoothstep(s, endStation - 10, endStation)
  );
}
