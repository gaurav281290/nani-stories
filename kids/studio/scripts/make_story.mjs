#!/usr/bin/env node
// Nani's Story Garden episode maker:
// episode.json -> per language: Kokoro voice per scene -> whisper.cpp (multilingual small) word timings
// -> original music + sfx -> Remotion cartoon render -> mp4 + thumbnail + contact sheet.
//
// Usage: node kids/studio/scripts/make_story.mjs kids/episodes/<slug>/episode.json [--lang en|hi] [--still 120]
//
// episode.json: { slug, format: "long"|"short", title:{en,hi}, voice:{en,hi}, speed:{en,hi},
//   scenes: [ { text:{en,hi}, minSec?, bg, mood, cam, actors, props, card?:{en,hi}, count? } ], ... }
// Writes renders.<lang> = { file, thumb, sheet, status } back into episode.json.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import { speak, writeWav } from "./tts.mjs";
import { drum, music, plop, ting } from "./sound.mjs";

const STUDIO = path.resolve(import.meta.dirname, "..");
const KIDS = path.resolve(STUDIO, "..");
const WHISPER = path.resolve(KIDS, "../studio/whisper.cpp/main"); // read-only reuse of the AiLeap build
const MODEL = path.join(KIDS, "models/ggml-small.bin");
const REMOTION = path.join(STUDIO, "node_modules/.bin/remotion");
const PY_TTS = path.join(KIDS, ".venv-tts/bin/python");
const HUMAN = path.join(STUDIO, "scripts/human_voice.py");
const VOICE_CACHE = path.join(KIDS, "cache/voice");
const FPS = 30;
const GAP_SEC = 0.45; // calm pause between scenes for small children

const ff = (args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });
const letters = (t) => t.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "");

function whisperWords(wav16, lang, outBase) {
  execFileSync(WHISPER, ["-m", MODEL, "-l", lang, "-ml", "1", "-sow", "-oj", "-of", outBase, "-f", wav16, "-t", "4"], { stdio: "ignore" });
  const j = JSON.parse(fs.readFileSync(outBase + ".json", "utf8"));
  return j.transcription
    .map((s) => ({ text: s.text.trim(), startMs: s.offsets.from, endMs: s.offsets.to }))
    .filter((w) => letters(w.text));
}

// similarity of what whisper hears in a clip vs the script line (0..1, character level)
function clipScore(file, text, lang) {
  const tmp = file + ".16k.wav";
  ff(["-i", file, "-ar", "16000", "-ac", "1", tmp]);
  const heard = execFileSync(WHISPER, ["-m", MODEL, "-l", lang, "-nt", "-f", tmp, "-t", "4"], { stdio: ["ignore", "pipe", "ignore"] }).toString();
  fs.rmSync(tmp);
  const num = (t) => t.replace(/\b(10|[0-9])\b/g, (d) => lang === "en"
    ? ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][+d]
    : ["शून्य", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ", "दस"][+d]);
  const a = letters(num(text)), b = letters(num(heard));
  if (!a.length) return 1;
  const prev = new Array(b.length + 1).fill(0).map((_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0]; prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmpv = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = tmpv;
    }
  }
  return Math.max(0, 1 - prev[b.length] / Math.max(a.length, b.length));
}

