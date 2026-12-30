# START HERE

**First of all read `channels/motivation/PLAN.md`: the fixed direction and the content pillars (user, 30 Dec 2026).** No film idea outside it.

**One channel: US motivation Shorts.** Flat 2D films without a voice, about a blue hero with an orange scarf and a glowing heart. The channel is **One Spark Left**.
Before you plan, write, build, render or answer anything about a film, read these, in this order:

1. `channels/motivation/STATUS.md`: what is finished and what comes next.
2. `channels/motivation/RULES.md`: the user's rules for this channel. They win over everything below.
3. `kit/flat2d/STYLE.md` and `kit/glow-heart/CHARACTER.md`: **locked.**
4. `STANDING_ORDERS.md`: how the user wants to work.
5. `SKILL.md`: the steps and the STOP points.
6. When you need them: `STORY_GENERATOR.md` (ideas and stories), `DIRECTOR_NOTES.md` (craft), `guide/audio.md` (sound), `channels/motivation/NOTES.md` (research and feedback), `inspector/README.md` (checking; several films at once).

Start your first reply about a film with three short lines: the last film, the newest rules, what you will not repeat.

## Don't repeat
- **A ghost:** he passes something that is still whole (test film, 28 Dec 2026).
- **An object nobody recognises** in one second (the sofa that looked like blocks).
- **Running fast over a short distance;** gliding, floating, swinging.
- **A win by force only.** He wins with something he gained earlier.
- **Too many colours, a crowd brighter than the hero, five places in one film** (Foundations).
- **A hero sound nobody hears,** or a beat so deep that a phone plays nothing.
- **A static opening. A bobbing or trembling camera.**
- **An effect that stops at first contact** or switches off by itself.
- **Judging motion from single stills,** or trusting numbers without looking.
- **An idea offered twice.** `bash tools/made.sh` first.
- **Extra steps nobody asked for,** long replies, more than one question.

## Where things are
| Folder | Holds |
|---|---|
| `kit/flat2d/` | the engine: `people.js` (poses, steps), `world.js` and `draw.js` (light, outlines, breaking things), `film.mjs` (render) |
| `kit/glow-heart/` | the hero, drawn |
| `videos/` | one folder per film; **start from `videos/one-thread/`** (the model since 29 Dec 2026; music also from `keep-it-lit`) |
| `tools/` | `qa.mjs` (numbers and locks), `made.sh`, the save lock, `audio/sfxlib.py` (over 100 sounds) |
| `inspector/` | the checking system |
| `brand/motivation/` | character and style pictures; name, logo and banner will go here |

The first films (`heavy-door`, `foundations`, `foundations-silent`, `test-glow-run`) were 3D. They are kept for their moves and stand on their own (`npm install` for three.js).
The older channels' films, 3D engine and rules were removed on 28 Dec 2026 at the user's wish. All of it is still in the original repository `3d-cutout-shorts`, which is never changed from here, and in this repository's history (commit `f0900f2`).
