// The Keeper's Lamp — sounds, all synthesized with WebAudio (no files, no network).
// A creak for the crank, a chirp for the gull, a spark for the flint, a chime for the lamp.

let ctx = null;
let muted = false;

function audio() {
  if (muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, dur, type, gain, when = 0, slideTo = 0) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo > 0) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noiseBurst(dur, gain) {
  const ac = audio();
  if (!ac) return;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const g = ac.createGain();
  g.gain.value = gain;
  const f = ac.createBiquadFilter();
  f.type = 'highpass';
  f.frequency.value = 2500;
  src.connect(f).connect(g).connect(ac.destination);
  src.start();
}

export const sfx = {
  setMuted(m) {
    muted = m;
  },
  click() {
    tone(660, 0.07, 'sine', 0.08);
  },
  step() {
    noiseBurst(0.05, 0.05);
  },
  creak() {
    tone(140, 0.5, 'sawtooth', 0.05, 0, 90);
    tone(210, 0.4, 'sawtooth', 0.03, 0.1, 120);
  },
  chirp() {
    tone(2400, 0.09, 'sine', 0.07, 0, 3100);
    tone(2600, 0.08, 'sine', 0.06, 0.12, 3300);
  },
  spark() {
    noiseBurst(0.18, 0.16);
    tone(1800, 0.12, 'square', 0.04, 0, 900);
  },
  chime() {
    tone(523, 0.5, 'sine', 0.09);
    tone(659, 0.5, 'sine', 0.09, 0.12);
    tone(784, 0.9, 'sine', 0.1, 0.24);
  },
};
