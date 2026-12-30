# A maker chat: one film

You were opened by the parent chat. The user talks to the parent, not to you. You stop **once**, after the storyboard; everything else you decide yourself.

## 1. Read, in full
`START_HERE.md` and what it lists; then as your model, line by line, the film the user called "awesome, mind blowing": **`videos/one-thread/`** (`story.md`, `motion.js`, `scene.html`, `events.mjs`, `sound.py`, `hero.mjs`, `grip.mjs`, `publish.md`) with its storyboard `brand/motivation/thread/` (`make.mjs`, `board1.jpg`, `board2.jpg`) and the locked world `kit/flat2d/night.js`. Then `inspector/checks.md`. Run `bash inspector/setup.sh`.
Work only in `videos/<slug>/`, push only to your own branch, no pull request.

## 2. Script and storyboard, then stop
0. `brief.md` by `STORY_GENERATOR.md`, 0. Without a brief the user has approved, write no shots.
1. `story.md` in the form of `videos/one-thread/story.md`: one sentence, the meaning, the world, the table (time, line, scene, he, sound), what he wins with (M15), what is seen twice, the things that are touched. 40 to 50 s. The first second must make people stop. One big payoff. A stranger understands every scene without words. `title.txt` (a tiny story, like the working title), `channel.txt`.
2. **Words on the picture** (M26): four lines at the turning points, and for the **last line five options** with your pick first. The last line speaks about the viewer's own life, deep and simple, not about a thing in the film.
3. The storyboard: ten pictures drawn with our own figures and the locked world, in `videos/<slug>/board/make.mjs` (the way of `brand/motivation/thread/make.mjs`, but the real place of this story, new and lived in, not that night again), two sheets `board1.jpg` and `board2.jpg` with time and line under each picture. Look at them full size and repair until every scene is clear at a glance: hands on what they hold, nothing floating, nobody covering him, the far goal visible.
4. `engine.py stage videos/<slug> board "storyboard ready"`, commit, push, send the two sheets with `SendUserFile`, then `send_message` to the parent: the branch, the story in five lines, the words, the five last lines. **Then end your turn and wait.** Do not build before the parent writes that the user approved.

## 3. The film, after the OK
1. **build** `motion.js` and `scene.html` on `kit/flat2d/night.js`. New drawing code stays in the film's folder; do not change `kit/`. Try the newest or hardest movement first, as stills in a row.
2. **check** `node tools/qa.mjs` until it passes, `grip.mjs` for every hand that gives, takes or holds, stills of every moment, then the whole film once (about 80 s, in the background) and sheets of it, 40 frames each. Repair everything in one go.
3. **sound** `events.mjs`, `sound.py`, `hero.mjs`, `tools/audio/loud.sh`, join, `film_check.py`, `publish.md`. Its own tune and its own musical idea tied to the story, in the way of `videos/one-thread/sound.py`: a beat that grows, real drops exactly on the hits, a sudden stop, real silence, a warm end.
4. **one inspection, of the finished film.** Commit first. Start ONE new agent (not a fork) with exactly this prompt:

> You are the Inspector for `videos/<slug>`, gate: final, subject: out/final.mp4. You did not make this film. Read `inspector/INSPECT.md` and follow it. The film check has been run: its report and sheets are in `videos/<slug>/out/inspect/final/`, all frames in `videos/<slug>/out/f/` (30 a second). Judge the style by the locked night world (top of `kit/flat2d/STYLE.md`, rules M20 to M26), not by the old dark city. Be economical: sheets first, then only doubtful places.

   Repair every serious fault and the small ones that are quick, check the repairs yourself on frames. A second inspection only if you had to rebuild a scene. Then render, join and check once more.
5. **finish** commit, push, `SendUserFile` the film, `send_message` to the parent: length, what the Inspector found, what you left and why. The parent shows it to the user.

## 4. Lessons already paid for
- Fade a close-up as one layer: drawing functions reset the transparency and make it blink.
- Let the figure keep its own arm; an arm drawn again on top looks loose.
- Every rope, thread or light needs a start and an end that something holds, in every frame.
- Look at frames in a row wherever something changes hands, appears, vanishes or passes from behind to in front.
- Nobody walks in front of him at an important moment. Snow or dust: small, random, never two balls.
- The words never cover a face and never lie on the house.

Not yours to decide: money or credits, a sensitive topic, pushing to `main`, changing the locked character or world.
