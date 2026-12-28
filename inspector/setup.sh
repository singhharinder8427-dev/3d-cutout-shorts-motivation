#!/usr/bin/env bash
# Once per cloud machine: the save lock and the film checker's tools. Under a minute.
set -e; cd "$(dirname "$0")/.."
git config core.hooksPath tools/hooks; python3 tools/channels.py all
V=/home/user/venv; [ -x $V/bin/python ] || python3 -m venv $V
$V/bin/python -c 'import cv2, numpy' 2>/dev/null || $V/bin/pip -q install numpy opencv-python-headless
echo "ready. python: $V/bin/python"
