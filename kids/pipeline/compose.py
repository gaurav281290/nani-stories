#!/usr/bin/env python3
"""Turn a short written story (kids/bank/NN-<name>.json) into ready-to-render episode folders,
with no AI needed: characters are placed automatically, using only the art that already exists.

    python3 kids/pipeline/compose.py kids/bank/01-frog-ox.json            # writes episodes/epNN-<name>/ + shortNN-<name>/
    python3 kids/pipeline/compose.py kids/bank/01-frog-ox.json --check    # only validate, write nothing

The "kit" (which characters, actions, props and sizes exist) is learned from the finished episodes
in kids/episodes/, so anything a story uses has already been drawn and seen on screen before.

Bank story format (all text is short, simple Hindi for small children, with an English subtitle line):
{
  "name": "frog-ox",                       # slug part, a-z and -
  "title": {"hi": "...", "en": "..."}, "emoji": "🐸", "type": "पंचतंत्र" | "जातक कथा" | "लोक कथा" | "ईसप की कहानी",
  "source": "public-domain source, retold in our own words",
  "intro": {"hi": "नमस्ते बच्चों! आज नानी सुनाएगी ...", "en": "..."},
  "scenes": [ {"hi": "...", "en": "...", "bg": "pond", "mood": "day",
               "a": [["frog", "happy"], ["cow", "moo"]],       # up to 3 characters: [who, action, kind?]
               "p": ["reeds"],                                  # optional: up to 1 story prop (drawn between them)
               "say": 0, "zoom": true} ],                       # who talks (index), gentle camera push
  "moral": {"hi": "...", "en": "..."}, "card": {"hi": "...", "en": "..."},
  "describe": "Hindi description sentence(s)", "tags": ["..."],
  "thumb": 3,                              # index into scenes for the thumbnail picture
  "short": {"host": "frog", "kind": null, "name": {"hi": "मेंढक मामा", "en": "Uncle Frog"}, "bg": "pond",
            "count": "lotuses", "upto": 4, "sound": "टर्र टर्र!", "end": {"hi": "...", "en": "..."}}
}
"""
import argparse
import collections
import json
import re
import statistics
import sys
from pathlib import Path

KIDS = Path(__file__).resolve().parents[1]
EPISODES = KIDS / "episodes"
BGS = {"bank", "garden", "village", "field", "river", "forest", "pond", "sky", "room"}
MOODS = {"day", "hot", "evening", "night", "cold"}
NUM_HI = ["", "एक", "दो", "तीन", "चार", "पाँच"]
NUM_EN = ["", "One", "Two", "Three", "Four", "Five"]

# things a Short can count: Hindi noun (one, many), English noun (one, many); positions come from the kit
COUNTABLE = {
    "potrow": (("घड़ा", "घड़े"), ("pot", "pots")),
    "canerow": (("गन्ना", "गन्ने"), ("sugarcane", "sugarcanes")),
    "cloudrow": (("बादल", "बादल"), ("cloud", "clouds")),
    "rotiplate": (("रोटी", "रोटियाँ"), ("roti", "rotis")),
    "bonebowl": (("हड्डी", "हड्डियाँ"), ("bone", "bones")),
    "eggnest": (("अंडा", "अंडे"), ("egg", "eggs")),
    "grainpile": (("दाना", "दाने"), ("grain", "grains")),
    "grapevine": (("अंगूर", "अंगूर"), ("grape", "grapes")),
    "crocrow": (("मगरमच्छ", "मगरमच्छ"), ("crocodile", "crocodiles")),
    "sliceplate": (("टुकड़ा", "टुकड़े"), ("slice", "slices")),
    "mouserow": (("चूहा", "चूहे"), ("mouse", "mice")),
    "doverow": (("कबूतर", "कबूतर"), ("dove", "doves")),
    "lotuses": (("कमल", "कमल"), ("lotus", "lotuses")),
    "basket": (("आम", "आम"), ("mango", "mangoes")),
    "pebbles": (("कंकड़", "कंकड़"), ("pebble", "pebbles")),
    "sheepfold": (("भेड़", "भेड़ें"), ("sheep", "sheep")),
}
DECOR = {
    "garden": [{"what": "flower", "x": 0.06, "y": 0.99, "s": 1.3}, {"what": "flower", "x": 0.14, "y": 0.98, "s": 1.1, "color": "#f06595"},
               {"what": "flower", "x": 0.94, "y": 0.99, "s": 1.2, "color": "#fcc419"}],
    "village": [{"what": "hut", "x": 0.93, "y": 0.72, "s": 0.9}],
    "field": [{"what": "bush", "x": 0.05, "y": 0.86, "s": 1.0}, {"what": "bush", "x": 0.95, "y": 0.86, "s": 1.1}],
    "forest": [{"what": "bush", "x": 0.04, "y": 0.88, "s": 1.0}, {"what": "bush", "x": 0.96, "y": 0.88, "s": 1.0}],
    "pond": [{"what": "reeds", "x": 0.04, "y": 0.97, "s": 1.0}, {"what": "reeds", "x": 0.96, "y": 0.97, "s": 1.0}],
    "river": [{"what": "reeds", "x": 0.04, "y": 0.97, "s": 1.0}, {"what": "reeds", "x": 0.96, "y": 0.97, "s": 1.0}],
    "bank": [{"what": "reeds", "x": 0.04, "y": 0.97, "s": 1.0}],
    "sky": [], "room": [],
}


