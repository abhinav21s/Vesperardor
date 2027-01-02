import { cityPoint, endStation, width, heading, zone, fork } from "./geography";
import { Vector3, LineCurve3, MathUtils as M } from "three";

class Causeway extends LineCurve3 {
  override getPointAt(u: number, target?: Vector3) {
    const p = super.getPointAt(u, target);
    p.y = 21.7 - 2.16 * M.clamp((p.z - 1.55) / 6.6, 0, 1);
    return p;
  }
}
export const bend = (u: number) =>
  1.85 * Math.sin(Math.PI * M.clamp(u, 0, 1)) ** 2;
class Descent extends LineCurve3 {
  override getPointAt(u: number, target?: Vector3) {
    const p = super.getPointAt(u, target);
    p.x = bend(u);
    return p;
  }
}
const nodes = {
  start: [0, 19.54, 22],
  threshold: [0, 21.7, -8],
  overlook: [0, 5.7, -38],
  west: [-5, 5.7, -38],
  east: [5, 5.7, -38],
  street: [0, 1.7, -58],
  end: [0, 1.7, -72],
} as const;
type NodeId = keyof typeof nodes;
function edge(from: NodeId, to: NodeId, axis: "x" | "y" = "y") {
  const Segment =
    from === "start" ? Causeway : from === "threshold" ? Descent : LineCurve3;
  const curve = new Segment(
    new Vector3(...nodes[from]),
    new Vector3(...nodes[to]),
  );
  return {
    from,
    to,
    axis,
    curve,
    length: from === "start" ? 30 : curve.v1.distanceTo(curve.v2),
  };
}
export const graph = [
  edge("start", "threshold"),
  edge("threshold", "overlook"),
  edge("overlook", "street"),
  edge("street", "end"),
  edge("west", "overlook", "x"),
  edge("overlook", "east", "x"),
];
export function validate(edges = graph) {
  if (new Set(edges).size !== edges.length) throw Error("Duplicate edge");
  const seen = new Set<NodeId>(["start"]);
  for (const e of edges)
    if (
      !Number.isFinite(e.length) ||
      e.length <= 0 ||
      !nodes[e.from] ||
      !nodes[e.to] ||
      edges.some(
        (other) =>
          other !== e &&
          e.axis === other.axis &&
          (e.from === other.from || e.to === other.to),
      )
    )
      throw Error("Invalid route");
  for (let i = 0; i < edges.length; i++)
    for (const { from, to } of edges)
      if (seen.has(from) || seen.has(to)) {
        seen.add(from);
        seen.add(to);
      }
  if (seen.size !== Object.keys(nodes).length)
    throw Error("Disconnected route");
}
validate();
export function gesture(
  x: number,
  y: number,
  shift = false,
  mode = 0,
  page = 800,
) {
  if (shift && !x) {
    x = y;
    y = 0;
  }
  const horizontal = Math.abs(x) > Math.abs(y);
  const pixels =
    (horizontal ? x : y) * (mode === 1 ? 16 : mode === 2 ? page : 1);
  return {
    horizontal,
    meters: Math.abs(pixels) < 0.5 ? 0 : M.clamp(pixels * 0.01, -4, 4),
  };
}
export const junction = graph[0].length + graph[1].length;
export const cityStart = graph
  .filter((e) => e.axis === "y")
  .reduce((a, b) => a + b.length, 0);
export const limit = cityStart + endStation - 72;
function ease(a: number, b: number, dt: number) {
  const v = M.damp(a, b, 12, dt);
  return Math.abs(b - v) < 0.001 ? b : v;
}

// Keep clear of the braziers, open gate jambs and moving mount lane.
// The terrace widens to the authored west/east endpoints.
export function halfWidth(d: number) {
  if (d > cityStart) return width(72 + d - cityStart);
  // Shelter the two side lanes between lamp brackets in the Crossing gallery.
  if (d >= 30 && d < 56)
    return (
      2.6 -
      0.24 * M.smoothstep(d, 30, 31) +
      0.24 * M.smoothstep(d, 53, 56) +
      2.1 * (M.smoothstep(d, 42, 45) - M.smoothstep(d, 47, 50))
    );
  const terrace = graph[4].length;
  return (
    2.6 +
    (terrace - 2.6) * M.smoothstep(d, junction - 6, junction - 2) -
    (terrace - 1.4) * M.smoothstep(d, junction + 2, junction + 20)
  );
}
export class Travel {
  distance = 0;
  branch = -1;
  bearing = 0;
  get station() {
    return this.distance - cityStart + 72;
  }
  get district() {
    return this.distance < junction ? "entrance" : zone(this.station);
  }
  goal = 0;
  side = 0;
  private lane = 0;
  private desiredLane = 0;
  height = 0;
  private desiredHeight = 0;
  yaw = 0;
  pitch = 0;
  private targetYaw = 0;
  private targetPitch = 0;
  ready = false;
  move({ horizontal, meters }: ReturnType<typeof gesture>) {
    if (horizontal && this.station >= 396 && this.station <= 407 && meters) {
      this.branch = Math.sign(meters);
    }
    if (horizontal) {
      this.desiredLane = M.clamp(
        this.desiredLane + meters / halfWidth(this.distance),
        -1,
        1,
      );
    } else this.goal = M.clamp(this.goal + meters, 0, this.ready ? limit : 20);
  }
  lift(meters: number) {
    this.desiredHeight = M.clamp(
      this.desiredHeight + meters * 0.25,
      -0.75,
      1.5,
    );
  }
  look(dx: number, dy: number) {
    this.targetYaw = M.clamp(this.targetYaw - dx * 0.004, -0.95, 0.95);
    this.targetPitch = M.clamp(this.targetPitch - dy * 0.004, -0.65, 0.8);
  }
  tick(dt: number, point: Vector3, safeGoal = this.goal) {
    // Even a burst of wheel events must sample the intervening gates and districts.
    const next = ease(this.distance, safeGoal, dt);
    this.distance = M.clamp(next, this.distance - 4, this.distance + 4);
    this.lane = ease(this.lane, this.desiredLane, dt);
    this.side = this.lane * halfWidth(this.distance);
    this.height = ease(this.height, this.desiredHeight, dt);
    this.yaw = ease(this.yaw, this.targetYaw, dt);
    this.pitch = ease(this.pitch, this.targetPitch, dt);
    const s = this.station;
    this.bearing =
      -heading(s) -
      Math.atan(((fork(s + 0.2) - fork(s - 0.2)) * this.branch) / 0.4);
    if (this.distance > cityStart) {
      cityPoint(s, this.side, this.branch, point);
      point.y += 1.7 + this.height;
      return point;
    }
    let d = this.distance;
    for (const e of graph) {
      if (e.axis !== "y") continue;
      if (d <= e.length + 1e-6) {
        e.curve.getPointAt(Math.min(1, d / e.length), point);
        if (e.from === "threshold") {
          const u = M.clamp(d / e.length, 0, 1);
          this.bearing =
            -Math.atan((bend(u + 0.02) - bend(u - 0.02)) / 1.2) *
            Math.sin(Math.PI * u) ** 0.5;
        }
        point.x += this.side;
        point.y += this.height;
        return point;
      }
      d -= e.length;
    }
    throw Error("Route overflow");
  }
}
export const opening = (s: number) => M.smootherstep(s, 16, 24);
