# The style of the channel: LOCKED

> **30 Dec 2026, the user changes the world:** "Change the backgrounds according to situation. I want this dark background, but instead of mountains add a few more things. Make it more livable, and please make the proper sense of the scene." So: dark stays the base, but every film gets the real place where its story happens (a room, a street, a bus, a school), full of the things people live with. The night with mountain, moon and snow of `night.js` is one place among many, used for One Thread; not the default any more. "We don't always need the muted background": colour may follow the situation.
> **29 Dec 2026, the night world (no longer the default, see above).** The user, on the storyboard of `videos/one-thread/`: "Everything is dark, and those mountains, the muted colors. I like it perfect. This is the background actually we need to lock ... our feed will look really good. Please lock this style." It is code: **`kit/flat2d/night.js`** (sky, moon, far mountains, the small warm window, hills, snow, his light, wool, the quiet line of text). Every new film uses it; the place may change (another land, another far light), the colours, the darkness and the simplicity do not. `hope` 0 = night, 1 = morning: brighter only when there is hope. Where this page speaks of the dark city, the machine world and outlines, the night wins; the hero, objects, story and sound still hold.
The user, 28 Dec 2026, about `videos/keep-it-lit/`: "The concept, the bg sound, the animation, everything is perfect. The scene where failure dropped and the lights out and then the heart light up was out of the box, mind blowing. We need to continue this same style. Lock this style." **Do not change any of this without the user asking.**

**Look**
- Flat 2D world, nearly black. The hero (`kit/glow-heart/CHARACTER.md`) is the brightest thing; his scarf and heart are the only warm colour.
- Every shape in the world is outlined. The outline is **lit by his heart**: orange near him, blue far away. When his heart fades the world fades; when it goes out there is black and silence; when it returns the world lights up.
- Layers at different depths: city and windows far away, cog wheels and pipes nearer, the road, a few blurred shapes close to the lens.
- **Everyone else is a dark grey silhouette with small white eyes** (`col: 'shade'`), like the small child at the end of the film. This is the default for every crowd (user, 28 Dec 2026; replaces the white-grey crowd). Small hats or hair are allowed.

**Objects**
- **Everything must be recognised in one second, with the naked eye** (user: "make it more like a sofa so that it is easily identifiable with the naked eyes, do this for everything"). Draw the details that make a thing that thing: a sofa has rolled arms, cushions, feet and a pillow, and springs when it breaks; a fan has a cage, a foot and buttons; a phone has a real feed with silhouettes, likes and comments; a wall has bricks. Test: cover the label. Is it still clear?
- One big object at a time, with a small label over it.
- What he hits is really wrecked, and he goes through or over the pieces, touching them (rule M11). He never walks through a part that is still whole.

**Story and sound**
- No voice. Movement from the first frame, one unbroken side-on shot, a new obstacle every 3 to 5 seconds, slow motion on the big hits, one last line.
- Something goes completely wrong before the end, **each time in a way of its own.** Not "light out, black, the heart glows": the user loved it as the idea of one film and does not want it repeated (30 Dec 2026, M29).
- Code-made sound: a low beat, the drop on the first big break, a sweet empty loop for the temptation, silence, one note, everything at full power, a soft end.

**Code:** `people.js`, `world.js`, `draw.js`, `film.mjs` here, the hero in `kit/glow-heart/hero.js`; example `videos/keep-it-lit/`.