def kit():
    """Learn sizes / heights / allowed actions of every character and prop from the finished episodes."""
    A = collections.defaultdict(lambda: {"s": [], "y": [], "ss": [], "ys": [], "act": set(), "kind": collections.defaultdict(list)})
    P = collections.defaultdict(lambda: {"s": [], "y": [], "x": [], "sx": [], "sy": [], "s_short": [], "kind": set()})
    for f in sorted(EPISODES.glob("*/episode.json")):
        e = json.loads(f.read_text())
        if (e.get("renders", {}).get("hi", {}) or {}).get("status") not in ("rendered", "uploaded"):
            continue  # only art that has actually been rendered
        short = e.get("format") == "short"
        for s in e["scenes"]:
            for a in s.get("actors", []):
                d = A[a["who"]]
                (d["ss"] if short else d["s"]).append(a.get("s", 1))
                (d["ys"] if short else d["y"]).append(a.get("y", 0.9))
                d["act"].add(a.get("action", "idle"))
                if a.get("kind"):
                    d["kind"][a["kind"]].append(a.get("s", 1))
            for p in s.get("props", []):
                d = P[p["what"]]
                if short:
                    d["sx"].append(p.get("x", 0.5)); d["sy"].append(p.get("y", 0.9)); d["s_short"].append(p.get("s", 1))
                else:
                    d["s"].append(p.get("s", 1)); d["y"].append(p.get("y", 0.9)); d["x"].append(p.get("x", 0.5))
                if p.get("kind"):
                    d["kind"].add(p["kind"])
    med = lambda v, dflt: round(statistics.median(v), 2) if v else dflt
    actors = {k: {"s": med(d["s"], None), "y": med(d["y"], 0.9), "s_short": med(d["ss"], None), "y_short": med(d["ys"], None), "actions": sorted(d["act"]),
                  "kinds": {kk: med(vv, 1) for kk, vv in d["kind"].items()}} for k, d in A.items()}
    props = {k: {"s": med(d["s"], None), "y": med(d["y"], None), "sx": med(d["sx"], None), "sy": med(d["sy"], None),
                 "s_short": med(d["s_short"], None), "kinds": sorted(d["kind"])} for k, d in P.items()}
    return {"actors": actors, "props": props}


def next_number():
    nums = [int(m.group(1)) for p in EPISODES.iterdir() if (m := re.match(r"(?:ep|short)(\d+)-", p.name)) and int(m.group(1)) < 900]  # 9xx = test episodes
    return max(nums, default=0) + 1


class Bad(Exception):
    pass


