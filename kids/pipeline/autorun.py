#!/usr/bin/env python3
"""Nani's Story Garden: one fully automatic run, no AI agent involved.

Started once a day by macOS (launchd: ~/Library/LaunchAgents/com.nani.autorun.plist), or by hand:
    python3 kids/pipeline/autorun.py            # normal run
    python3 kids/pipeline/autorun.py --no-upload  # make the videos and check them, but do not upload

One run = finish any half-made episode first, otherwise take the next story file from kids/bank/,
build the full story + its counting Short (compose.py), render both with the local Hindi voice
(make_story.mjs), check them automatically, and upload both to YouTube (private first, upload_kids.py), then publish them.
Since 2026-12-30 (owner's decision) videos that pass every check are then made public automatically.

Results: kids/STATUS.md (plain-language summary, overwritten each run) and kids/logs/autorun.log.
"""
import argparse
import datetime as dt
import json
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

KIDS = Path(__file__).resolve().parents[1]
ROOT = KIDS.parent
EP = KIDS / "episodes"
BANK = KIDS / "bank"
USED = BANK / "used"
LOCK = KIDS / ".run.lock"
LOG = KIDS / "logs" / "autorun.log"
STATUS = KIDS / "STATUS.md"
PY_UP = ROOT / ".venv" / "bin" / "python"
LOW_BANK = 5
ENV = {**os.environ, "PATH": "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin", "HF_HUB_OFFLINE": "1",
       "TRANSFORMERS_OFFLINE": "1", "PYTHONUNBUFFERED": "1"}
notes = []
LOGPOS = {}  # render.log size before this run's render, so only new voice warnings count


def log(msg):
    line = f"[{dt.datetime.now():%Y-%m-%d %H:%M:%S}] {msg}"
    print(line, flush=True)
    LOG.parent.mkdir(parents=True, exist_ok=True)
    with open(LOG, "a") as f:
        f.write(line + "\n")


def note(msg):
    notes.append(msg)
    log(msg)


def notify(title, text):
    """A small macOS notification on this Mac only (nothing is sent anywhere)."""
    subprocess.run(["osascript", "-e", f'display notification {json.dumps(text)} with title {json.dumps(title)}'],
                   capture_output=True)


def take_lock():
    if LOCK.exists():
        try:
            started = float(LOCK.read_text().split()[0])
        except Exception:
            started = LOCK.stat().st_mtime
        if time.time() - started < 4 * 3600:
            log(f"skipped: another run is still busy ({LOCK.read_text().strip()})")
            return False
        log("removing a stale lock from a crashed run")
    LOCK.write_text(f"{int(time.time())} nani-autorun pid {os.getpid()}\n")
    return True


def load(p):
    return json.loads(Path(p).read_text())


def is_auto(d):
    f = d / "episode.json"
    return f.exists() and "bank" in load(f)


def unfinished():
    """Automatic episodes that are not uploaded yet (oldest number first)."""
    out = []
    for d in sorted(EP.iterdir(), key=lambda p: (int(re.search(r"\d+", p.name).group()) if re.search(r"\d+", p.name) else 0, p.name.startswith("short"))):
        if not d.is_dir() or not is_auto(d) or re.search(r"(ep|short)9\d\d-", d.name):  # 9xx = test episodes
            continue
        r = load(d / "episode.json").get("renders", {}).get("hi", {})
        if r.get("status") == "uploaded" or r.get("hold"):
            continue
        out.append(d)
    return out


def bank_files():
    return sorted(p for p in BANK.glob("*.json") if p.is_file())


def compose_next():
    for spec in bank_files():
        r = subprocess.run([sys.executable, str(KIDS / "pipeline/compose.py"), str(spec)], capture_output=True, text=True, env=ENV)
        if r.returncode == 0:
            USED.mkdir(exist_ok=True)
            shutil.move(str(spec), USED / spec.name)
            dirs = [Path(x) for x in r.stdout.splitlines() if x.startswith("/")]
            note(f"new story from the bank: {spec.name} -> {', '.join(d.name for d in dirs)}")
            return dirs
        bad = BANK / "needs-fixing"
        bad.mkdir(exist_ok=True)
        shutil.move(str(spec), bad / spec.name)
        (bad / (spec.stem + ".problems.txt")).write_text(r.stdout + r.stderr)
        note(f"story {spec.name} could not be built and was put aside in bank/needs-fixing/ (reasons in the .problems.txt next to it)")
    return []


