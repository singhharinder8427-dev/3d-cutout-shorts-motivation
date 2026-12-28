# Sound for a film without a voice

Made after the picture, from the film's own times. A new sound never needs a new render. Example: `videos/keep-it-lit/`.

1. `node events.mjs` writes the film seconds of every event and footstep to `out/events.json`.
2. `python sound.py` (numpy) builds two layers, effects and music, from `tools/audio/sfxlib.py` and the small orchestra in the file, and writes `out/sound_raw.wav` with its loudness every 1.5 s.
3. Bring it to about -14 LUFS (never above -12.5):
   `ffmpeg -i out/sound_raw.wav -af "volume=<gain>dB,alimiter=limit=0.87:level=false" -ar 48000 out/sound.wav`
4. `node kit/flat2d/film.mjs join videos/<slug>`, then `hero.json` and `inspector/film_check.py`.

## The shape the user called perfect (Keep It Lit)
A low heartbeat of a beat from frame 1 · tension · **the music drops on the first big break** · under water and too sweet for the temptation · only drums and a rising string when he is pulled · a lullaby that goes out of tune for comfort · everything cut for the failure · **real silence in the black** · one note for the spark, one breath · full power for the return · a soft piano for the last picture.

## Rules
- Every sound on the frame of its contact; a hit is silence or a riser, then impact, then pieces falling.
- **Judge above 180 Hz:** a phone plays nothing deeper. The first beat of Keep It Lit was nearly all below that.
- The big sounds of the picture come first, music makes room for them (it ducks on each kick and hit).
- Nothing may ring into a silence.
- Sounds that exist: every name in `SFX` at the end of `sfxlib.py`; add one as a function there. All are our own, so there are no copyright claims. If a real recording is ever needed: freesound.org or bigsoundbank.com, CC0 only, with the source written down.
- We cannot hear. Say what was measured, and let the user judge.
