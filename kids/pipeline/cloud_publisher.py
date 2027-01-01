#!/usr/bin/env python3
"""Nani's Story Garden server uploader (runs on the always-on server, no AI agent, no Mac).

Every tick (systemd timer nani-publisher.timer): look at the GitHub releases of this public repository.
Each release that passed the automatic checks (not a pre-release) and is not in the ledger yet is
downloaded, uploaded to YouTube through the Nani Chrome window (upload_kids.py: always "Made for kids",
never uploaded twice), gets its thumbnail + English subtitles, and is then made public (finish_video.py,
which refuses to publish anything not marked Made for kids). Chrome is started only when there is work
and closed afterwards, to keep memory free for the other sites on this server.

    python3 kids/pipeline/cloud_publisher.py          # one tick
    python3 kids/pipeline/cloud_publisher.py --status # what has been done (state.json)
"""
import datetime as dt
import fcntl
import json
import os
import re
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

PIPE = Path(__file__).resolve().parent
KIDS = PIPE.parent
HOME = Path(os.environ.get("NANI_HOME", "/opt/nani"))
WORK = HOME / "work"
DATA = HOME / "state"
STATE = DATA / "state.json"
REPO = os.environ.get("NANI_REPO", "gaurav281290/nani-stories")
PY = sys.executable
ENV = {**os.environ, "NANI_CHROME": str(PIPE / "nani_chrome_linux.sh"), "PYTHONUNBUFFERED": "1",
       "NANI_LEDGER": str(HOME / "state" / "uploads.csv"), "NANI_SHOTS": str(HOME / "state" / "shots")}
MAX_TRIES = 3


def log(msg):
    print(f"[{dt.datetime.now():%Y-%m-%d %H:%M:%S}] {msg}", flush=True)


def load_state():
    return json.loads(STATE.read_text()) if STATE.exists() else {}


def save_state(s):
    STATE.write_text(json.dumps(s, indent=1, ensure_ascii=False))


def releases():
    req = urllib.request.Request(f"https://api.github.com/repos/{REPO}/releases?per_page=50",
                                 headers={"Accept": "application/vnd.github+json", "User-Agent": "nani-publisher"})
    with urllib.request.urlopen(req, timeout=30) as r:
        rel = json.load(r)
    rel = [x for x in rel if not x["draft"] and not x["prerelease"] and re.match(r"^(ep|short)\d+-", x["tag_name"])]
    num = lambda t: int(re.search(r"\d+", t).group())
    return sorted(rel, key=lambda x: (num(x["tag_name"]), x["tag_name"].startswith("short")))


def download(rel):
    d = WORK / rel["tag_name"]
    d.mkdir(parents=True, exist_ok=True)
    for a in rel["assets"]:
        f = d / a["name"]
        if not f.exists():  # downloaded once; episode.json is then changed here (upload status), never fetched again
            tmp = f.with_name(f.name + ".part")
            urllib.request.urlretrieve(a["browser_download_url"], tmp)
            if tmp.stat().st_size != a["size"]:
                raise RuntimeError(f"incomplete download of {a['name']}")
            tmp.rename(f)
    ep = json.loads((d / "episode.json").read_text())
    mp4 = next(d.glob("*.mp4"))
    r = ep.setdefault("renders", {}).setdefault("hi", {})
    r.update({"file": str(mp4), "status": "rendered" if r.get("status") != "uploaded" else "uploaded"})
    r.pop("hold", None)
    if (d / "thumb.png").exists():
        r["thumb"] = str(d / "thumb.png")
    (d / "episode.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False))
    return d


def aileap_busy():
    return subprocess.run(["systemctl", "is-active", "--quiet", "aileap-publisher.service"]).returncode == 0


def stop_chrome():
    subprocess.run(["pkill", "-f", f"user-data-dir={os.environ.get('NANI_PROFILE', '/opt/nani/profile')}"], capture_output=True)


def tick():
    state = load_state()
    todo = [r for r in releases() if not state.get(r["tag_name"], {}).get("public")
            and state.get(r["tag_name"], {}).get("tries", 0) < MAX_TRIES]
    if not todo:
        log("nothing new to upload")
        return
    for _ in range(30):  # share the small server politely: wait while the AiLeap uploader runs
        if not aileap_busy():
            break
        time.sleep(60)
    else:
        log("the AiLeap uploader is still busy; trying again next tick")
        return
    try:
        for rel in todo:
            tag = rel["tag_name"]
            st = state.setdefault(tag, {})
            d = download(rel)
            ep = json.loads((d / "episode.json").read_text())
            r = ep["renders"]["hi"]
            if r.get("status") != "uploaded" and not st.get("url"):
                st["tries"] = st.get("tries", 0) + 1
                save_state(state)
                out = subprocess.run([PY, str(PIPE / "upload_kids.py"), str(d / "episode.json")], env=ENV,
                                     capture_output=True, text=True, timeout=1800)
                log(f"{tag} upload: {(out.stdout + out.stderr).strip()[-400:]}")
                r = json.loads((d / "episode.json").read_text())["renders"]["hi"]
                if r.get("status") != "uploaded":
                    log(f"{tag}: upload failed (try {st['tries']} of {MAX_TRIES})")
                    save_state(state)
                    continue
                st.update({"url": r["url"], "uploadedAt": dt.datetime.now().isoformat(timespec="minutes"),
                           "warning": r.get("warning")})
                save_state(state)
            if not st.get("url"):  # uploaded earlier but the note was not saved
                st["url"] = r["url"]
                save_state(state)
            vid = re.split(r"[/=]", st["url"].rstrip("/"))[-1]
            args = [PY, str(PIPE / "finish_video.py"), vid, "--public"]
            if st.get("warning"):  # thumbnail or subtitles failed at upload time: redo them first
                if ep.get("format") != "short" and (d / "thumb.png").exists():
                    args += ["--thumb", str(d / "thumb.png")]
                srt = next(d.glob("*.en.srt"), None)
                if srt:
                    args += ["--srt", str(srt)]
            res = ""
            for _ in range(3):  # a just-uploaded video can still be processing
                out = subprocess.run(args, env=ENV, capture_output=True, text=True, timeout=900)
                res = ((out.stdout + out.stderr).strip().splitlines() or [""])[-1]
                if "public=ok" in res:
                    break
                time.sleep(120)
            log(f"{tag} publish: {res}")
            if "public=ok" in res and "fail" not in res:
                st.update({"public": True, "publishedAt": dt.datetime.now().isoformat(timespec="minutes")})
                st.pop("warning", None)
                log(f"{tag}: now PUBLIC {st['url']}")
            save_state(state)
    finally:
        stop_chrome()


def main():
    WORK.mkdir(parents=True, exist_ok=True)
    DATA.mkdir(parents=True, exist_ok=True)
    if "--status" in sys.argv:
        for tag, st in load_state().items():
            print(f"{tag}: {'PUBLIC' if st.get('public') else 'not public yet'} {st.get('url', '')} tries={st.get('tries', 0)}")
        return
    with open(DATA / ".lock", "w") as lk:
        try:
            fcntl.flock(lk, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            log("another tick is still running")
            return
        tick()


if __name__ == "__main__":
    main()
