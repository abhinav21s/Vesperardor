import { AnimationMixer, Group, MathUtils, Vector3 } from "three";

const stride = 1.2,
  radius = 1.4,
  run = 17,
  arc = Math.PI * radius;
export const lap = 2 * (run + arc);
export function lane(distance: number) {
  const u = MathUtils.euclideanModulo(distance, lap);
  const side = u < run + arc ? 1 : -1;
  const d = side === 1 ? u : u - run - arc;
  const angle = Math.max(0, d - run) / radius;
  return {
    x: 4.7 - side * radius * Math.cos(angle),
    z: -76.5 + side * (Math.min(d, run) - run / 2 + radius * Math.sin(angle)),
    yaw: angle + (side === 1 ? 0 : Math.PI),
  };
}
export function play(actor: Group, name: string) {
  const clip = actor.animations.find((a) => a.name === name);
  if (!clip) throw Error("Missing clip " + name);
  const mixer = new AnimationMixer(actor);
  mixer.clipAction(clip).play();
  return mixer;
}
export function mounted(beast: Group, rider: Group) {
  const seat = beast.getObjectByName("Seat")!;
  seat.add(rider);
  const gait = play(beast, "Walk"),
    ride = play(rider, "Ride");
  const legs = [-1, 1].flatMap((s) =>
    [-1, 1].map((f) => ({
      s,
      f,
      foot: beast.getObjectByName("Sole" + s + "_" + f)!,
      phase: (s > 0 ? 0.5 : 0) + (f > 0 ? 0.25 : 0),
    })),
  );
  const plant = (d: number, s: number, f: number) => {
    const { x, z, yaw } = lane(d);
    return new Vector3(s * 0.353, 0, f * 0.73)
      .applyAxisAngle(up, yaw)
      .add(new Vector3(x, 0, z));
  };
  const up = new Vector3(0, 1, 0);
  return {
    seat,
    update(t: number, route = true) {
      gait.setTime(t);
      ride.setTime(t);
      if (!route) return;
      const d = t * stride;
      const p = lane(d);
      beast.position.set(p.x, 0, p.z);
      beast.rotation.y = p.yaw;
      const bend = p.yaw - lane(d - 2.4).yaw;
      const tail = beast.getObjectByName("Caudal0")!;
      tail.rotation.y =
        -0.31 * Math.atan2(Math.sin(bend), Math.cos(bend)) +
        0.065 * Math.sin(6.28 * t);
      // Lock each sole to its mid-stance footprint, including on bends.
      for (const { s, f, foot, phase } of legs) {
        const u = MathUtils.euclideanModulo(t + phase, 1);
        const mid = d + (0.3125 - u) * stride;
        const anchor = plant(mid, s, f);
        let yaw = lane(mid).yaw;
        if (u > 0.625) {
          const k = MathUtils.smoothstep(u, 0.625, 1);
          anchor.lerp(plant(mid + stride, s, f), k);
          const turn = lane(mid + stride).yaw - yaw;
          yaw += k * Math.atan2(Math.sin(turn), Math.cos(turn));
        }
        anchor.sub(beast.position).applyAxisAngle(up, -p.yaw);
        foot.position.x = anchor.x;
        foot.position.z = anchor.z;
        const swing = Math.max(0, (u - 0.625) / 0.375);
        foot.position.y = 0.095 + 0.139 * Math.sin(Math.PI * swing) ** 2;
        foot.rotation.set(
          0.12 * Math.sin(2 * Math.PI * swing) * Math.sin(Math.PI * swing),
          Math.atan2(Math.sin(yaw - p.yaw), Math.cos(yaw - p.yaw)),
          0,
          "YXZ",
        );
      }
    },
    dispose() {
      seat.remove(rider);
      gait.stopAllAction();
      ride.stopAllAction();
      gait.uncacheRoot(beast);
      ride.uncacheRoot(rider);
    },
  };
}
