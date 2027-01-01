#!/bin/bash
# One-time setup of the Nani uploader on the server (run as root). Safe to run again.
# Separate from AiLeap: own user "nani", own virtual display :98, own Chrome profile, own timer.
set -euo pipefail
id nani >/dev/null 2>&1 || useradd --system --home-dir /opt/nani --shell /usr/sbin/nologin nani
mkdir -p /opt/nani/{profile,work,vnc,state}
chown root:root /opt/nani; chmod 755 /opt/nani
# code and programs must belong to root; anything else (e.g. from an older install) is thrown away and made fresh
for d in /opt/nani/repo /opt/nani/venv; do
  if [ -e "$d" ] && [ -n "$(find "$d" ! -user root -print -quit)" ]; then rm -rf "$d"; fi
done
[ -d /opt/nani/repo/.git ] || git clone -q https://github.com/gaurav281290/nani-stories /opt/nani/repo
git -C /opt/nani/repo pull -q --ff-only
[ -x /opt/nani/venv/bin/python ] || python3 -m venv /opt/nani/venv
/opt/nani/venv/bin/pip install -q --upgrade playwright==1.65.3
if [ ! -s /opt/nani/vnc/passwd ]; then
  pw=$(head -c 12 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 8)
  x11vnc -storepasswd "$pw" /opt/nani/vnc/passwd >/dev/null 2>&1
  umask 077; echo "$pw" > /root/nani-vnc-password.txt
fi
# code and programs belong to root; the uploader may only write its own data folders
chown root:root /opt/nani; chown -R root:root /opt/nani/repo /opt/nani/venv
chown -R nani:nani /opt/nani/profile /opt/nani/work /opt/nani/vnc /opt/nani/state; chmod 700 /opt/nani/vnc /opt/nani/profile
# the screen key is made by the uploader user itself (no root file work in its folder; the key never appears in a command line)
sudo -u nani bash -c 'umask 077; [ -s /opt/nani/state/Xauthority ] || printf "add :98 . %s\n" "$(mcookie)" | xauth -q -f /opt/nani/state/Xauthority source -'
cp /opt/nani/repo/kids/server/nani-*.service /opt/nani/repo/kids/server/nani-*.timer /etc/systemd/system/
systemctl daemon-reload
systemctl enable --now nani-guard.service
systemctl restart nani-xvfb.service; systemctl enable nani-xvfb.service
systemctl enable --now nani-publisher.timer
echo "setup done"
