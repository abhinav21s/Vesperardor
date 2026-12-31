export const districts = [
  {
    id: "entrance",
    bounds: [-165, -40, -70, 165, 115, 65],
    entry: "start",
    exit: "overlook",
    range: [0, 51],
  },
  {
    id: "ember-avenue",
    bounds: [-130, -40, -210, 130, 90, -38],
    entry: "overlook",
    exit: "end",
    range: [62, 110],
  },
] as const;
export type District = (typeof districts)[number];
export function validateDistricts(list: readonly District[]) {
  const ids = new Set<string>();
  list.forEach(({ id, bounds, entry }, i) => {
    if (
      ids.has(id) ||
      bounds.some(
        (n, j) => !Number.isFinite(n) || (j < 3 && n >= bounds[j + 3]),
      ) ||
      (i && list[i - 1].exit !== entry)
    )
      throw Error("Invalid district");
    ids.add(id);
  });
}
validateDistricts(districts);
export async function load(
  d: District,
  signal: AbortSignal,
): Promise<number[]> {
  const response = await fetch("/" + d.id + ".json", { signal });
  if (!response.ok) throw Error(d.id);
  const { id, stations } = await response.json();
  if (
    id !== d.id ||
    !Array.isArray(stations) ||
    stations.length !== (id === "entrance" ? 6 : 5) ||
    stations.some(
      (v, i) =>
        !Number.isFinite(v) ||
        v < d.range[0] ||
        v > d.range[1] ||
        (i && v <= stations[i - 1]),
    )
  )
    throw Error("Bad layout");
  return stations;
}
export class Cache<T> {
  private entries = new Map<
    string,
    { users: number; promise: Promise<T>; controller: AbortController }
  >();
  acquire(id: string, create: (signal: AbortSignal) => Promise<T>) {
    let entry = this.entries.get(id);
    if (!entry) {
      const controller = new AbortController();
      entry = { users: 0, controller, promise: create(controller.signal) };
      this.entries.set(id, entry);
    }
    const asset = entry;
    asset.users++;
    let released = false;
    return {
      promise: asset.promise,
      release: () => {
        if (released) return;
        released = true;
        if (!--asset.users) {
          asset.controller.abort();
          this.entries.delete(id);
        }
      },
    };
  }
}
