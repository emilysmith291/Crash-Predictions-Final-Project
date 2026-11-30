// Short synthesized "crash" sound (no audio file needed): a low thud plus a
// burst of filtered noise that decays like breaking glass/metal.
let ctx: AudioContext | null = null;

export function playCrash() {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx ??= new AC();
    if (ctx.state === "suspended") void ctx.resume();
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.value = 0.35;
    master.connect(ctx.destination);

    // Impact thud: a sine wave sweeping down in pitch.
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = "sine";
    thud.frequency.setValueAtTime(140, now);
    thud.frequency.exponentialRampToValueAtTime(40, now + 0.25);
    thudGain.gain.setValueAtTime(1, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    thud.connect(thudGain).connect(master);
    thud.start(now);
    thud.stop(now + 0.3);

    // Crunch/shatter: white noise through a band-pass filter, fading out.
    const duration = 0.6;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(3000, now);
    filter.frequency.exponentialRampToValueAtTime(800, now + duration);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.8, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter).connect(noiseGain).connect(master);
    noise.start(now);
  } catch {
    // Sound is a nice-to-have; never block the prediction.
  }
}
