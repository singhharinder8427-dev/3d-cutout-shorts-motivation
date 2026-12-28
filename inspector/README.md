# The Inspector

Approved by the user on the earlier channels (27 Dec 2026: "approve this inspector engine. Everything is perfect"), kept here at the user's wish and changed on 28 Dec 2026 for 2D films without a voice. **It has not yet made a film of this channel by itself:** the automatic part is the next big step with the user, after name, logo and banner.

```
YOU         pick topics ────────────────────────────────────────────── watch the finished films
PARENT      5 ideas ─► one chat per film (up to 5) ──────────────────► collects them
MAKER       story ─► [gate] ─► build, numbers, stills ─► [gate] ─► render, sound ─► [gate]
INSPECTOR   fresh eyes at every [gate]: did not make the film, knows every complaint, can send it back
```

| File | For |
|---|---|
| `PARENT.md` | the chat the user talks to |
| `MAKER.md` | the chat that makes one film |
| `INSPECT.md` | the inspector |
| `checks.md` | what is checked, with where each check comes from |
| `film_check.py` | measures the finished file, picture and sound, and makes sheets to look at |
| `engine.py` | the gates: no verdict on this exact file, no next step |
| `../tools/qa.mjs` | the numbers of a film before it is rendered, and the locks |

**The inspector also works alone,** for a film made in a normal chat: finish it, then start one new agent with the prompt in `MAKER.md`, section 3.

**It learns.** A fault the user finds is a fault the Inspector missed: write it into `checks.md` in the same turn, and add a number to `qa.mjs` or `film_check.py` if one can be measured.
