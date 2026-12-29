# US motivation channel: rules for this channel only

Name of the channel: **One Spark Left** (user, 28 Dec 2026). This repository holds only this channel.

**From the user**
- **M1 (28 Dec 2026): made for a US audience.** "I say we make for US audience, Indian audience will see anyway." No Hindi version, no Hindi voice, no Hindi text.
- **M2 (28 Dec 2026): this channel has its own repository,** a copy of `3d-cutout-shorts`.
- **M3 (28 Dec 2026): not a copy channel.** "We don't want to look like a copy channel, we can copy their video topics and present them with our style." A topic may be taken; the title, scenes, order of events, character design and ending are our own.
- **M4 (28 Dec 2026): the character style is locked.** `kit/glow-heart/CHARACTER.md`.
- **M5 (28 Dec 2026): films have a voice-over, added by the user.** "I'll also add the voice over to the clip." This replaces P1 (no narrator).
- **M6 (28 Dec 2026): a calmer, natural run.** "He looks like he is running so fast yet running a small distance. Slow down the back and forth movement of the arms and legs." Cause: about 4.3 steps a second with 0.6 m steps in `heavy-door`. Next film, to be tested in motion first: about 3 steps a second, steps of about 0.8 m, a smaller arm swing. Arms and legs never move faster than the ground he covers.
- **M7 (28 Dec 2026): he does things with objects while the story goes on** (carries, builds, opens, climbs, pushes), not only stands or runs.
- **M8 (28 Dec 2026): try films without a voice.** "Make it voiceless", the story told by the picture only, with very few words on screen. If the user likes the first one, this becomes the main style and M5 (voice-over) is for exceptions.
- **M9 (28 Dec 2026): simple yet eye-catching.** Look: nearly black background, the hero is the brightest thing, his scarf and heart the only warm colour, everyone else dark grey, one place, one object at a time, small labels over heads.
- **M10 (28 Dec 2026): the world is flat 2D, simple and quick;** the hero stays as he is. Replaces the 3D world of the first films.
- **M11 (28 Dec 2026): what he hits is really wrecked.** "When he hits inside the wheel it should wreck, then he should pass it, otherwise it looks like he is a ghost passing by it." He goes through or over the pieces, touching them; the pieces stay behind.
- **M12 (28 Dec 2026): the 2D style is approved** ("this style is perfect"). The world is outlined so it can be seen: **style D, lit by his heart** (orange lines near him, blue far away, everything goes out with him). The user left the choice to Claude.
- **M13 (28 Dec 2026): the style is LOCKED:** `kit/flat2d/STYLE.md`. Read it before every film.
- **M14 (28 Dec 2026): every object is recognised in one second;** crowds are dark silhouettes. Both in `STYLE.md`.
- **M15 (28 Dec 2026): he wins with something he gained earlier,** not only by force. "There should be something he threw at the wall, like some thought or something he gained earlier ... we need to do this for all the scenes where applicable." How: `STORY_GENERATOR.md`, 3.
- **M16 (28 Dec 2026): only this repository is worked in;** the original `3d-cutout-shorts` is never touched. The Inspector, the QA rules and the important old instructions stay, changed to fit these films.
- **M17 (29 Dec 2026): beautiful scenery, a quest.** "Aesthetic scenery, the views, minimalistic but still fantastic, should look like a quest." Big quiet worlds, a small hero, one far goal that is always seen. First pictures: `brand/motivation/quest/quest.jpg`, **approved** (29 Dec 2026: "Great, looks like my style, looking great"). It replaces the dark city of `STYLE.md` as the look of the world; the hero, his light, the music style and the black moment stay.
- **M18 (29 Dec 2026): abstract, minimal backgrounds that light up when his heart glows.** "Great bg, we can use abstract bgs, minimalistic, and light up when heart glows." Said about `videos/test-quest/`. First pictures: `brand/motivation/ego/ego.jpg`.
- **M19 (29 Dec 2026, how to work):** story and pictures are shown first, the film is built after the user's yes.
- **M20 (29 Dec 2026): only the hero has a glowing heart.** The user asked whether the crowd needs one; it does not. Crowd and friends are plain dark silhouettes with a face: no heart, no warm glow of their own. One spark in the picture, his.
- **M21 (29 Dec 2026): no big captions.** "I don't like particularly the big caption style" (the end text of Me vs Ego). Text is thin, small and quiet (`fonts/montserrat-latin-500-normal.woff2`, about 40 px), at most one short line, it fades in softly and never covers a face.
- **M22 (29 Dec 2026): somebody who stands for a word gets a name, in a natural way.** "When the ego appears, we need to title him in a way that looks natural and does not break the flow of the video." A small word that belongs to the scene (it comes up with him, moves with him, fades after about two seconds); the film does not stop for it.
- **M23 (29 Dec 2026): dark and muted worlds, brighter only with hope.** "I don't like the colorful backgrounds, too bright everything. I need something dark, muted, and whenever there is a hope, that scene could be brightened up." Slate, blue-grey, few colours; light grows with his heart; morning colours only at the end, soft, never loud. Replaces the bright palettes of Me vs Ego; M17 and M18 (wide quiet places, abstract shapes, light from the heart) stay. Example: `brand/motivation/thread/`.
- **M25 (29 Dec 2026): the dark, muted world is LOCKED** ("this is the background actually we need to lock ... our feed will look really impressive"): `kit/flat2d/night.js`, described in `kit/flat2d/STYLE.md`. Use it in every film; change nothing in its colours without the user asking.
- **M26 (29 Dec 2026): a few quiet words where the idea turns.** "The video carries the meaning itself, but we need to tell at some places what is happening, I mean when realization hits, the main idea." Three to five short lines a film, 2 to 6 words each, only at the turning points (what he does wrong, when it turns against him, the realization, what it means), never describing what one sees anyway. Same look as M21 (thin, about 52 px, in the empty sky, soft fade, about 2 to 3 s). Example: `WORDS` in `videos/one-thread/motion.js`.
- **M24 (29 Dec 2026): one film at a time until it is right,** then several at once.

**How it stands today**
- M8 won: films have **no voice**. A voice-over by the user (M5) only for an exceptional film; then short plain lines to "you", and the animation is timed to the user's take.
- Length 35 to 45 s. One object or idea carries the lesson. A real story, not an "X vs Y, Day 1 to Day 100" template: YouTube does not pay channels whose films feel interchangeable. American places and situations, feelings anyone understands.
- Folder of a film: `videos/<slug>/` with `channel.txt` (`motivation`), `title.txt`, `story.md`.
