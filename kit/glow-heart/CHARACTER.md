# The hero of the US motivation channel: LOCKED
Approved by the user on 28 Dec 2026: "I approved the style and it is dang, I loved it, lock the character style." Seen in `videos/test-glow-run/`.

**Never change without the user asking:**
- Flat 2D, bright blue, dark outline. The arm and leg away from us are one shade darker.
- Slim body, big round head, white eyes, small white mouth, eyebrows only when he hurts.
- Orange scarf: flies when he moves, hangs when he stops or is sad.
- Glowing heart on the chest. **His heart is the light of the world:** it fades and everything goes dark, it returns and the place lights up.
- World: flat 2D, see `kit/flat2d/STYLE.md` (replaces the simple 3D world).
- Colours (full light / heart out), as in Keep It Lit: body `#7db0ff` / `#4b68a8`, far limbs `#3f6fd0` / `#293f74`, scarf `#ff7a3d` / `#b85a3c`, heart `#ffe08a` / `#a5622f`, outline `#0b1126`.

**Free per film:** poses, feelings, the place, the object, other people (same build, their own colour, no scarf).
`hero.js` here is the only drawing of him; films import it. Poses and steps come from `kit/flat2d/people.js`. Never copy or change him for one film.
He is flat: the camera stays within about 30 degrees of his front. Known limit: a front arm swinging forward hides the heart for a moment.

**Other people** (user, 28 Dec 2026): the crowd is a dark grey silhouette (`col: 'shade'`; the white-grey of the foundations film is no longer used), a second main person has his own colour (mint `#6fd6b4` in `videos/foundations/`). The newest drawing code with all faces and people is `videos/foundations/hero.js`.

# The girl of the channel: LOCKED
The user, 29 Dec 2026: "we need to put her hairs so she look like one and give her a pink scarf, this will be standard for a girl or love if we make any future video based on love, betrayal and others", then "Hair 2". Seen in `brand/motivation/girl/girl.jpg`.

- `girl: 'pony'`: dark plum ponytail with a small pink hair tie, at every age (small about 0.62 of his size, grown up 0.93). `sway` = degrees the ponytail swings: it follows her movement, hangs when she is still or sad.
- Pink scarf `#f284a8`, shadow `#b8557c`, drawn with two ropes like his (`ropes` of `kit/flat2d/scarf.js`).
- Body dark grey like the crowd (`col: 'shade'`). No glowing heart: only the hero has one (M20).
- Whenever a film has a girl who matters, a love or a betrayal, it is she. Nobody else wears a pink scarf.
