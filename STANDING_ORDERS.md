# Standing orders (from the user): read before every film and every change

Given by the user between 20 and 28 Dec 2026, on earlier films and on this channel. The user will not repeat them. What this channel's own rules say (`channels/motivation/RULES.md`, `kit/flat2d/STYLE.md`) wins over this file.
Numbers are the old ones, so older notes still point to the right place. Orders about voices, Hindi or English and the 3D world were removed on 28 Dec 2026; they live on in the original `3d-cutout-shorts` repository.

## 1. Never render without the user's consent
Planning, code and measuring need none. When a render helps, say in one line what and how long, and wait. A clear "go", "build it" or "make it" for a film covers its test pictures and its render.

## 2. Full QA before showing anything
Never spend the user's time or usage on unchecked work. Collect every fault of one pass, fix them together, check once more, then show. The order: `tools/qa.mjs`, stills of every moment, the full render, `inspector/film_check.py`, then your own eyes on every sheet.

## 4b. One continuous camera carries the story
"One camera carrying the story" is what the user praised most often. No cuts, fades, flashes or wipes to change place: he runs there. The one exception is story darkness (his heart goes out).

## 5 and 16. Real people, real steps
"Stop making them glide: we need to feel they are walking, running." Planted feet, weight, knees that bend, a start and a stop. No swinging like a pendulum, no floating, no sinking. A footstep sound on every plant. Speed as in rule M6.

## 6. Every film better than the last
After each film add a dated note to `channels/motivation/NOTES.md`: what the user praised (keep), what they flagged (rule), one thing to push next.

## 7. Cloud or PC?
2D films render in about two minutes on the cloud, so render there and say so. Ask only if a render would take longer than 10 minutes.

## 8. Action from the first frame
Frame 0 is in the middle of something. Something clear happens in each of the first four seconds.

## 9. Read first
`START_HERE.md` and what it lists, before any work, in every chat.

## 10. Measure, and lock what passes
Looking alone missed too much. `node tools/qa.mjs videos/<slug>` measures; `lock` remembers the parts the user approved, and LOCK BROKEN means an edit changed one: undo it or ask. **A fault the numbers missed is a bug in the numbers:** add a test for it.

## 11. Sound is half of a film without a voice
Made by code after the picture (`guide/audio.md`). Every sound lands on the frame of the contact. It never needs a new render.

## 12. Finish every effect: contact, reaction, aftermath
"Go an extra mile." Nothing stops at first contact or switches off by itself: water splashes and runs off, fire is put out by someone and leaves smoke, broken things leave pieces. Look at the contact, 0.2 s after and 1 s after.

## 13. Characters feel things
"Make the character shout, cry, this way they look more alive." Everyone on screen has a feeling, a cause and something they do about it, crowds too. Nobody just stands and watches. Feelings build, and the peak is held at least 0.4 s so a phone viewer sees it.

## 15. Hands
A hand is always joined to its shoulder, never missing, and in front of what it holds. Nothing moves by itself: something lifted, thrown or pushed has a hand on it when it moves.

## 25. New place, new objects, new idea in every film
The hero, the scarf, the heart and the style stay (they are the channel). The setting, the obstacles and the turn are new. `bash tools/made.sh` lists what exists.

## 26. People really sit
Hips on the seat, knees bent, never pushed through the furniture.

## 27. The camera never bobs
"It should never happen again." Up or down only when the story goes up or down. No shake "for weight" except a short one on a big hit.

## 28. The loud thing on screen must be heard
"I can't hear the helicopter." Name the film's big sounds in `hero.json`, let them be heard coming, loudest at the hit, with room around them. Measured above 180 Hz: a phone plays nothing deeper.

## 30. One chat, one film
Work only in your own `videos/<slug>/`. Do not touch a film another chat is making (the list in `STATUS.md`). What the user says goes into that film's folder first; when it is finished, ask which of it becomes a rule.

## 31. The Inspector
Nobody judges their own film. `inspector/README.md`.

## 32. Only code goes to GitHub
Finished films stay out; the lock in `tools/hooks` stops them (`git config core.hooksPath tools/hooks`).

## 33. How to talk to the user
Simple English, short, honest about what was not checked. One question at a time. For matters of taste show several clearly different pictures side by side. Follow the agreed order and add no extra steps. Files light enough for YouTube, under 95 MB.
