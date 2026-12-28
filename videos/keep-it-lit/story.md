# Keep It Lit
**Built 28 Dec 2026, waiting for the user's verdict.** 40 s. No voice. A made-up story.
**One idea:** everything tries to put your light out. **One road, one unbroken side-on shot,** a new obstacle every 3 to 5 seconds.

**The script is what you read on screen** (small labels, one last line): YOU · DOUBT · SCROLL · THEY · LATER · FAILURE · YOU (again, in the dark) · **Keep it lit.**

**Rule for every obstacle (user, 28 Dec 2026):** it is really destroyed, and he goes **through or over the wreck.** Never past it like a ghost. Pieces stay on the road behind him.

| # | Time | What happens | How it is destroyed, how he gets past | Camera | Sound |
|---|---|---|---|---|---|
| 1 | 0-3 | He is already running. His heart is the only light. YOU | | beside him | low beat, steps |
| 2 | 3-8 | A giant fan, DOUBT, blocks the whole road. The wind pushes him back, his light shrinks. He pulls a steel bar out of the floor and throws it | The bar jams the blades, the wheel shakes, the ring **bursts in two**, blades fly. He **vaults through the gap** between the halves | closer, then shake | wind, screech, burst; **the music drops here (8 s)** |
| 3 | 8-13 | A phone as tall as a house, SCROLL, stands across the road. Cold light. He slows, stops, his arms hang, his heart goes grey. A small spark of orange is reflected in the glass: he sees himself | He punches. Cracks. He runs **straight through the screen**, glass rains, the frame falls behind him | slow push to his face, then out fast | hum, near silence, glass |
| 4 | 13-18 | Grey people, THEY, sit in the dark by the road. Hands take his scarf, his arm, his leg. He drags them, one step, one more | He plants his feet and turns: the scarf snaps tight, **they tumble over each other** and let go. He runs on and leaps away (built this way: they hold him from behind, so they fall behind him) | tight, low | strain, cloth, thuds |
| 5 | 18-22 | A soft armchair, LATER, exactly in his way. He sits for one second. It starts to close over him, his light dims | He kicks out from inside, **the chair rips open**, feathers everywhere, it tips off the edge into the dark | still, then a jolt | a sigh, rip, a long fall |
| 6 | 22-26 | FAILURE: a huge iron weight drops from above. It misses him, but **the road breaks**. He falls with the pieces | He is not faster this time. He hits the bottom. His heart goes out | drops with him | one hit, then nothing |
| 7 | 26-29 | **Black.** One second of silence. Then one spark. He cups it in his hands and breathes on it. The word YOU comes back | | very close | breath, one note |
| 8 | 29-34 | It catches, bigger than before. He climbs the broken road, piece by piece, and runs. The outlines of the whole world light up as he passes | A last wall in his way: he does not stop, it **breaks open around him** | pulls back, rises | the beat returns at full power |
| 9 | 34-38 | The end of the road. A small grey child sits in the dark. He kneels and gives a part of his light. His own does not get smaller. **Keep it lit.** | | slow, wide, holds | soft last chord |

**From the study (NOTES.md, principle only):** movement in frame 1, labels over heads, no cuts, obstacles instead of cuts, the drop at 8 s, silence before the turn, one calm wide last picture.
**World:** flat 2D (`kit/flat2d`), outlined in the style the user picks from `brand/motivation/lines/lines.jpg`.

**Outline:** style D, lit by his heart (the user asked Claude to choose, 28 Dec 2026).
**Files:** `motion.js` (poses, places, slow motion `SP`, camera), `scene.html` (world, wrecks, light), `events.mjs` then `sound.py` (needs numpy) for the soundtrack, `seq.mjs` for contact sheets, `check.mjs`. Render: `node render.mjs video`, about 1.5 minutes on the cloud.
