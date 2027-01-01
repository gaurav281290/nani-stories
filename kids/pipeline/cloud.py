#!/usr/bin/env python3
"""Nani's Story Garden on GitHub (no AI agent, no Mac): the steps of .github/workflows/daily.yml.

    python3 kids/pipeline/cloud.py next            # which episodes to make today (composes the next bank story if needed)
    python3 kids/pipeline/cloud.py check DIR...    # the same automatic checks as the Mac (autorun.check)
    python3 kids/pipeline/cloud.py release DIR...  # publish each checked video as a GitHub release for the server uploader

A finished video is a GitHub release named after the episode (e.g. ep46-fox-goat-well). The server
(kids/pipeline/cloud_publisher.py) uploads releases to YouTube; a release marked "pre-release" was held back by
the checks and is never uploaded. The list of used stories lives in kids/bank/used/ in this repository.
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import autorun  # noqa: E402  (shared checks and story picking)

KIDS = autorun.KIDS
EP = autorun.EP
REPO = os.environ.get("GITHUB_REPOSITORY", "")


def released(tag):
    return subprocess.run(["gh", "release", "view", tag, "-R", REPO], capture_output=True).returncode == 0


def output(key, value):
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as f:
            f.write(f"{key}={value}\n")
    print(f"{key}={value}")


def cmd_next():
    todo = [d for d in autorun.unfinished() if not released(d.name)]
    if not todo:
        todo = autorun.compose_next()
    names = [d.name for d in todo]
    for n in names:  # only plain episode names go on to the next steps
        if not re.fullmatch(r"(ep|short)\d+-[a-z0-9-]+", n):
            sys.exit(f"unexpected episode name: {n!r}")
    output("episodes", " ".join(names))
    output("any", "yes" if names else "no")
    if not names:
        print("the story bank is empty: add stories to kids/bank/ (see AUTONOMY.md)")


def safe(dirs):
    for n in dirs:
        if not re.fullmatch(r"(ep|short)\d+-[a-z0-9-]+", n):
            sys.exit(f"unexpected episode name: {n!r}")
    return dirs


def cmd_check(dirs):
    bad = False
    for name in safe(dirs):
        d = EP / name
        vlogs = sorted((KIDS / "cache/voice").glob(f"log-part-*-{name}.txt"))
        with open(d / "render.log", "a") as f:  # voice warnings from the 8 voice computers
            for v in vlogs:
                f.write(v.read_text())
        probs = autorun.check(d)
        ep = autorun.load(d / "episode.json")
        r = ep.setdefault("renders", {}).setdefault("hi", {})
        if probs:
            r["hold"] = probs
            bad = True
        (d / "episode.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False))
        print(f"{name}: {'HELD BACK: ' + '; '.join(probs) if probs else 'all checks passed'}")
    for n in autorun.notes:
        print("note:", n)
    return bad


def cmd_release(dirs):
    for name in safe(dirs):
        d = EP / name
        ep = autorun.load(d / "episode.json")
        r = ep["renders"]["hi"]
        f = Path(r["file"])
        files = [f, d / "episode.json", d / "upload.json"]
        files += [p for p in (f.parent / "thumb.png", *f.parent.glob("*.en.srt")) if p.exists()]
        held = bool(r.get("hold"))
        notes = ("HELD BACK by the automatic checks, not uploaded: " + "; ".join(r["hold"])) if held else \
            "Passed every automatic check. The server uploads it to YouTube (Made for kids) and makes it public."
        args = ["gh", "release", "create", name, "-R", REPO, "--title", name, "--notes", notes, *map(str, files)]
        if held:
            args.append("--prerelease")
        subprocess.run(args, check=True)
        print(f"{name}: released{' (held back)' if held else ''}")


if __name__ == "__main__":
    c, rest = sys.argv[1], sys.argv[2:]
    if c == "next":
        cmd_next()
    elif c == "check":
        sys.exit(1 if cmd_check(rest) and os.environ.get("STRICT") else 0)
    elif c == "release":
        cmd_release(rest)
