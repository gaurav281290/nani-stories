#!/bin/bash
# One-time setup of the Nani uploader on the server (run as root). Safe to run again.
# Separate from AiLeap: own user "nani", own virtual display :98, own Chrome profile, own timer.
set -euo pipefail
id nani >/dev/null 2>&1 || useradd --system --home-dir /opt/nani --shell /usr/sbin/nologin nani
mkdir -p /opt/nani/{profile,work,vnc}
[ -d /opt/nani/repo/.git ] || git clone -q https://github.com/gaurav281290/nani-stories /opt/nani/repo
git -C /opt/nani/repo pull -q --ff-only
[ -x /opt/nani/venv/bin/python ] || python3 -m venv /opt/nani/venv
/opt/nani/venv/bin/pip install -q --upgrade playwright==1.65.3
if [ ! -s /opt/nani/vnc/passwd ]; then
  pw=$(head -c 12 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 8)
  x11vnc -storepasswd "$pw" /opt/nani/vnc/passwd >/dev/null 2>&1
  umask 077; echo "$pw" > /root/nani-vnc-password.txt
fi
chown -R nani:nani /opt/nani; chmod 700 /opt/nani/vnc
cp /opt/nani/repo/kids/server/nani-*.service /opt/nani/repo/kids/server/nani-*.timer /etc/systemd/system/
systemctl daemon-reload
systemctl enable --now nani-xvfb.service
echo "setup done"