def place(story_scene, K, errs, where):
    """Characters left-to-right in fixed slots, facing the middle; one story prop in between."""
    items = []
    for a in story_scene.get("a", []):
        who, action, kind = (list(a) + [None, None])[:3]
        info = K["actors"].get(who)
        if not info or info["s"] is None:
            errs.append(f"{where}: character '{who}' has no finished art in a full story"); continue
        if action not in info["actions"]:
            errs.append(f"{where}: '{who}' has no action '{action}' (has: {', '.join(info['actions'])})"); action = "idle"
        if kind and kind not in info["kinds"]:
            errs.append(f"{where}: '{who}' has no kind '{kind}' (has: {', '.join(info['kinds']) or 'none'})"); kind = None
        s = info["kinds"].get(kind, info["s"]) if kind else info["s"]
        items.append(("actor", {"who": who, "action": action, **({"kind": kind} if kind else {}), "y": info["y"], "s": s}))
    props = story_scene.get("p", [])
    if len(props) > 1:
        errs.append(f"{where}: at most 1 story prop per scene")
    for p in props[:1]:
        what, kind = (p, None) if isinstance(p, str) else (p[0], p[1] if len(p) > 1 else None)
        info = K["props"].get(what)
        if not info or info["s"] is None:
            errs.append(f"{where}: prop '{what}' has no finished art in a full story"); continue
        if kind and kind not in info["kinds"]:
            errs.append(f"{where}: prop '{what}' has no kind '{kind}' (has: {', '.join(info['kinds']) or 'none'})"); kind = None
        pos = 1 if len(items) >= 2 else len(items)  # between two characters, else after the first
        items.insert(pos, ("prop", {"what": what, **({"kind": kind} if kind else {}), "y": info["y"], "s": info["s"]}))
    if not items:
        errs.append(f"{where}: a scene needs at least one character")
    if len(items) > 3:
        errs.append(f"{where}: at most 3 things (characters + prop) per scene, got {len(items)}")
    slots = {1: [0.5], 2: [0.3, 0.72], 3: [0.2, 0.5, 0.8]}.get(len(items), [0.15, 0.38, 0.62, 0.85][:len(items)])
    actors, sprops = [], []
    say = story_scene.get("say", 0)
    ai = 0
    for (typ, d), x in zip(items, slots):
        d = {**d, "x": x}
        if typ == "actor":
            if x > 0.5:
                d["flip"] = True
            if ai == say:
                d["talk"] = True
            ai += 1
            actors.append({k: d[k] for k in ("who", "x", "y", "s", "action", "kind", "flip", "talk") if k in d})
        else:
            sprops.append({k: d[k] for k in ("what", "x", "y", "s", "kind") if k in d})
    return actors, sprops


def check_text(t, where, errs):
    if not isinstance(t, dict) or not t.get("hi") or not t.get("en"):
        errs.append(f"{where}: needs both 'hi' and 'en' text")
        return
    if re.search(r"[a-zA-Z]", t["hi"]):
        errs.append(f"{where}: Hindi line contains Latin letters: {t['hi']}")
    if len(t["hi"]) > 160:
        errs.append(f"{where}: Hindi line is long ({len(t['hi'])} chars), split it")


