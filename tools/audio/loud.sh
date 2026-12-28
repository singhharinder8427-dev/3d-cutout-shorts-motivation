#!/usr/bin/env bash
# out/sound_raw.wav -> out/sound.wav at -13.5 LUFS:  bash tools/audio/loud.sh videos/<slug>
set -e; o="$1/out"; I=$(ffmpeg -hide_banner -i "$o/sound_raw.wav" -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}'); G=$(python3 -c "print(round(-13.5-($I),2))"); ffmpeg -y -loglevel error -i "$o/sound_raw.wav" -af "volume=${G}dB,alimiter=limit=0.87:level=false" -ar 48000 "$o/sound.wav"; echo "gain $G dB"
