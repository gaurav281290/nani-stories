#!/usr/bin/env python3
"""Upload Nani's Story Garden episodes to YouTube Studio through the dedicated
"Nani" Chrome profile (kids/pipeline/nani_chrome.sh, debugging port 9334).

Adapted from the AiLeap uploader, with these kids-channel rules:
  * every video is marked "Yes, it's made for kids" (COPPA) - never "not made for kids"
  * altered/synthetic-content question answered "No" (hand-drawn cartoon, no realistic people)
  * a video (slug + language) found in kids/uploads.csv is never uploaded again
  * default visibility is PRIVATE unless --public or a publish_at is given (review first)

Usage:
    .venv/bin/python kids/pipeline/upload_kids.py kids/episodes/<slug>/episode.json [--public | --publish-at ...]

The channel is Hindi-only (since 2026-12-17): default language "hi"; after each upload the custom
thumbnail (long videos) and the English .en.srt subtitles are added automatically.

Needs kids/pipeline/channel.json: {"channel_id": "UC..."} (filled in after the channel is created).
"""
import argparse
import asyncio
import csv
import datetime as dt
import json
import os
import re
import subprocess
import sys
from pathlib import Path

from playwright.async_api import async_playwright, Page

sys.path.insert(0, str(Path(__file__).resolve().parent))
from finish_video import add_subs, set_thumb  # noqa: E402

KIDS = Path(__file__).resolve().parent.parent
CDP = "http://127.0.0.1:9334"
SHOTS = Path(os.environ.get("NANI_SHOTS", KIDS / "logs" / "upload-shots"))
LEDGER = Path(os.environ.get("NANI_LEDGER", KIDS / "uploads.csv"))


def already_uploaded(slug: str, lang: str) -> bool:
    if not LEDGER.exists():
        return False
    with open(LEDGER) as f:
        return any(r.get("slug") == slug and r.get("lang") == lang for r in csv.DictReader(f))


def log_csv(v: dict) -> None:
    new = not LEDGER.exists()
    with open(LEDGER, "a", newline="") as f:
        w = csv.writer(f)
        if new:
            w.writerow(["date", "slug", "lang", "format", "title", "url", "visibility"])
        w.writerow([dt.date.today().isoformat(), v["slug"], v["lang"], v.get("format", ""), v["title"], v["url"], v["visibility"]])


async def type_into(page: Page, box, text: str):
    await box.click()
    await page.keyboard.press("ControlOrMeta+A")
    await page.keyboard.press("Backspace")
    for i, line in enumerate(text.split("\n")):
        if i:
            await page.keyboard.press("Shift+Enter")
        if line:
            await page.keyboard.insert_text(line)


async def upload_one(page: Page, channel: str, v: dict) -> str:
    await page.goto(f"https://studio.youtube.com/channel/{channel}/videos/upload?d=ud")
    await page.wait_for_timeout(5000)
    for t in ("Continue", "Got it", "Dismiss"):
        b = page.get_by_role("button", name=t).filter(visible=True)
        if await b.count():
            await b.first.click()
            await page.wait_for_timeout(500)
    await page.locator("input[type=file]").first.set_input_files(v["file"])

    title_box = page.locator("#title-textarea #textbox")
    try:
        await title_box.wait_for(timeout=60000)
    except Exception:
        body = (await page.locator("body").inner_text()).lower()
        if "limit" in body:
            raise RuntimeError("UPLOAD_LIMIT: YouTube says the upload limit is reached")
        raise
    await page.wait_for_timeout(2000)
    await type_into(page, title_box, v["title"][:100])
    await type_into(page, page.locator("#description-textarea #textbox"), v["description"][:4900])

    # thumbnail + subtitles are added after the upload (finish_video.py)

    # COPPA: always made for kids
    mfk = page.locator("tp-yt-paper-radio-button[name='VIDEO_MADE_FOR_KIDS_MFK']")
    await mfk.scroll_into_view_if_needed()
    await mfk.click()
    await page.wait_for_timeout(500)
    if await mfk.get_attribute("aria-checked") != "true":
        raise RuntimeError("could not set 'made for kids' - stopping instead of publishing wrongly")

    await page.locator("#toggle-button").filter(visible=True).first.click()  # Show more
    await page.wait_for_timeout(1000)
    ai_no = page.get_by_role("radio", name="No", exact=True)
    if await ai_no.count():
        await ai_no.first.scroll_into_view_if_needed()
        await ai_no.first.click()

    tags = v.get("tags") or []
    if tags:
        tag_input = page.get_by_role("textbox", name="Tags")
        await tag_input.scroll_into_view_if_needed()
        await tag_input.click()
        await page.keyboard.insert_text(",".join(t.replace(",", " ") for t in tags)[:480] + ",")

    for _ in range(3):
        await page.locator("#next-button").click()
        await page.wait_for_timeout(1500)

    if v.get("publish_at"):
        when = dt.datetime.fromisoformat(v["publish_at"])
        await page.locator("#second-container-expand-button, #schedule-radio-button").first.click()
        await page.wait_for_timeout(800)
        await page.locator("#datepicker-trigger").click()
        date_in = page.locator("ytcp-date-picker input").filter(visible=True).first
        await date_in.fill(when.strftime("%b %-d, %Y"))
        await page.keyboard.press("Enter")
        time_in = page.locator("#time-of-day-container input").first
        await time_in.fill(when.strftime("%-I:%M %p"))
        await page.keyboard.press("Enter")
        v["visibility"] = f"scheduled {v['publish_at']}"
    else:
        name = "PUBLIC" if v.get("public") else "PRIVATE"
        await page.locator(f"tp-yt-paper-radio-button[name='{name}']").click()
        v["visibility"] = name.lower()

    link = page.locator(
        "ytcp-uploads-dialog a[href*='youtu.be/'], ytcp-uploads-dialog a[href*='/shorts/'], "
        "ytcp-uploads-dialog a[href*='watch?v=']").first
    await link.wait_for(state="attached", timeout=120000)
    url = (await link.get_attribute("href")) or (await link.inner_text())

    status_text = await page.locator("ytcp-uploads-dialog").inner_text()
    if "Claimed content found" in status_text or "Copyright claim" in status_text:
        v["warning"] = "YouTube found claimed (copyrighted) content in this video"

    done = page.locator("#done-button")
    for _ in range(180):
        if await done.get_attribute("aria-disabled") == "false":
            break
        await page.wait_for_timeout(5000)
    await done.click()
    await page.wait_for_timeout(4000)
    try:
        await page.get_by_role("button", name="Close", exact=True).filter(visible=True).first.click(timeout=8000)
    except Exception:
        pass
    return url.strip()


