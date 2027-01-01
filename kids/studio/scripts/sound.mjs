// Original, procedurally synthesized music + sound effects (no samples, no third-party audio),
// so nothing here can trigger a Content ID claim.
import { writeWav } from "./tts.mjs";

const RATE = 44100;

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

function addNote(buf, t0, freq, dur, amp, { decay = 3, harm = 0.25 } = {}) {
  const i0 = Math.floor(t0 * RATE), n = Math.floor(dur * RATE);
  for (let i = 0; i < n && i0 + i < buf.length; i++) {
    const t = i / RATE;
    const env = Math.min(1, t * 200) * Math.exp(-decay * t);
    buf[i0 + i] += amp * env * (Math.sin(2 * Math.PI * freq * t) + harm * Math.sin(4 * Math.PI * freq * t) * Math.exp(-6 * t));
  }
}

const midi = (m) => 440 * 2 ** ((m - 69) / 12);

/** gentle marimba-style lullaby loop in C major pentatonic, `sec` long */
export function music(file, sec, seed = 7) {
  const buf = new Float32Array(Math.ceil(sec * RATE));
  const r = rng(seed);
  const bpm = 92, beat = 60 / bpm;
  const scale = [60, 62, 64, 67, 69, 72, 74, 76];
  const chords = [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59]]; // C Am F G
  // fixed 2-bar motif, varied per bar
  const motif = [0, 2, 4, 2, 3, 2, 1, 0];
  let idx = 4;
  for (let b = 0; b * beat < sec; b++) {
    const bar = Math.floor(b / 4), ch = chords[bar % 4];
    if (b % 4 === 0) for (const m of ch) addNote(buf, b * beat, midi(m), beat * 4, 0.05, { decay: 0.9, harm: 0.1 });
    if (b % 2 === 0) addNote(buf, b * beat, midi(ch[0] - 12), beat * 2, 0.08, { decay: 1.5, harm: 0.05 });
    for (let h = 0; h < 2; h++) {
      if (r() < 0.25) continue;
      const step = motif[(b * 2 + h) % motif.length] + (bar % 2 ? 1 : 0);
      idx = Math.max(0, Math.min(scale.length - 1, step + (r() < 0.2 ? 2 : 0)));
      addNote(buf, b * beat + h * beat / 2, midi(scale[idx]), beat * 1.5, 0.11, { decay: 4 });
    }
  }
  const fade = 2 * RATE;
  let peak = 0;
  for (const v of buf) peak = Math.max(peak, Math.abs(v));
  for (let i = 0; i < buf.length; i++) {
    const g = Math.min(1, i / fade, (buf.length - i) / fade);
    buf[i] = (buf[i] / (peak || 1)) * 0.8 * g;
  }
  writeWav(file, buf, RATE);
}

export function plop(file) {
  const n = Math.floor(0.25 * RATE), buf = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    const f = 250 + 900 * Math.exp(-t * 28);
    ph += (2 * Math.PI * f) / RATE;
    buf[i] = 0.8 * Math.sin(ph) * Math.exp(-t * 16) * Math.min(1, t * 400);
  }
  writeWav(file, buf, RATE);
}

export function ting(file) {
  const buf = new Float32Array(Math.floor(1.2 * RATE));
  addNote(buf, 0, 1760, 1.2, 0.35, { decay: 3.5, harm: 0.2 });
  addNote(buf, 0.08, 2637, 1.1, 0.25, { decay: 4, harm: 0.1 });
  writeWav(file, buf, RATE);
}

/** soft, deep village drum hit ("dham") */
export function drum(file) {
  const n = Math.floor(0.7 * RATE), buf = new Float32Array(n), r = rng(5);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    ph += (2 * Math.PI * (85 + 95 * Math.exp(-t * 30))) / RATE;
    const tap = (r() * 2 - 1) * 0.18 * Math.exp(-t * 90);
    buf[i] = (0.8 * Math.sin(ph) * Math.exp(-t * 8) + 0.22 * Math.sin(ph * 2.1) * Math.exp(-t * 14) + tap) * Math.min(1, t * 500) * Math.min(1, (n - i) / 800);
  }
  writeWav(file, buf, RATE);
}
