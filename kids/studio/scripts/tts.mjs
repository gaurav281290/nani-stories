// Kokoro TTS for English (kokoro-js built in) and Hindi (espeak-ng phonemes + Kokoro hf_/hm_ voices).
// Kokoro-82M is Apache-2.0; voices are free to use commercially.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { KokoroTTS } from "kokoro-js";
import { Tensor } from "@huggingface/transformers";

const VOICE_DIR = path.resolve(import.meta.dirname, "../../voices");
let ttsPromise;
const getTTS = () =>
  (ttsPromise ??= KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "q8", device: "cpu" }));

const voiceCache = new Map();
function hindiVoice(name) {
  if (!voiceCache.has(name)) {
    const buf = fs.readFileSync(path.join(VOICE_DIR, `${name}.bin`));
    voiceCache.set(name, new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4));
  }
  return voiceCache.get(name);
}

const PUNCT = /([।,.!?;:—…"“”]+)/;
export function hindiPhonemes(text) {
  const parts = text.split(PUNCT).filter((p) => p.length);
  return parts
    .map((p) => {
      if (PUNCT.test(p)) return p.replace(/।/g, ".").replace(/[“”]/g, '"') + " ";
      const t = p.trim();
      if (!t) return " ";
      const ipa = execFileSync("espeak-ng", ["-v", "hi", "-q", "--ipa", t]).toString();
      return ipa.replace(/\s+/g, " ").trim();
    })
    .join("")
    .replace(/ +/g, " ")
    .replace(/ ([.,!?;:])/g, "$1")
    .trim();
}

/** Returns { audio: Float32Array, rate } */
export async function speak(text, { lang = "en", voice, speed = 1 } = {}) {
  const tts = await getTTS();
  if (lang === "en") {
    const a = await tts.generate(text, { voice: voice || "af_heart", speed });
    return { audio: a.audio, rate: a.sampling_rate };
  }
  const ph = hindiPhonemes(text);
  const { input_ids } = tts.tokenizer(ph, { truncation: true });
  const v = hindiVoice(voice || "hf_alpha");
  const n = Math.min(Math.max(input_ids.dims.at(-1) - 2, 0), 509);
  const style = v.slice(256 * n, 256 * n + 256);
  const { waveform } = await tts.model({
    input_ids,
    style: new Tensor("float32", style, [1, 256]),
    speed: new Tensor("float32", [speed], [1]),
  });
  return { audio: waveform.data, rate: 24000 };
}

export function writeWav(file, samples, rate) {
  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + samples.length * 2, 4); buf.write("WAVE", 8);
  buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(rate, 24); buf.writeUInt32LE(rate * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(file, buf);
}

// CLI test: node tts.mjs hi hf_alpha "text" out.wav
if (process.argv[1] === import.meta.filename) {
  const [lang, voice, text, out] = process.argv.slice(2);
  if (lang === "hi") console.log(hindiPhonemes(text));
  const { audio, rate } = await speak(text, { lang, voice, speed: 0.9 });
  writeWav(out, audio, rate);
  console.log(out, (audio.length / rate).toFixed(1) + "s");
}
