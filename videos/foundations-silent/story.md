# Nobody Claps for Foundations, without a voice
The user, 28 Dec 2026: "Make it voiceless." Same story as `videos/foundations/`, told by pictures and sound only. About 34 s.

- Texts on screen: YEAR 1, YEAR 3, "Nobody claps for foundations.", "Until the storm."
- New opening: his dirt hits the neighbour in the face in the first second and everyone laughs.
- `SPD` in `motion.js` maps film time to story time: waits are shorter, the hand on the glowing stone is longer.
- Sound: `node events.mjs` writes every moment that makes a sound, `python3 sound.py` (needs numpy) makes the whole soundtrack in code, then ffmpeg sets -14 LUFS. Each row of stones is one note, so the climbing light plays the tune. Silence when nobody claps and before the light.
