// Temporary unpitched cavern ambience for activation and gain tests.
export function wind() {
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
  source.connect(filter).connect(master).connect(ctx.destination);
  source.start();
  return {
    resume: () => ctx.resume(),
    volume: (level: number) =>
      master.gain.setTargetAtTime(level * 0.35, ctx.currentTime, 0.16),
    close: () => ctx.close(),
  };
}