// human-like narration (Indic Parler-TTS), cached per line; returns Float32Array[] at 24 kHz
function humanVoices(texts, lang, log) {
  fs.mkdirSync(VOICE_CACHE, { recursive: true });
  const files = texts.map((t) => path.join(VOICE_CACHE, crypto.createHash("sha1").update(`v1|${lang}|${t}`).digest("hex").slice(0, 16) + ".wav"));
  const gen = (jobs) => {
    const jf = path.join(VOICE_CACHE, `jobs-${process.pid}.json`);
    fs.writeFileSync(jf, JSON.stringify(jobs));
    execFileSync(PY_TTS, ["-I", HUMAN, "--batch", jf], { stdio: ["ignore", "ignore", "ignore"] });
    fs.rmSync(jf);
  };
  const todo = texts.map((text, i) => ({ lang, text, out: files[i], seed: 0 })).filter((j) => !fs.existsSync(j.out));
  if (todo.length) { log(`human voice: generating ${todo.length} lines`); gen(todo); }
  // quality gate: whisper must hear (nearly) the script; otherwise retry with another seed, keep the best take
  const minScore = lang === "en" ? 0.8 : 0.6;
  const qaFile = path.join(VOICE_CACHE, process.env.VOICE_SHARD ? `qa-part-${process.env.VOICE_SHARD}.json` : "qa.json");
  const qa = {}; // cloud: voice lines may be made on several computers, each leaving its own qa-part-N.json
  for (const f of fs.readdirSync(VOICE_CACHE).filter((f) => /^qa.*\.json$/.test(f))) Object.assign(qa, JSON.parse(fs.readFileSync(path.join(VOICE_CACHE, f), "utf8")));
  texts.forEach((text, i) => {
    const key = path.basename(files[i]);
    if (qa[key] && (qa[key].score >= minScore || qa[key].done)) return; // done: retakes already tried (maybe on another computer)
    let best = { score: clipScore(files[i], text, lang), seed: 0 };
    for (let seed = 1; seed <= 3 && best.score < minScore; seed++) {
      const tmp = files[i].replace(/\.wav$/, `.s${seed}.wav`);
      gen([{ lang, text, out: tmp, seed }]);
      const sc = clipScore(tmp, text, lang);
      log(`  line ${i + 1}: retake ${seed} score ${sc.toFixed(2)} (was ${best.score.toFixed(2)})`);
      if (sc > best.score) { fs.renameSync(tmp, files[i]); best = { score: sc, seed }; } else fs.rmSync(tmp);
    }
    qa[key] = { ...best, text, done: true };
    if (best.score < minScore) log(`  WARNING line ${i + 1} still unclear (score ${best.score.toFixed(2)}): ${text}`);
  });
  fs.writeFileSync(qaFile, JSON.stringify(qa, null, 1));
  const trim = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5";
  return files.map((f) => {
    const buf = execFileSync("ffmpeg", ["-loglevel", "error", "-i", f, "-af", trim, "-ar", "24000", "-ac", "1", "-f", "f32le", "-"], { maxBuffer: 1 << 30 });
    return new Float32Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length));
  });
}

