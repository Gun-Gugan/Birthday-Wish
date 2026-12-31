// Procedural antique music box / celesta melody (no external audio file needed)
let ctx = null;
let master = null;
let filter = null;
let timer = null;
let step = 0;
let muted = false;

const CHORDS = [
  [60, 64, 67], // C major
  [55, 59, 62], // G major
  [57, 60, 64], // A minor
  [53, 57, 60], // F major
];
const TUNE = [76, 79, 74, 71, 72, 76, 72, 69];

function playTone(midi, vol, at, dur = 2.6) {
  if (!ctx || !filter) return;
  const freq = 440 * 2 ** ((midi - 69) / 12);

  // Fundamental + soft crystalline overtone
  [
    { ratio: 1, gain: 1 },
    { ratio: 2, gain: 0.24 },
    { ratio: 3, gain: 0.06 },
  ].forEach(({ ratio, gain }) => {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = ratio === 1 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq * ratio, at);

    env.gain.setValueAtTime(0.0001, at);
    env.gain.linearRampToValueAtTime(vol * gain, at + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, at + dur / (ratio === 1 ? 1 : 1.55));

    osc.connect(env).connect(filter);
    osc.start(at);
    osc.stop(at + dur);
  });
}

function tick() {
  if (!ctx || ctx.state !== "running" || muted) return;
  const t = ctx.currentTime + 0.06;
  const chord = Math.floor(step / 6) % CHORDS.length;
  const pattern = [0, 1, 2, 1, 2, 1];

  playTone(CHORDS[chord][pattern[step % 6]], 0.072, t, 2.4);
  if (step % 3 === 0) {
    playTone(TUNE[Math.floor(step / 3) % TUNE.length], 0.095, t, 3.0);
  }
  if (step % 12 === 0) {
    // Gentle warm bass root
    playTone(CHORDS[chord][0] - 12, 0.048, t, 3.8);
  }
  step++;
}

export function startMusic() {
  if (ctx) {
    if (ctx.state === "suspended") ctx.resume();
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;

  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.85;

  filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 2400;
  filter.Q.value = 0.7;

  filter.connect(master).connect(ctx.destination);
  ctx.resume();

  tick();
  timer = setInterval(tick, 440);
}

export function toggleMusic() {
  if (!ctx) {
    startMusic();
    muted = false;
    return false;
  }
  muted = !muted;
  if (master && ctx) {
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(muted ? 0 : 0.85, now, 0.08);
  }
  if (!muted && ctx.state === "suspended") {
    ctx.resume();
  }
  return muted;
}

export function isMusicMuted() {
  return muted;
}
