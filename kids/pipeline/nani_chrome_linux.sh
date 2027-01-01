#!/bin/bash
# Server version of nani_chrome.sh: starts (or reuses) the Nani Chrome window on the virtual display
# with a local-only debugging port 9334. Its profile (/opt/nani/profile) keeps the YouTube sign-in.
PROFILE="${NANI_PROFILE:-/opt/nani/profile}"
if curl -s --max-time 3 http://127.0.0.1:9334/json/version >/dev/null; then echo "already running"; exit 0; fi
export DISPLAY="${DISPLAY:-:98}"
setsid nohup google-chrome --user-data-dir="$PROFILE" --remote-debugging-port=9334 --remote-debugging-address=127.0.0.1 \
  --no-first-run --no-default-browser-check --disable-dev-shm-usage --lang=en-US --window-size=1400,900 \
  --disable-features=Translate,MediaRouter,OptimizationHints --password-store=basic \
  --disable-gpu --disable-extensions --disable-background-networking --renderer-process-limit=2 --disable-component-update "${1:-about:blank}" >/dev/null 2>&1 &
for i in {1..30}; do curl -s --max-time 2 http://127.0.0.1:9334/json/version >/dev/null && { echo started; exit 0; }; sleep 1; done
echo "failed to start"; exit 1