async function makeLang(ep, epDir, lang, log, stillFrame, engine = "kokoro") {
  const portrait = ep.format === "short";
  const job = path.join(epDir, lang, "job");
  fs.rmSync(job, { recursive: true, force: true });
  fs.mkdirSync(job, { recursive: true });
  const voice = ep.voice?.[lang] || (lang === "hi" ? "hf_alpha" : "af_heart");
  const speed = ep.speed?.[lang] || 0.9;

  // 1. voice per scene (padded to minSec), joined with calm gaps
  const parts = [];
  let rate = 24000;
  const human = engine === "human" ? humanVoices(ep.scenes.map((s) => s.text[lang]), lang, log) : null;
  for (const [si, s] of ep.scenes.entries()) {
    let audio;
    if (human) audio = human[si];
    else { const r = await speak(s.text[lang], { lang, voice, speed }); audio = r.audio; rate = r.rate; }
    // drum hits that follow the spoken line: beatsEnd = seconds after the speech ends -> beats (seconds from scene start)
    let need = s.minSec || 0;
    for (const p of s.props || []) if (p.beatsEnd) {
      p.beats = [...(p.beats || []), ...p.beatsEnd.map((b) => Math.round((audio.length / rate + b) * 100) / 100)];
      need = Math.max(need, p.beats.at(-1) + 0.7);
    }
    const minLen = Math.round(need * rate);
    const padded = new Float32Array(Math.max(audio.length, minLen));
    padded.set(audio);
    padded.spoken = audio.length; // real speech, without the minSec silence (whisper invents words in silence)
    parts.push(padded);
  }
  const gap = Math.round(GAP_SEC * rate);
  const lead = Math.round(0.6 * rate);
  const total = lead + parts.reduce((n, p) => n + p.length + gap, 0);
  const all = new Float32Array(total);
  const times = [];
  let off = lead;
  for (const p of parts) { times.push({ start: off / rate, speechEnd: (off + p.spoken) / rate, dur: (p.length + gap) / rate }); all.set(p, off); off += p.length + gap; }
  times[0].dur += times[0].start; times[0].start = 0;
  writeWav(path.join(job, "voice.wav"), all, rate);
  const audioSec = total / rate;
  log(`voice ${audioSec.toFixed(1)}s (${human ? "human/indic-parler" : voice}), ${ep.scenes.length} scenes`);

  // 1b. lip sync: per-frame mouth opening from the voice loudness (0..1)
  const spf = rate / FPS, nFrames = Math.ceil(total / spf);
  const env = new Float32Array(nFrames);
  for (let f = 0; f < nFrames; f++) {
    let sum = 0; const a = Math.floor(f * spf), b = Math.min(total, Math.floor((f + 1) * spf));
    for (let k = a; k < b; k++) sum += all[k] * all[k];
    env[f] = Math.sqrt(sum / Math.max(1, b - a));
  }
  const sorted = [...env].sort((x, y) => x - y);
  const ref = sorted[Math.floor(sorted.length * 0.95)] || 1;
  const mouth = [];
  let prev = 0;
  for (let f = 0; f < nFrames; f++) {
    let m = Math.min(1, env[f] / ref);
    m = m < 0.12 ? 0 : (m - 0.12) / 0.88;
    m = m > prev ? prev + (m - prev) * 0.8 : prev + (m - prev) * 0.5; // quick open, softer close
    prev = m; mouth.push(Math.round(m * 100) / 100);
  }

  // 2. word timings: script words mapped onto the letters whisper heard in each scene's window
  ff(["-i", path.join(job, "voice.wav"), "-ar", "16000", "-ac", "1", path.join(job, "voice16k.wav")]);
  // whisper each scene's speech on its own (long tracks make whisper skip text), then shift to the timeline
  const heard = [];
  ep.scenes.forEach((s, i) => {
    const a = Math.max(0, (i === 0 ? lead / rate : times[i].start) - 0.15), b = times[i].speechEnd + 0.2;
    const seg = path.join(job, `seg${i}.wav`);
    ff(["-ss", a.toFixed(3), "-to", b.toFixed(3), "-i", path.join(job, "voice16k.wav"), seg]);
    for (const w of whisperWords(seg, lang, path.join(job, `whisper${i}`))) heard.push({ ...w, scene: i, startMs: w.startMs + a * 1000, endMs: w.endMs + a * 1000 });
  });
  const words = [];
  ep.scenes.forEach((s, i) => {
    const t0 = (i === 0 ? lead / rate : times[i].start) * 1000;
    const t1 = times[i].speechEnd * 1000;
    const timeline = [];
    let lastEnd = t0;
    const inScene = (ms) => Math.min(Math.max(ms, t0), t1);
    for (const h0 of heard) {
      if (h0.scene !== i) continue;
      const startMs = Math.max(inScene(h0.startMs), lastEnd), h = { ...h0, startMs, endMs: Math.max(inScene(h0.endMs), startMs) };
      const mid = (h0.startMs + h0.endMs) / 2;
      if (mid < t0 - 100 || mid >= t1 + GAP_SEC * 500) continue;
      const n = letters(h.text).length;
      for (let k = 0; k < n; k++) timeline.push(h.startMs + ((h.endMs - h.startMs) * k) / n);
      lastEnd = h.endMs;
    }
    if (timeline.length < 2) { timeline.length = 0; timeline.push(t0); lastEnd = t1; }
    timeline.push(Math.min(Math.max(lastEnd, timeline.at(-1)), t1 + 200));
    const at = (frac) => {
      const x = Math.min(Math.max(frac, 0), 1) * (timeline.length - 1);
      const lo = Math.floor(x), hi = Math.min(lo + 1, timeline.length - 1);
      return timeline[lo] + (timeline[hi] - timeline[lo]) * (x - lo);
    };
    const toks = s.text[lang].split(/\s+/).filter(Boolean);
    const tot = toks.reduce((n, w) => n + Math.max(letters(w).length, 1), 0);
    let done = 0;
    for (const w of toks) {
      const n = Math.max(letters(w).length, 1);
      words.push({ text: w, startMs: Math.round(at(done / tot)), endMs: Math.round(at((done + n) / tot)), end: /[.!?,;:।]$/.test(w) });
      done += n;
    }
    if (words.length) words.at(-1).end = true;
  });

  // 3. sound: original music + sfx
  music(path.join(job, "music.wav"), audioSec + 1, ep.musicSeed || 7);
  plop(path.join(job, "plop.wav"));
  ting(path.join(job, "ting.wav"));
  drum(path.join(job, "drum.wav"));

  // 4. scenes -> frames
  const scenes = ep.scenes.map((s, i) => {
    const startFrame = Math.round(times[i].start * FPS);
    const endFrame = i === ep.scenes.length - 1 ? Math.ceil((audioSec + 1) * FPS) : Math.round((times[i].start + times[i].dur) * FPS);
    const { text, minSec, card, ...vis } = s;
    return { ...vis, card: card?.[lang], startFrame, durationInFrames: endFrame - startFrame };
  });
  const durationInFrames = scenes.at(-1).startFrame + scenes.at(-1).durationInFrames;
  const props = {
    aspect: portrait ? "9:16" : "16:9", fps: FPS, durationInFrames, audio: "voice.wav", music: "music.wav",
    title: ep.title[lang], channel: lang === "hi" ? "नानी की कहानियाँ" : "Nani's Story Garden", lang, scenes, words, mouth,
  };
  const propsFile = path.join(job, "props.json");
  fs.writeFileSync(propsFile, JSON.stringify(props, null, 1));

  // English subtitle track for non-English renders: each scene's English line over that scene's speech
  if (lang !== "en" && ep.scenes.every((s) => s.text.en)) {
    const ts = (sec) => { const ms = Math.round(sec * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s2 = Math.floor(ms / 1000) % 60;
      return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s2).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`; };
    const cues = [];
    ep.scenes.forEach((s, i) => {
      const t0 = i === 0 ? lead / rate : times[i].start, t1 = times[i].speechEnd;
      const sents = s.text.en.match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g).map((x) => x.trim()).filter(Boolean);
      const tot = sents.reduce((n, x) => n + x.length, 0);
      let acc = 0;
      for (const x of sents) { const a = t0 + (t1 - t0) * acc / tot; acc += x.length; cues.push([a, t0 + (t1 - t0) * acc / tot + 0.25, x]); }
    });
    for (let k = 0; k < cues.length - 1; k++) cues[k][1] = Math.min(cues[k][1], cues[k + 1][0] - 0.05);
    const srt = cues.map(([a, b, x], k) => `${k + 1}\n${ts(a)} --> ${ts(b)}\n${x}\n`).join("\n");
    fs.writeFileSync(path.join(epDir, lang, `${ep.slug}-${lang}.en.srt`), srt);
    log(`english subtitles ${cues.length} cues`);
  }

  if (stillFrame != null) {
    const png = path.join(epDir, lang, `still-${stillFrame}.png`);
    execFileSync(REMOTION, ["still", "src/index.ts", "NaniStory", png, `--props=${propsFile}`, `--public-dir=${job}`, `--frame=${stillFrame}`, "--log=error"], { cwd: STUDIO, stdio: "inherit" });
    log(`still ${png}`);
    return { still: png };
  }

  const dest = path.join(epDir, lang, `${ep.slug}-${lang}.mp4`);
  execFileSync(REMOTION, ["render", "src/index.ts", "NaniStory", dest, `--props=${propsFile}`, `--public-dir=${job}`,
    "--concurrency=2", "--crf=20", "--log=error"], { cwd: STUDIO, stdio: "inherit" });

  // thumbnail
  const thumb = path.join(epDir, lang, "thumb.png");
  const tprops = path.join(job, "thumb.json");
  if (ep.thumbFrom != null) {
    // automatic episodes (kids/pipeline/compose.py): a clean frame of one scene (no captions, no card) + the big title
    const sc = scenes[ep.thumbFrom];
    const clean = path.join(job, "thumbprops.json");
    fs.writeFileSync(clean, JSON.stringify({ ...props, words: [], aspect: "16:9", scenes: props.scenes.map((x) => ({ ...x, card: undefined, cam: undefined })) }));
    execFileSync(REMOTION, ["still", "src/index.ts", "NaniStory", path.join(job, "thumbsrc.png"), `--props=${clean}`, `--public-dir=${job}`,
      `--frame=${sc.startFrame + Math.round(sc.durationInFrames * 0.6)}`, "--log=error"], { cwd: STUDIO, stdio: "inherit" });
    fs.writeFileSync(tprops, JSON.stringify({ title: ep.thumbTitle?.[lang] || ep.title[lang], lang, image: "thumbsrc.png" }));
    execFileSync(REMOTION, ["still", "src/index.ts", "FrameThumb", thumb, `--props=${tprops}`, `--public-dir=${job}`, "--log=error"], { cwd: STUDIO, stdio: "inherit" });
  } else {
  fs.writeFileSync(tprops, JSON.stringify({ title: ep.thumbTitle?.[lang] || ep.title[lang], lang, scene: ep.thumbScene || "crow" }));
  execFileSync(REMOTION, ["still", "src/index.ts", "Thumb", thumb, `--props=${tprops}`, "--log=error"], { cwd: STUDIO, stdio: "inherit" });
  }

  // contact sheet: one frame from each scene for a visual check
  const frames = [];
  scenes.forEach((sc, i) => {
    const f = path.join(job, `frame${i}.jpg`);
    ff(["-ss", ((sc.startFrame + sc.durationInFrames * 0.6) / FPS).toFixed(2), "-i", dest, "-frames:v", "1", "-vf", `scale=${portrait ? 270 : 480}:-1`, f]);
    frames.push(f);
  });
  const cols = portrait ? 6 : 4, Wc = portrait ? 270 : 480, Hc = portrait ? 480 : 270;
  const sheet = path.join(epDir, lang, "sheet.jpg");
  ff([...frames.flatMap((f) => ["-i", f]), "-filter_complex",
    `${frames.map((_, i) => `[${i}:v]`).join("")}xstack=inputs=${frames.length}:layout=${frames.map((_, i) => `${(i % cols) * Wc}_${Math.floor(i / cols) * Hc}`).join("|")}:fill=black`, sheet]);
  log(`done ${dest} ${(fs.statSync(dest).size / 1e6).toFixed(1)} MB, ${audioSec.toFixed(0)}s`);
  return { file: dest, thumb, sheet, seconds: Math.round(audioSec) };
}

const epPath = path.resolve(process.argv[2]);
const arg = (k) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : null);
const ep = JSON.parse(fs.readFileSync(epPath, "utf8"));
const epDir = path.dirname(epPath);
const langs = arg("--lang") ? [arg("--lang")] : ep.langs || ["hi"]; // channel is Hindi-only with English subtitles
const still = arg("--still") != null ? Number(arg("--still")) : null;
const engine = arg("--voice") || ep.engine || "human"; // default: Indic Parler-TTS human-like voice; "kokoro" = fast fallback
ep.renders ||= {};
// cloud: --voice-only I/N makes (and quality-checks) only every N-th voice line starting at I, then stops
if (arg("--voice-only")) {
  const [i, n] = arg("--voice-only").split("/").map(Number);
  for (const lang of langs) {
    const texts = ep.scenes.map((s) => s.text[lang]).filter((_, k) => k % n === i);
    // the log also goes to cache/voice/log-part-I-<slug>.txt so the render computer can add it to render.log (voice warnings count in the checks)
    const vlog = path.join(VOICE_CACHE, `log-part-${i}-${ep.slug}.txt`);
    fs.mkdirSync(VOICE_CACHE, { recursive: true });
    const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${ep.slug}/${lang}: ${m}`; console.log(line); fs.appendFileSync(vlog, line + "\n"); };
    if (texts.length) humanVoices(texts, lang, log);
  }
  process.exit(0);
}
for (const lang of langs) {
  fs.mkdirSync(path.join(epDir, lang), { recursive: true });
  const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${ep.slug}/${lang}: ${m}`; console.log(line); fs.appendFileSync(path.join(epDir, "render.log"), line + "\n"); };
  try {
    const r = await makeLang(ep, epDir, lang, log, still, engine);
    if (still == null) ep.renders[lang] = { ...ep.renders[lang], ...r, status: "rendered" };
  } catch (e) {
    ep.renders[lang] = { ...ep.renders[lang], status: "render_failed", error: String(e?.message || e).slice(0, 400) };
    log(`FAILED ${ep.renders[lang].error}`);
  }
  if (still == null) fs.writeFileSync(epPath, JSON.stringify(ep, null, 2));
}
