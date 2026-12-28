# The hero of the US motivation channel: LOCKED
Approved by the user on 28 Dec 2026: "I approved the style and it is dang, I loved it, lock the character style." Seen in `videos/test-glow-run/`.

**Never change without the user asking:**
- Flat 2D, bright blue, dark outline. The arm and leg away from us are one shade darker.
- Slim body, big round head, white eyes, small white mouth, eyebrows only when he hurts.
- Orange scarf: flies when he moves, hangs when he stops or is sad.
- Glowing heart on the chest. **His heart is the light of the world:** it fades and everything goes dark, it returns and the place lights up.
- World: flat 2D, see `kit/flat2d/STYLE.md` (replaces the simple 3D world).
- Colours (full light, then heart almost out): body `#6fa3ff` / `#4b68a8`, far limbs `#3a5fae` / `#293f74`, scarf `#ff7a3d` / `#b85a3c`, heart `#ffe08a` / `#a5622f`, outline `#0b1126`.

**Free per film:** poses, feelings, the place, the object, other people (same build, their own colour, no scarf).
`hero.js` here is the master drawing; `motion.js` shows how he is posed in numbers. Copy them into a film's folder and change only the motion.
He is flat: the camera stays within about 30 degrees of his front. Known limit: a front arm swinging forward hides the heart for a moment.

**Other people** (user, 28 Dec 2026): the crowd is a dark grey silhouette (`shade` in `videos/keep-it-lit/hero.js`; the white-grey of the foundations film is no longer used), a second main person has his own colour (mint `#6fd6b4` in `videos/foundations/`). The newest drawing code with all faces and people is `videos/foundations/hero.js`.