def build(spec, K, n):
    errs = []
    name = spec.get("name", "")
    if not re.fullmatch(r"[a-z][a-z0-9-]{2,30}", name):
        errs.append("name must be lowercase a-z, 0-9, - (3-31 chars)")
    for k in ("title", "intro", "moral", "card"):
        check_text(spec.get(k), k, errs)
    if not spec.get("source"):
        errs.append("source (public-domain origin) is required")
    story = spec.get("scenes", [])
    if not 10 <= len(story) <= 20:
        errs.append(f"story should have 10-20 scenes, has {len(story)}")
    slug = f"ep{n:02d}-{name}"
    nani = {"who": "nani", "y": 0.98, "s": 1.55}
    garden = DECOR["garden"]
    scenes = [{"text": spec["intro"], "bg": "garden", "mood": "day",
               "actors": [{**nani, "x": 0.42, "action": "wave", "talk": True}],
               "props": garden[:2] + [{"what": "rangoli", "x": 0.72, "y": 0.86, "s": 0.8}], "minSec": 6}]
    for i, s in enumerate(story):
        where = f"scene {i + 1}"
        check_text({"hi": s.get("hi"), "en": s.get("en")}, where, errs)
        bg, mood = s.get("bg", "forest"), s.get("mood", "day")
        if bg not in BGS:
            errs.append(f"{where}: unknown place '{bg}' (use {', '.join(sorted(BGS))})")
        if mood not in MOODS:
            errs.append(f"{where}: unknown mood '{mood}'")
        actors, props = place(s, K, errs, where)
        sc = {"text": {"hi": s.get("hi", ""), "en": s.get("en", "")}, "bg": bg, "mood": mood, "actors": actors,
              "props": [dict(d) for d in DECOR.get(bg, [])] + props}
        if s.get("zoom") and actors:
            t = next((a for a in actors if a.get("talk")), actors[0])
            sc["cam"] = {"zoom": [1, 1.18], "x": t["x"], "y": 0.7}
        scenes.append(sc)
    cast = [a[0] for s in story for a in s.get("a", []) if K["actors"].get(a[0], {}).get("s")]
    hero = collections.Counter(cast).most_common(2) or [("crow", 1)]
    h1 = hero[0][0]
    h2 = hero[1][0] if len(hero) > 1 else h1
    side = lambda who, x: {"who": who, "x": x, "y": K["actors"][who]["y"], "s": K["actors"][who]["s"], "action": "happy",
                           **({"flip": True} if x > 0.5 else {})}
    scenes.append({"text": {"hi": "तो बच्चों, हमने क्या सीखा? " + spec["moral"]["hi"], "en": "So children, what did we learn? " + spec["moral"]["en"]},
                   "bg": "garden", "mood": "day", "actors": [{**nani, "x": 0.28, "action": "idle", "talk": True}, side(h1, 0.75)],
                   "props": garden[:2], "card": spec["card"]})
    scenes.append({"text": {"hi": "टाटा बच्चों! नानी की अगली कहानी सुनने, ज़रूर आना।", "en": "Bye bye, children! Do come back for Nani's next story."},
                   "bg": "garden", "mood": "day", "actors": [{**nani, "x": 0.22, "s": 1.5, "action": "wave", "talk": True}, side(h2, 0.72)],
                   "props": garden[:2], "minSec": 4})
    thumb = spec.get("thumb", len(story) // 2)
    if not 0 <= thumb < len(story):
        errs.append("thumb must be a scene index")
    ep = {"slug": slug, "format": "long", "langs": ["hi"], "engine": "human", "title": spec["title"], "thumbTitle": spec["title"],
          "source": spec["source"], "musicSeed": 500 + n, "thumbFrom": thumb + 1, "bank": spec.get("_file"), "scenes": scenes}
    title = f"{spec['title']['hi']} {spec.get('emoji', '')} | {spec.get('type', 'लोक कथा')} | {spec['title']['en']} in Hindi | नानी की कहानियाँ"
    if len(title) > 100:
        title = f"{spec['title']['hi']} {spec.get('emoji', '')} | {spec['title']['en']} in Hindi | नानी की कहानियाँ"
    if len(title) > 100:
        errs.append(f"title too long ({len(title)} chars)")
    desc = (f"{spec.get('describe', '')}\n\nसीख: {spec['moral']['hi']}\n\n1 से 10 साल के बच्चों के लिए नानी की कहानी।\n"
            f"A classic story ({spec['title']['en']}) in Hindi with English subtitles.\n\n#HindiKahaniya #BacchonKiKahani #MoralStories #NaniKiKahani")
    tags = (spec.get("tags", []) + ["moral stories in hindi", "hindi kahaniya", "bachon ki kahani", "nani ki kahani"])[:12]
    up = {"hi": {"title": title, "description": desc, "tags": tags}}

    # companion counting Short
    sh = spec.get("short") or {}
    sslug = f"short{n:02d}-{name}"
    host, count, upto = sh.get("host", h1), sh.get("count"), int(sh.get("upto", 4))
    hi_ = K["actors"].get(host)
    if not hi_ or not hi_["s"]:
        errs.append(f"short: host '{host}' has no finished art")
        hi_ = K["actors"]["nani"]
    if count not in COUNTABLE or count not in K["props"] or K["props"][count]["sx"] is None:
        errs.append(f"short: 'count' must be one of {', '.join(k for k in COUNTABLE if k in K['props'] and K['props'][k]['sx'] is not None)}")
        count = "pebbles"
    if not 3 <= upto <= 5:
        errs.append("short: upto must be 3-5")
    for k in ("name", "end"):
        check_text(sh.get(k), f"short.{k}", errs)
    if errs:
        raise Bad("\n".join(errs))
    (one, many), (one_en, many_en) = COUNTABLE[count]
    cp = K["props"][count]
    hs = hi_["s_short"] or round(hi_["s"] * 1.35, 2)
    hostspec = {"who": host, "x": 0.72, "y": hi_["y_short"] or hi_["y"], "s": hs, "flip": True, "talk": True,
                **({"kind": sh["kind"]} if sh.get("kind") else {})}
    px = cp["sx"] if cp["sx"] < 0.6 else 0.36  # keep the counted things on the left, the host on the right
    bgs = sh.get("bg", "garden")
    happy = "happy" if "happy" in hi_["actions"] else "idle"
    wave = "wave" if "wave" in hi_["actions"] else happy
    sscenes = [{"text": {"hi": f"नमस्ते! मैं हूँ {sh['name']['hi']}। चलो, मेरे साथ {many} गिनो!",
                         "en": f"Namaste! I am {sh['name']['en']}. Come, count the {many_en} with me!"},
                "bg": bgs, "mood": "day", "actors": [{**hostspec, "action": wave}],
                "props": [{"what": count, "x": px, "y": cp["sy"], "s": cp["s_short"], "n": [0, 0]}], "minSec": 5}]
    for k in range(1, upto + 1):
        counted = ", ".join(NUM_HI[1:k + 1])
        noun = one if k == 1 else many
        hi = f"{NUM_HI[k]} {noun}! {counted}!" if k > 1 else f"{sh.get('sound', 'वाह!')} {NUM_HI[1]} {one}! {NUM_HI[1]}!"
        en = f"{NUM_EN[k]} {one_en if k == 1 else many_en}! {', '.join(NUM_EN[1:k + 1])}!"
        if k == upto:
            hi, en = hi + " वाह!", en + " Wow!"
        sscenes.append({"text": {"hi": hi, "en": en}, "bg": bgs, "mood": "day", "actors": [{**hostspec, "action": happy}],
                        "props": [{"what": count, "x": px, "y": cp["sy"], "s": cp["s_short"], "n": [k, k]},
                                  {"what": "stepbadge", "x": 0.5, "y": 0.1, "s": 1.2, "n": [k, k], "at": 0.3}]
                        + ([{"what": "sparkles", "x": 0.5, "y": 0.45, "s": 1.2, "at": 0.5}] if k == upto else []),
                        "minSec": 4.6 if k == upto else 3.1})
    sscenes.append({"text": sh["end"], "bg": "garden", "mood": "day",
                    "actors": [{"who": "nani", "x": 0.3, "y": 0.97, "s": 1.3, "action": "wave", "talk": True},
                               {"who": host, "x": 0.72, "y": min(hi_["y"], 0.9), "s": round(hi_["s"] * 1.05, 2), "action": happy, "flip": True}],
                    "props": [], "minSec": 5})
    short = {"slug": sslug, "format": "short", "langs": ["hi"], "engine": "human",
             "title": {"hi": f"{many} गिनो!", "en": f"Count the {many_en}!"}, "thumbTitle": {"hi": f"{many} गिनो!", "en": f"Count the {many_en}!"},
             "source": f"Original counting Short for our retelling of {spec['title']['en']} ({spec['source'].split(';')[0]}).",
             "musicSeed": 600 + n, "thumbFrom": upto, "bank": spec.get("_file"), "scenes": sscenes}
    stitle = f"कितने {many}? {sh['name']['hi']} के साथ गिनो! {spec.get('emoji', '')} #shorts #hindi"
    sup = {"hi": {"title": stitle[:100],
                  "description": f"{sh['name']['hi']} के साथ गिनो: {', '.join(NUM_HI[1:upto + 1])}!\n\nपूरी कहानी देखो: {spec['title']['hi']}, नानी की कहानियाँ पर।\n\n#shorts #hindikahaniya #bachonkikahani #kidslearning",
                  "tags": ["गिनती", "counting in hindi", f"ginti 1 se {upto}", "kids shorts hindi", "bachon ki kahani", "nani ki kahani"]}}
    return (ep, up), (short, sup)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("story")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--number", type=int)
    a = ap.parse_args()
    spec = json.loads(Path(a.story).read_text())
    spec["_file"] = Path(a.story).name
    K = kit()
    n = a.number or next_number()
    try:
        (ep, up), (sh, sup) = build(spec, K, n)
    except Bad as e:
        print(f"NOT OK {a.story}:\n{e}")
        sys.exit(2)
    if a.check:
        print(f"OK {a.story}: {len(ep['scenes'])} scenes + Short of {len(sh['scenes'])} scenes")
        return
    for obj, meta in ((ep, up), (sh, sup)):
        d = EPISODES / obj["slug"]
        if d.exists():
            print(f"{d.name} already exists, not overwriting"); sys.exit(3)
    for obj, meta in ((ep, up), (sh, sup)):
        d = EPISODES / obj["slug"]
        d.mkdir(parents=True)
        (d / "episode.json").write_text(json.dumps(obj, indent=2, ensure_ascii=False))
        (d / "upload.json").write_text(json.dumps(meta, indent=2, ensure_ascii=False))
        print(d)


if __name__ == "__main__":
    main()
