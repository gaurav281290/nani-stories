#!/usr/bin/env python3
"""Human-like narration with AI4Bharat Indic Parler-TTS (Apache-2.0, free, runs locally).

Usage (one line):   kids/.venv-tts/bin/python kids/studio/scripts/human_voice.py --lang hi --text "..." --out x.wav
Batch (JSON lines): kids/.venv-tts/bin/python kids/studio/scripts/human_voice.py --batch jobs.json
   jobs.json = [{"lang": "hi", "text": "...", "out": "/abs/s0.wav"}, ...]
The voice is chosen by a plain-language description (a named speaker keeps it consistent).
"""
import argparse
import json
import sys
import time

import soundfile as sf
import torch
from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer

MODEL = "ai4bharat/indic-parler-tts"
VOICES = {
    # Nani: warm, slow, grandmotherly
    "hi": "Divya speaks in a warm, gentle and slightly slow voice, like a loving grandmother telling a bedtime story to small children, "
          "with expressive, cheerful delivery. The recording is very clear and close-up with no background noise.",
    "en": "Mary speaks in a warm, gentle and slightly slow voice with an Indian English accent, like a loving grandmother telling a bedtime "
          "story to small children, with expressive, cheerful delivery. The recording is very clear and close-up with no background noise.",
}


def load():
    dev = "mps" if torch.backends.mps.is_available() else "cpu"
    t = time.time()
    dtype = torch.float16 if dev == "mps" else torch.float32
    model = ParlerTTSForConditionalGeneration.from_pretrained(MODEL, torch_dtype=dtype, low_cpu_mem_usage=True).to(dev)
    tok = AutoTokenizer.from_pretrained(MODEL)
    desc_tok = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path)
    print(f"loaded on {dev} in {time.time() - t:.0f}s", file=sys.stderr)
    return model, tok, desc_tok, dev


def say(model, tok, desc_tok, dev, lang, text, out, desc=None, seed=0):
    torch.manual_seed(seed)
    d = desc_tok(desc or VOICES[lang], return_tensors="pt").to(dev)
    p = tok(text, return_tensors="pt").to(dev)
    with torch.no_grad():
        audio = model.generate(input_ids=d.input_ids, attention_mask=d.attention_mask,
                               prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
    wav = audio.float().cpu().numpy().squeeze()
    sf.write(out, wav, model.config.sampling_rate)
    return len(wav) / model.config.sampling_rate


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", default="hi")
    ap.add_argument("--text")
    ap.add_argument("--out")
    ap.add_argument("--desc")
    ap.add_argument("--batch")
    a = ap.parse_args()
    m = load()
    jobs = json.load(open(a.batch)) if a.batch else [{"lang": a.lang, "text": a.text, "out": a.out, "desc": a.desc}]
    for j in jobs:
        t = time.time()
        sec = say(*m, j["lang"], j["text"], j["out"], j.get("desc"), j.get("seed", 0))
        print(json.dumps({"out": j["out"], "seconds": round(sec, 2), "took": round(time.time() - t, 1)}), flush=True)


if __name__ == "__main__":
    main()
