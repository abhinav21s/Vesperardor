import { Vector3, LineCurve3, MathUtils as M } from "three";

const nodes = {
  start: [0, 5.7, 0],
  threshold: [0, 5.7, -30],
  overlook: [0, 5.7, -38],
  west: [-5, 5.7, -38],
  east: [5, 5.7, -38],
  street: [0, 1.7, -58],
  end: [0, 1.7, -72],
} as const;
type NodeId = keyof typeof nodes;
function edge(from: NodeId, to: NodeId, axis: "x" | "y" = "y") {
  const curve = new LineCurve3(
    new Vector3(...nodes[from]),
    new Vector3(...nodes[to]),
  );
  return { from, to, axis, curve, length: curve.getLength() };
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
const junction = graph[0].length + graph[1].length;
const limit = graph
  .filter((e) => e.axis === "y")
  .reduce((a, b) => a + b.length, 0);
function ease(a: number, b: number, dt: number) {
  const v = M.damp(a, b, 12, dt);
  return Math.abs(b - v) < 0.001 ? b : v;
}
// Each axis is a single reversible chain. Signed distance uniquely identifies
// the visited branch, including when reversing mid-gesture.
export class Travel {
  distance = 0;
  side = 0;
  goal = 0;
  offset = 0;
  ready = false;
  move({ horizontal, meters }: ReturnType<typeof gesture>) {
    if (!meters) return;
    if (horizontal) {
      if (!this.ready || Math.abs(this.distance - junction) > 2.1) return;
      this.goal = junction;
      this.offset = M.clamp(this.offset + meters, -5, 5);
    } else {
      this.offset = 0;
      this.goal = M.clamp(this.goal + meters, 0, this.ready ? limit : 20);
    }
  }
  tick(dt: number, point: Vector3) {
    if (!this.offset || this.distance === junction)
      this.side = ease(this.side, this.offset, dt);
    if (!this.side) this.distance = ease(this.distance, this.goal, dt);
    let d = this.side ? 5 + this.side : this.distance;
    for (const e of graph) {
      if (e.axis !== (this.side ? "x" : "y")) continue;
      if (d <= e.length + 1e-6)
        return e.curve.getPointAt(Math.min(1, d / e.length), point);
      d -= e.length;
    }
    throw Error("Route overflow");
  }
}
export const opening = (s: number) => M.smoothstep(s, 20, 28);