def probe(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=width,height,codec_type",
                        "-of", "json", str(f)], capture_output=True, text=True, env=ENV)
    j = json.loads(r.stdout or "{}")
    v = next((s for s in j.get("streams", []) if s.get("codec_type") == "video"), {})
    a = any(s.get("codec_type") == "audio" for s in j.get("streams", []))
    return float(j.get("format", {}).get("duration", 0)), v.get("width"), v.get("height"), a


def mean_volume(f):
    r = subprocess.run(["ffmpeg", "-i", str(f), "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True, env=ENV)
    m = re.search(r"mean_volume: (-?[\d.]+) dB", r.stderr)
    return float(m.group(1)) if m else None


def check(d):
    """Automatic replacement for 'look at it': returns a list of problems (empty = good)."""
    ep = load(d / "episode.json")
    r = ep.get("renders", {}).get("hi", {})
    probs = []
    f = Path(r.get("file") or "")
    if r.get("status") != "rendered" or not f.exists():
        return [f"render did not finish ({r.get('status')}: {r.get('error', '')[:200]})"]
    short = ep["format"] == "short"
    dur, w, h, audio = probe(f)
    lo, hi = (15, 59) if short else (60, 420)
    if not lo <= dur <= hi:
        probs.append(f"length {dur:.0f}s is outside {lo}-{hi}s")
    if (w, h) != ((1080, 1920) if short else (1920, 1080)):
        probs.append(f"picture size {w}x{h} is wrong")
    if not audio:
        probs.append("no sound track")
    mv = mean_volume(f)
    if mv is None or not -27 <= mv <= -13:
        probs.append(f"sound level {mv} dB is outside -27..-13 dB")
    if f.stat().st_size < 1_000_000:
        probs.append("video file is suspiciously small")
    srt = next(f.parent.glob("*.en.srt"), None)
    if not srt or srt.read_text().count("-->") < len(ep["scenes"]):
        probs.append("English subtitles missing or too short")
    if not short and not (f.parent / "thumb.png").exists():
        probs.append("thumbnail missing")
    text = (d / "render.log").read_bytes()[LOGPOS.get(d.name, 0):].decode("utf8", "ignore") if (d / "render.log").exists() else ""
    unclear = [l for l in text.splitlines() if "still unclear" in l]
    if len(unclear) > (1 if short else 2):
        probs.append(f"{len(unclear)} spoken lines may sound unclear: " + " / ".join(u.split(": ", 2)[-1] for u in unclear[:3]))
    elif unclear:
        note(f"{d.name}: {len(unclear)} line(s) may sound a little unclear; uploaded anyway (private), please listen: "
             + " / ".join(u.split(": ", 2)[-1] for u in unclear))
    return probs


def render(d):
    ep = load(d / "episode.json")
    r = ep.get("renders", {}).get("hi", {})
    if r.get("status") == "rendered" and Path(r.get("file", "")).exists():
        return
    tries = r.get("tries", 0)
    if tries >= 2:
        return
    for _ in range(40):  # be polite to an AiLeap render using the machine: wait up to 20 minutes
        if subprocess.run(["pgrep", "-f", "remotion.*render"], capture_output=True).returncode != 0:
            break
        time.sleep(30)
    LOGPOS[d.name] = (d / "render.log").stat().st_size if (d / "render.log").exists() else 0
    log(f"rendering {d.name} (human voice, can take up to an hour)")
    t0 = time.time()
    try:
        subprocess.run(["node", "scripts/make_story.mjs", str(d / "episode.json")], cwd=KIDS / "studio", env=ENV,
                       timeout=3 * 3600, stdout=open(KIDS / "logs" / f"render-{d.name}.out", "w"), stderr=subprocess.STDOUT)
    except subprocess.TimeoutExpired:
        log(f"{d.name}: render took over 3 hours and was stopped")
    ep = load(d / "episode.json")
    ep.setdefault("renders", {}).setdefault("hi", {})["tries"] = tries + 1
    (d / "episode.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False))
    log(f"{d.name}: render {ep['renders']['hi'].get('status')} in {(time.time() - t0) / 60:.0f} min")


def hold(d, probs):
    ep = load(d / "episode.json")
    ep.setdefault("renders", {}).setdefault("hi", {})["hold"] = probs
    (d / "episode.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False))
    note(f"{d.name}: NOT uploaded, held for a person to look at: " + "; ".join(probs))


def restart_nani_chrome():
    """The Nani Chrome window sometimes gets stuck after Chrome updates itself in the background: it still answers on
    port 9334 but refuses automation. Quit only that window (its own profile, kids/.chrome-nani) and start it again;
    the YouTube sign-in is kept in the profile."""
    r = subprocess.run(["lsof", "-nP", "-tiTCP:9334", "-sTCP:LISTEN"], capture_output=True, text=True)
    for pid in r.stdout.split():
        cmd = subprocess.run(["ps", "-p", pid, "-o", "command="], capture_output=True, text=True).stdout
        if ".chrome-nani" in cmd:
            subprocess.run(["kill", "-TERM", pid])
    for _ in range(20):
        if subprocess.run(["curl", "-s", "http://127.0.0.1:9334/json/version"], capture_output=True).returncode != 0:
            break
        time.sleep(1)
    subprocess.run([str(KIDS / "pipeline/nani_chrome.sh")], capture_output=True)
    time.sleep(5)
    log("restarted the Nani Chrome window")


def wait_for_internet(minutes=15):
    """After the Mac wakes from sleep the Wi-Fi can take a while to come back; wait for YouTube to answer."""
    for i in range(minutes * 4):
        if subprocess.run(["curl", "-sI", "--max-time", "8", "https://studio.youtube.com"], capture_output=True).returncode == 0:
            return True
        time.sleep(15)
    return False


def upload(d, retry=2):
    if not wait_for_internet():
        note(f"{d.name}: no internet connection for 15 minutes; the next run will try again")
        return False
    r = subprocess.run([str(PY_UP), str(KIDS / "pipeline/upload_kids.py"), str(d / "episode.json")], cwd=ROOT, env=ENV,
                       capture_output=True, text=True, timeout=1800)
    out = (r.stdout + r.stderr).strip()
    log(f"{d.name} upload: {out[-600:]}")
    ep = load(d / "episode.json")
    st = ep.get("renders", {}).get("hi", {})
    if st.get("status") == "uploaded":
        note(f"{d.name}: uploaded as PRIVATE {st.get('url', '')} {st.get('warning', '')}".strip())
        return True
    if "UPLOAD_LIMIT" in out:
        note("YouTube says today's upload limit is reached; the next run will try again")
    elif ("9334" in out or "connect" in out.lower() or "ERR_INTERNET" in out or "has been closed" in out) and retry:
        restart_nani_chrome()
        time.sleep(30)
        return upload(d, retry=retry - 1)
    elif "9334" in out or "connect" in out.lower():
        note("could not reach the Nani Chrome window; is it open and signed in to YouTube? (kids/pipeline/nani_chrome.sh)")
    else:
        note(f"{d.name}: upload failed; the next run will try again ({out[-200:]})")
    return False


def publish_pending():
    """Owner's decision 2026-12-30: videos that passed every check go public automatically.
    Any automatic upload that is not public yet is finished (thumbnail/subtitles redone if they failed) and published."""
    for d in sorted(EP.iterdir(), key=lambda p: (int(re.search(r"\d+", p.name).group()) if re.search(r"\d+", p.name) else 0, p.name.startswith("short"))):
        if not d.is_dir() or not is_auto(d):
            continue
        ep = load(d / "episode.json")
        r = ep.get("renders", {}).get("hi", {})
        if r.get("status") != "uploaded" or r.get("visibility") == "public" or r.get("hold") or not r.get("url"):
            continue
        vid = re.split(r"[/=]", r["url"].rstrip("/"))[-1]
        args = [str(PY_UP), str(KIDS / "pipeline/finish_video.py"), vid, "--public"]
        if r.get("warning"):  # thumbnail or subtitles failed at upload time: redo them first
            if ep.get("format") != "short" and r.get("thumb"):
                args += ["--thumb", r["thumb"]]
            srt = next(Path(r["file"]).parent.glob("*.en.srt"), None)
            if srt:
                args += ["--srt", str(srt)]
        for attempt in range(3):  # a just-uploaded video can still be processing: wait and try again
            out = subprocess.run(args, cwd=ROOT, env=ENV, capture_output=True, text=True, timeout=900)
            res = (out.stdout + out.stderr).strip().splitlines()[-1:] or [""]
            if "public=ok" in res[0]:
                break
            time.sleep(120)
        log(f"{d.name} publish: {res[0]}")
        if "public=ok" in res[0] and "fail" not in res[0]:
            r["visibility"] = "public"
            r["publishedAt"] = dt.datetime.now().isoformat(timespec="minutes")
            r.pop("warning", None)
            (d / "episode.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False))
            note(f"{d.name}: now PUBLIC {r['url']}")
        else:
            note(f"{d.name}: could not be made public, stays private; the next run tries again ({res[0][:160]})")


def write_status(started):
    left = len(bank_files())
    auto = [(d, load(d / "episode.json").get("renders", {}).get("hi", {})) for d in sorted(EP.iterdir()) if d.is_dir() and is_auto(d)]
    waiting = [f"- {d.name}: {r.get('url')}" for d, r in auto if r.get("status") == "uploaded" and r.get("visibility") != "public"]
    public = sorted(((r.get("publishedAt", ""), d.name, r.get("url")) for d, r in auto if r.get("visibility") == "public"))[-10:]
    held = [f"- {d.name}: {'; '.join(load(d / 'episode.json')['renders']['hi']['hold'])}" for d in sorted(EP.iterdir())
            if d.is_dir() and is_auto(d) and load(d / "episode.json").get("renders", {}).get("hi", {}).get("hold")]
    bad = sorted(p.name for p in (BANK / "needs-fixing").glob("*.json")) if (BANK / "needs-fixing").exists() else []
    s = [f"# Nani's Story Garden: status", "", f"Last automatic run: {started:%Y-%m-%d %H:%M} (finished {dt.datetime.now():%H:%M})", "",
         "## This run", *(f"- {n}" for n in notes or ["nothing to do"]), "",
         f"## Stories left in the bank: {left}" + ("  **LOW: add more stories (see AUTONOMY.md)**" if left < LOW_BANK else ""), "",
         "## Published automatically (latest 10)", *([f"- {a[:16].replace('T', ' ')} {b}: {c}" for a, b, c in public] or ["- none yet"]), "",
         "## Uploaded but still private (the next run tries to publish them)", *(waiting or ["- none"]), "",
         "## Held back (not uploaded, a person should look)", *(held or ["- none"]), ""]
    if bad:
        s += ["## Story files that could not be built (bank/needs-fixing/)", *(f"- {b}" for b in bad), ""]
    STATUS.write_text("\n".join(s))
    return left


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--no-upload", action="store_true")
    a = ap.parse_args()
    started = dt.datetime.now()
    log("=== automatic run starts ===")
    if not take_lock():
        return
    try:
        if shutil.disk_usage(KIDS).free < 5e9:
            note("less than 5 GB free disk space: stopped (free some space)")
            return
        todo = unfinished() or compose_next()
        if not todo:
            note("no half-made episode and no story left in the bank: nothing made today")
        for d in todo:
            render(d)
            probs = check(d)
            if probs:
                r = load(d / "episode.json").get("renders", {}).get("hi", {})
                if r.get("tries", 0) >= 2 or r.get("status") == "rendered":
                    hold(d, probs)
                else:
                    note(f"{d.name}: render problem, will retry next run: " + "; ".join(probs))
                continue
            if a.no_upload:
                note(f"{d.name}: made and checked OK (upload skipped on purpose)")
            elif not upload(d):
                break
        if not a.no_upload:
            publish_pending()
    except Exception as e:  # never leave the lock behind
        note(f"run stopped by an error: {e!r}"[:400])
    finally:
        left = write_status(started)
        LOCK.unlink(missing_ok=True)
        log("=== automatic run ends ===")
        msg = "; ".join(notes)[:200] or "nothing to do"
        notify("Nani's Story Garden", msg + (f" | only {left} stories left" if left < LOW_BANK else ""))


if __name__ == "__main__":
    main()
