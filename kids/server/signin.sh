#!/bin/bash
# Run as root on the server: opens the Nani Chrome on YouTube Studio and the private VNC view,
# so the owner can sign in once through an SSH tunnel. "signin.sh stop" closes the view again.
set -e
if [ "${1:-}" = stop ]; then systemctl stop nani-vnc.service; pkill -u nani -f "user-data-dir=/opt/nani/profile" || true; systemctl start nani-publisher.timer; echo "view closed"; exit 0; fi
systemctl stop nani-publisher.timer
sudo -u nani env DISPLAY=:98 XAUTHORITY=/opt/nani/state/Xauthority NANI_PROFILE=/opt/nani/profile /opt/nani/repo/kids/pipeline/nani_chrome_linux.sh "https://studio.youtube.com"
systemctl start nani-vnc.service
echo "ready for sign-in"
