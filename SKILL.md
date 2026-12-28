---
name: motivation-shorts
description: Make a voiceless flat 2D motivation Short (1080x1920, 30 fps, 35 to 45 s) with the locked blue hero, his orange scarf and glowing heart, in a dark world whose outlines are lit by his heart. Story, build in code, measured checks, render, code-made sound. Use when asked to make, continue or fix a film of this channel.
---
# Making a film

Read `START_HERE.md` first.

**1. Idea and story.** `STORY_GENERATOR.md`. Folder `videos/<slug>/` with `channel.txt` (motivation), `title.txt`, `story.md`. **STOP: the user approves the story.** That also covers stills and the render, if they say go.

**2. Build.** Copy the shape of `videos/keep-it-lit/`.
- `motion.js` draws nothing: event times `E`, his speed, places found from where he is, clips from `people.js` and new ones, camera, slow motion, `SOLID`, `FLY`, `SEAT`, `ground`, `QUIET` for the tests. It must run in node.
- `scene.html` draws one frame: `window.draw = async i => ...`, `document.title = 'ready'` at the end. Shapes through `ob()`, broken things through `piece()`, labels through `label()`. Every frame must come out the same whatever was drawn before it.
- He is drawn by `kit/glow-heart/hero.js`; everyone else with `col: 'shade'`.

**3. Check.** `node tools/qa.mjs videos/<slug>` until QA PASSED. Stills of every moment, three around each hit, and a set with `--bare`: is every object clear without its label? Fix everything in one go.

**4. Render.** `node kit/flat2d/film.mjs video videos/<slug>`; look through it with `sheet`.

**5. Sound.** `guide/audio.md`: `events.mjs`, `sound.py`, then `film.mjs join`.

**6. Judge.** `hero.json`, then `/home/user/venv/bin/python inspector/film_check.py videos/<slug> videos/<slug>/out/final.mp4`. Open every sheet. For an important film start a fresh Inspector (`inspector/MAKER.md`, section 3).

**7. Show it.** Send `out/final.mp4`. Say what was measured and not heard. **STOP: the user's verdict.** Then `tools/qa.mjs lock` the approved parts, write the feedback down, push the code.
