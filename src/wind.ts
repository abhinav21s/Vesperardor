import { MathUtils } from "three";
export function acoustics(d: number) {
  const shelter = MathUtils.smoothstep(d, 22, 37);
  const room = shelter * (1 - MathUtils.smoothstep(d, 54, 68));
  return {
    cutoff: 270 - 122 * shelter + 64 * room,
    reflection: 0.32 * room,
    level: 1 - 0.43 * shelter,
  };
}
// One continuous nonmusical wind source, with two damped early reflections.
export function wind(distance: () => number) {
  const ctx = new AudioContext();
  const master = ctx.createGain(),
    filter = ctx.createBiquadFilter(),
    source = ctx.createBufferSource();
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  source.buffer = buffer;
  source.loop = true;
  filter.frequency.value = 270;
  master.gain.value = 0;
  const air = ctx.createGain();
  source.connect(filter).connect(air).connect(master).connect(ctx.destination);
  const wet = ctx.createGain();
  wet.gain.value = 0;
  for (const ms of [47, 114]) {
    const delay = ctx.createDelay();
    delay.delayTime.value = ms / 1000;
    filter.connect(delay).connect(wet);
  }
  wet.connect(master);
  function update() {
    const mix = acoustics(distance());
    filter.frequency.setTargetAtTime(mix.cutoff, ctx.currentTime, 0.18);
    wet.gain.setTargetAtTime(mix.reflection, ctx.currentTime, 0.18);
    air.gain.setTargetAtTime(mix.level, ctx.currentTime, 0.18);
  }
  update();
  const timer = window.setInterval(update, 100);
  source.start();
  return {
    resume: () => ctx.resume(),
    volume: (level: number) =>
      master.gain.setTargetAtTime(level * 0.35, ctx.currentTime, 0.16),
    close: () => {
      clearInterval(timer);
      return ctx.close();
    },
  };
}
