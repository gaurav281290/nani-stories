#!/usr/bin/env python3
"""After an upload: set the custom thumbnail and add timed English subtitles to a video,
through the Nani Chrome profile (port 9334). Needs a phone-verified channel for thumbnails.

Usage: .venv/bin/python kids/pipeline/finish_video.py VIDEO_ID [--thumb thumb.png] [--srt file.en.srt] [--public]
Prints one line: thumb=ok|skip|fail subs=ok|skip|fail
"""
import argparse
import asyncio
import os
from pathlib import Path

from playwright.async_api import async_playwright

CDP = "http://127.0.0.1:9334"
SHOTS = Path(os.environ.get("NANI_SHOTS", Path(__file__).resolve().parent.parent / "logs" / "upload-shots"))


async def set_thumb(ctx, vid, thumb):
    pg = await ctx.new_page()
    try:
        await pg.goto(f"https://studio.youtube.com/video/{vid}/edit", wait_until="domcontentloaded")
        await pg.wait_for_timeout(9000)
        async with pg.expect_file_chooser(timeout=10000) as fc:
            await pg.get_by_text("Upload file", exact=True).first.click()
        await (await fc.value).set_files(thumb)
        await pg.wait_for_timeout(6000)
        await pg.locator("ytcp-button#save").click()
        await pg.wait_for_timeout(8000)
        return "ok"
    except Exception as e:
        SHOTS.mkdir(parents=True, exist_ok=True)
        await pg.screenshot(path=str(SHOTS / f"thumb-fail-{vid}.png"))
        print("thumb error:", str(e)[:200])
        return "fail"
    finally:
        await pg.close()


async def add_subs(ctx, vid, srt, video_lang="Hindi", sub_lang="English"):
    pg = await ctx.new_page()
    try:
        await pg.goto(f"https://studio.youtube.com/video/{vid}/translations", wait_until="domcontentloaded")
        await pg.wait_for_timeout(9000)
        if await pg.get_by_text("Set language").count():  # video language not set yet
            await pg.get_by_text("Set language").first.click()
            await pg.wait_for_timeout(1500)
            await pg.locator("tp-yt-paper-item:visible").filter(has_text=video_lang).first.click()
            await pg.wait_for_timeout(1000)
            await pg.get_by_role("button", name="Confirm").click()
            await pg.wait_for_timeout(5000)
        main = pg.locator("#main").first
        if sub_lang not in await main.inner_text():
            await pg.get_by_text("Add language", exact=True).first.click()
            await pg.wait_for_timeout(1500)
            await pg.locator("tp-yt-paper-item:visible").filter(has_text=sub_lang).first.click()
            await pg.wait_for_timeout(3000)
        # Studio UI since 2026-12-17: adding a language opens a per-language dialog with a
        # "Manual subtitles  [Add]" row; its Add button opens the subtitle editor.
        manual = pg.get_by_text("Manual subtitles", exact=True)
        if not await manual.count():
            # language row already exists: open its dialog from the table row
            await pg.locator("#main").get_by_text(sub_lang, exact=True).last.click()
            await pg.wait_for_timeout(3000)
        if await manual.count():
            dlg_text = await pg.locator("body").inner_text()
            seg = dlg_text[dlg_text.find("Manual subtitles"):][:80]
            if "Published" in seg:  # already there: never touch the existing track's menu (it holds Delete)
                return "ok"
            btn = pg.locator("xpath=//*[normalize-space(text())='Manual subtitles']/ancestor::*[.//button][1]//button").first
            if not await btn.count():
                btn = pg.locator("ytcp-button:visible, button:visible").filter(has_text="Add").last
            await btn.click()
            await pg.wait_for_timeout(3000)
        else:  # older UI: the new language is the first row; its Subtitles cell opens the editor
            await pg.mouse.move(473, 218)
            await pg.wait_for_timeout(1000)
            await pg.mouse.click(473, 218)
            await pg.wait_for_timeout(3000)
        await pg.get_by_text("Upload file", exact=True).first.click()
        await pg.wait_for_timeout(2500)
        wt = pg.get_by_text("With timing", exact=True)
        if await wt.count():
            await wt.first.click()
            await pg.wait_for_timeout(800)
        async with pg.expect_file_chooser(timeout=10000) as fc:
            await pg.get_by_role("button", name="Continue").last.click()
        await (await fc.value).set_files(srt)
        await pg.wait_for_timeout(7000)
        await pg.get_by_role("button", name="Publish").last.click()
        await pg.wait_for_timeout(8000)
        text = await main.inner_text()
        row = text[text.find(sub_lang):][:60]
        return "ok" if "Published" in row else "fail"
    except Exception as e:
        SHOTS.mkdir(parents=True, exist_ok=True)
        await pg.screenshot(path=str(SHOTS / f"subs-fail-{vid}.png"))
        print("subs error:", str(e)[:200])
        return "fail"
    finally:
        await pg.close()


async def make_public(ctx, vid):
    """Switch a video to Public and confirm it (Made for kids must already be set)."""
    pg = await ctx.new_page()
    try:
        await pg.goto(f"https://studio.youtube.com/video/{vid}/edit", wait_until="domcontentloaded")
        await pg.wait_for_timeout(9000)
        if await pg.locator("tp-yt-paper-radio-button[name='VIDEO_MADE_FOR_KIDS_MFK']").get_attribute("aria-checked") != "true":
            print("not made for kids - refusing to publish")
            return "fail"
        await pg.locator("ytcp-video-metadata-visibility").first.click()
        await pg.wait_for_timeout(2500)
        await pg.locator("tp-yt-paper-radio-button[name='PUBLIC']").first.click()
        await pg.wait_for_timeout(1000)
        await pg.get_by_role("button", name="Done").last.click()
        await pg.wait_for_timeout(2000)
        await pg.locator("ytcp-button#save").click()
        await pg.wait_for_timeout(8000)
        await pg.reload(wait_until="domcontentloaded")
        await pg.wait_for_timeout(9000)
        vis = await pg.locator("ytcp-video-metadata-visibility").first.inner_text()
        return "ok" if "Public" in vis else "fail"
    except Exception as e:
        print("publish error:", str(e)[:200])
        return "fail"
    finally:
        await pg.close()


async def finish(vid, thumb=None, srt=None, public=False):
    async with async_playwright() as p:
        b = await p.chromium.connect_over_cdp(CDP)
        ctx = b.contexts[0]
        t = await set_thumb(ctx, vid, thumb) if thumb else "skip"
        s = await add_subs(ctx, vid, srt) if srt else "skip"
        pub = await make_public(ctx, vid) if public else "skip"
        return t, s, pub


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("video_id")
    ap.add_argument("--thumb")
    ap.add_argument("--srt")
    ap.add_argument("--public", action="store_true", help="switch to Public after thumbnail/subtitles")
    a = ap.parse_args()
    t, s, pub = asyncio.run(finish(a.video_id, a.thumb, a.srt, a.public))
    print(f"thumb={t} subs={s} public={pub}")