async def run(channel: str, videos: list[dict], on_done) -> None:
    subprocess.run([os.environ.get("NANI_CHROME", str(KIDS / "pipeline/nani_chrome.sh"))], check=True)  # server: nani_chrome_linux.sh
    SHOTS.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.connect_over_cdp(CDP)
        page = await browser.contexts[0].new_page()
        await page.set_viewport_size({"width": 1400, "height": 900})
        try:
            for v in videos:
                try:
                    v["url"] = await upload_one(page, channel, v)
                    v["status"] = "uploaded"
                    vid = re.split(r"[/=]", v["url"].rstrip("/"))[-1]
                    ctx = browser.contexts[0]
                    t = await set_thumb(ctx, vid, v["thumb"]) if v.get("thumb") and v.get("format") != "short" else "skip"
                    sub = await add_subs(ctx, vid, v["srt"]) if v.get("srt") else "skip"
                    if "fail" in (t, sub):
                        v["warning"] = f"thumbnail {t}, subtitles {sub} - redo with finish_video.py"
                except Exception as e:
                    shot = SHOTS / f"{v['slug']}-{v['lang']}-{dt.datetime.now():%H%M%S}.png"
                    await page.screenshot(path=str(shot))
                    v["status"] = "upload_failed"
                    v["error"] = f"{e!s:.300} (screenshot {shot})"
                on_done(v)
        finally:
            await page.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("episode")
    ap.add_argument("--lang", action="append")
    ap.add_argument("--public", action="store_true")
    ap.add_argument("--publish-at", help="YYYY-MM-DDTHH:MM (local time)")
    a = ap.parse_args()
    channel = json.loads((KIDS / "pipeline/channel.json").read_text())["channel_id"]
    ep_path = Path(a.episode).resolve()
    ep = json.loads(ep_path.read_text())
    meta_file = ep_path.parent / "upload.json"  # titles/descriptions/tags per language
    metas = json.loads(meta_file.read_text()) if meta_file.exists() else ep.get("upload", {})
    todo = []
    for lang in a.lang or ep.get("langs", ["hi"]):
        r = ep.get("renders", {}).get(lang, {})
        if r.get("status") not in ("rendered", "upload_failed") or not r.get("file"):
            print(f"{lang}: skipped (status {r.get('status')})"); continue
        if already_uploaded(ep["slug"], lang):
            print(f"{lang}: already in uploads.csv - not uploading twice"); continue
        meta = metas[lang]
        todo.append({"slug": ep["slug"], "lang": lang, "format": ep.get("format"), "file": r["file"], "thumb": r.get("thumb"),
                     "srt": next((str(f) for f in Path(r["file"]).parent.glob("*.en.srt")), None) if lang != "en" else None,
                     "title": meta["title"], "description": meta["description"], "tags": meta.get("tags", []),
                     "public": a.public, "publish_at": a.publish_at or meta.get("publish_at")})

    def save(v):
        r = ep["renders"][v["lang"]]
        for k in ("status", "url", "error", "warning", "visibility"):
            if k in v:
                r[k] = v[k]
        ep_path.write_text(json.dumps(ep, indent=2, ensure_ascii=False))
        if v["status"] == "uploaded":
            log_csv(v)
        print(f"{v['lang']}: {v['status']} {v.get('url', v.get('error', ''))} {v.get('warning', '')}")

    asyncio.run(run(channel, todo, save))


if __name__ == "__main__":
    main()
