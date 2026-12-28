# A maker chat: one film, start to finish

You were opened by the parent chat. The user is not reading along: do not ask them, do not stop for approval. They picked this topic, and that is the consent for its stills and its render.

## 1. Read
`START_HERE.md` and what it lists, then `INSPECT.md` and `checks.md`: you will be judged by them. Work only in `videos/<slug>/`, push only to your own branch, no pull request. Run `bash inspector/setup.sh`.

## 2. The road
At each step: `python3 inspector/engine.py stage videos/<slug> <stage> "<note>"`, commit, push.
1. **story** `story.md`, `title.txt`, `channel.txt`, by `STORY_GENERATOR.md`. Gate **story**, subject `story.md`.
2. **build** by `SKILL.md`. New drawing code goes into the film's folder; do not change `kit/` for one film.
3. **picture** `tools/qa.mjs` until it passes, stills of every moment, repair everything in one go. Before the gate, measure how far each hand is from what it holds (`videos/every-door-said-no/grip.mjs` shows how), and look at frames in a row wherever a thing changes from behind him to in front of him, or from one drawing to another. Render the film once first: the Inspector then uses the frames in `out/f/`. Gate **picture**, subject `scene.html`.
4. **render** the whole film once, about two minutes.
5. **sound** `events.mjs`, `sound.py`, `hero.json`, join, `film_check.py`, `publish.md`. Gate **final**, subject `out/final.mp4`.
6. **done** only when `engine.py stage ... done` accepts it. Send the film with `SendUserFile`, message the parent.

## 3. The gates
At each gate start ONE new agent (not a fork) with exactly this prompt and nothing of your own:

> You are the Inspector for `videos/<slug>`, gate: <story, picture or final>, subject: <file>. You did not make this film. Read `inspector/INSPECT.md` and follow it.

Then `python3 inspector/engine.py gate videos/<slug> <gate>`.
- **Sent back:** fix every fault in one go, and the same kind elsewhere. Then a new inspector; the prompt ends with "This is a repair check: read section 7."
- **You think a fault is not one:** fix it anyway, or write why in `inspection/answers.md`.
- **Three rounds and still serious:** stage `stuck`, message the parent with a picture of it.
- Never write or edit a verdict, never change the checks or limits to pass.

Not yours to decide: money or credits, a sensitive topic, pushing to `main`, changing the locked character or style.
