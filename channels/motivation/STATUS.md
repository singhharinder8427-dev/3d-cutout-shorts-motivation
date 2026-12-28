# US motivation channel: where things stand

**Finished films:** none yet.

**Scripts written, waiting for the user (28 Dec 2026):**

| Folder | Title | State |
|---|---|---|
| `videos/seat-for-dad/` | The Seat He Saved for Dad | draft, not approved |
| `videos/outside-the-gym/` | He Couldn't Leave the Car | draft, not approved |
| `videos/rejection-planes/` | She Got 87 Rejection Letters | draft, not approved; paper planes may remind people of Disney's *Paperman* |

**Next:** the user picks one, then storyboard (STOP 3), build, board (STOP 4), render. Nothing has been rendered.

**Open questions for the user:** the channel's name; a recurring hero or new people each time.

**Order agreed with the user (28 Dec 2026):** 1. character style, 2. channel name, 3. logo and banner, 4. first film, 5. automation (adapt the Inspector Engine to films without a voice).
- Character style: four test pictures in `brand/motivation/styles/styles.jpg` (code beside it): 1 Paper Person, 2 Glow Heart, 3 Clay Kid, 4 Block Head. The user could not judge them behind the car, so full bodies on a plain background are in `brand/motivation/styles/full.jpg` (down and strong). **The user chose the Glow Heart idea (28 Dec 2026):** "I really liked the concept of glow heart, the head is good but the body is not what I like, I want it like the researched channels." Six slim bodies: `brand/motivation/styles/glow.jpg` (A line, B slim, C athlete, D bean, E lantern, F slim with scarf). **The user picked F, slim with scarf, and wants it flat like MindFrame:** "while running the other leg is shaded, I need something like this." Our own flat version (scarf, heart, face, far arm and leg one shade darker) with a full run cycle: `brand/motivation/styles/flat.jpg`, code `flat.mjs` (`hero(phase, look)`). Colours shown: navy, white, bright blue. **The user chose bright blue** (28 Dec 2026: "yes I like the bright blue"). **Motion test made at the user's request (28 Dec 2026):** flat character in a very simple 3D world, `videos/test-glow-run/` (6 s, silent, 1080x1920; about 1 minute to render on the cloud with `node render.mjs video 1`). **Approved and locked by the user** (`kit/glow-heart/CHARACTER.md`).
  - `motion.js` works out every pose in numbers (feet planted on real steps, scarf as a pulled rope, camera); `check.mjs` proves no foot slides or enters a step; `hero.js` draws him; `scene.html` is the world. Reuse these for the first film.
  - The idea to keep: his heart is the light of the world. It dims, the world goes dark; it returns, the steps light up. MindFrame's staircase scene and lettering are not to be copied (M3).
- Next after the character: a minimal background for the channel (the user, 28 Dec 2026: "we also need to select a minimalistic bg, first the characters").

**Now (28 Dec 2026):** the user wants to settle the voice-over and how a film works before the name and logo. Proposal in `RULES.md`; example film `videos/heavy-door/` (script and story, draft). The three earlier stories were written for films without a voice.

**`videos/heavy-door/` built (28 Dec 2026):** "render the same video without the voice, I want to see what it will be like." 30 s, silent, 1080x1920, words on screen at a guessed speaking pace (`WORDS` in `motion.js`). **Liked by the user;** the run is too fast (M6), no new render wanted now. When the voice comes: move the keys in `motion.js` to its real word times.
  - `node check.mjs` (loop, body in door or floor, legs too short), `node render.mjs stills .5`, `node render.mjs video 1` (about 7 minutes on the cloud).

**Next (28 Dec 2026):** the user pastes a viral script; make our own version of it in our style, with the hero handling objects (M3, M6, M7).

**`videos/foundations/` (28 Dec 2026):** script and scene plan for "exactly something like" the 3-million roots film of Rise to Joy, in our style. Draft, **waiting for the user.**
  - **Story approved by the user, 28 Dec 2026** ("storyboard is approved"). Crowd: "the same style our character is but different color, maybe white": white-grey, no scarf, no heart, small caps and buns; small hearts light up in them at the end.
  - Built silent, 38 s, words on screen at a guessed pace. The ending changed while building: they stand and cross their shovels (the blades make a heart) instead of digging again, so the film does not loop exactly. **Waiting for the user's verdict.**
  - `motion.js` has reusable moves (dig, stack, carry, lay, laugh, cheer, shrug, brace, throw, pull, hang, sit) that melt into each other; `hero.js` draws hero, neighbour and crowd.

**`videos/foundations-silent/` (28 Dec 2026):** the same film without a voice, 34 s, four short texts, full code-made sound and music. **Waiting for the user's verdict** on the voiceless style and on the sound.

**Now (28 Dec 2026):** the user did not like the visuals of the foundations film. New look as three still pictures (`brand/motivation/look2/`), next film drafted on the Simply Animated pattern: `videos/keep-it-lit/story.md`. **Waiting for the user on both.**

**Full 2D world (28 Dec 2026):** the user: "I think we are over complicating the things, we can do this job in 2D also, leave the character, build the world with an eye-catching 2D world, that will also be quick." Test: `videos/test-2d/` (7 s, silent; 209 frames in 16 s on the cloud, about ten times faster than the 3D films). World code: `kit/flat2d/world.js` (layers at different depths, his light on everything, ground, foreground, labels). The hero is unchanged. **Waiting for the user's verdict,** then build `videos/keep-it-lit/` this way.

**2D style approved (28 Dec 2026).** Five ways to outline the world: `brand/motivation/lines/lines.jpg` (A thin light blue, B neon, C chalk, D lit by his heart, E bright edges). Script and storyboard: `videos/keep-it-lit/story.md`. **Waiting for the user's pick and OK.**

**`videos/keep-it-lit/` is built (28 Dec 2026):** 40 s, full 2D, outline style D, code-made sound and music. **Waiting for the user's verdict.** Then: channel name, logo and banner, automation.

**Keep It Lit version 2 (28 Dec 2026):** the user loved the film and locked the style. Sofa, fan, phone feed, wall, weight and child redrawn. **Waiting for the OK on version 2.** Next: channel name, logo and banner, automation.
