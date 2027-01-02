import { Cache } from "./stream";
import {
  cityPoint,
  heading,
  stops,
  width,
  endStation,
  type Zone,
} from "./geography";

export type RegionalModel = "gardener" | "elder";
function socket(station: number, branch: number) {
  const point = cityPoint(station, 0, branch);
  const tangent = cityPoint(station + 0.01, 0, branch)
    .sub(cityPoint(station - 0.01, 0, branch))
    .normalize();
  return {
    station,
    branch,
    point,
    tangent,
    halfWidth: width(station),
    heading: heading(station),
  };
}
function sockets(station: number) {
  return station > 407 && station < 457
    ? [-1, 1].map((side) => socket(station, side))
    : [socket(station, 0)];
}
export type Manifest = {
  id: Zone;
  root: [number, number, number];
  entry: ReturnType<typeof sockets>;
  exit: ReturnType<typeof sockets>;
  required: RegionalModel[];
  routes: string[];
  neighbors: string[];
  bounds: [number, number];
  audioZone: Zone;
};
export const manifests: Manifest[] = stops.map(([id, c, y], index) => ({
  id,
  root: [0, y, -c],
  bounds: [c - 16, index === stops.length - 1 ? endStation : c + 16],
  neighbors: [
    stops[index - 1]?.[0] ?? "ember-avenue",
    stops[index + 1]?.[0] ?? "royal-palace",
  ],
  routes:
    c >= 400 && c <= 464
      ? ["passage-a", "passage-b"]
      : [id === "return-passage" ? "return" : "main"],
  audioZone: id,
  entry: sockets(c - 16),
  exit: sockets(index === stops.length - 1 ? endStation : c + 16),
  required:
    id === "forgotten-realm"
      ? ["elder"]
      : c <= 368 && id !== "dragon-sanctuary"
        ? ["gardener"]
        : [],
}));

// One lease per consuming district. Keep a warm band behind the visitor for reversal.
export class Residency<T> {
  private cache = new Cache<T>();
  private leases = new Map<Zone, { release: () => void }[]>();
  private ready = new Map<RegionalModel, T>();
  private failures = new Set<RegionalModel>();
  private users = new Map<RegionalModel, number>();
  constructor(
    private load: (id: RegionalModel, signal: AbortSignal) => Promise<T>,
    private dispose: (model: T) => void,
  ) {}
  get(id: RegionalModel) {
    return this.ready.get(id);
  }
  get count() {
    return this.ready.size;
  }
  get failed() {
    return this.failures.size > 0;
  }
  private acquire(id: RegionalModel) {
    this.users.set(id, (this.users.get(id) ?? 0) + 1);
    const lease = this.cache.acquire(id, async (signal) => {
      try {
        const model = await this.load(id, signal);
        if (signal.aborted) this.dispose(model);
        else this.ready.set(id, model);
        return model;
      } catch (error) {
        if (!signal.aborted) this.failures.add(id);
        throw error;
      }
    });
    // The error state is surfaced by the frame loop, including speculative loads.
    void lease.promise.catch(() => {});
    return {
      release: () => {
        lease.release();
        const remaining = this.users.get(id)! - 1;
        this.users.set(id, remaining);
        if (remaining === 0) {
          const model = this.ready.get(id);
          if (model) this.dispose(model);
          this.ready.delete(id);
          this.failures.delete(id);
        }
      },
    };
  }
  update(station: number) {
    for (const manifest of manifests) {
      if (!manifest.required.length) continue;
      const distance = Math.abs(station + manifest.root[2]);
      const leases = this.leases.get(manifest.id);
      if (distance <= 96 && !leases)
        this.leases.set(
          manifest.id,
          manifest.required.map((id) => this.acquire(id)),
        );
    }
    // Transfer ownership before releasing distant leases, even after a fast jump.
    for (const manifest of manifests) {
      if (
        Math.abs(station + manifest.root[2]) > 128 &&
        this.leases.has(manifest.id)
      )
        this.release(manifest.id);
    }
  }
  // Sweep the requested interval so a burst cannot skip a dependency in either direction.
  constrain(from: number, to: number) {
    for (const manifest of manifests) {
      if (manifest.required.every((id) => this.ready.has(id))) continue;
      const center = -manifest.root[2];
      if (from < center && to > from)
        to = Math.min(to, Math.max(from, center - 48));
      if (from > center && to < from)
        to = Math.max(to, Math.min(from, center + 48));
    }
    return to;
  }
  private release(id: Zone) {
    this.leases.get(id)?.forEach((lease) => lease.release());
    this.leases.delete(id);
  }
  retry() {
    const failed = new Set(this.failures);
    for (const manifest of manifests)
      if (manifest.required.some((id) => failed.has(id)))
        this.release(manifest.id);
  }
  clear() {
    for (const id of this.leases.keys()) this.release(id);
  }
}
