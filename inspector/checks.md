# The checks

Each one: what must be true, then where it comes from. **(user)** = the user said it, on this channel or an earlier one. **(found)** = we caught it after the numbers had passed. Letters: **S** story · **P** picture before the render · **F** finished film.

## S: story
**S1** The idea is one sentence, and a stranger in the US feels it at once. The title does not give the end away. (user, M1)
**S2** Not a copy: title, scenes, order, objects and ending are our own, and nothing repeats an earlier film (`bash tools/made.sh`). (user, M3; "never an idea twice")
**S3** Told as pictures only, in order, it is clear without the labels and without sound. Each moment follows from the one before; nobody acts before they were brought in. (user, M8)
**S4** He is in the middle of an action at second 0, and something new happens in each of the first four seconds. (user: "static" openings)
**S5** A new obstacle every 3 to 5 seconds, each a different kind of fight. (research, Simply Animated)
**S6** One moment goes completely wrong, in a way no earlier film used (not the black with the glowing heart, M29), and the way back starts small. (user: "out of the box, mind blowing")
**S7** He wins with something he gained earlier, not only by force. It is seen clearly when he gains it and when he uses it; one big payoff, at most two small ones. (user, 28 Dec 2026)
**S8** Every thing anyone touches has a row in the object table: where it is, which hand, how it breaks, what stays. No "appears", no "is gone". (found: 7 of 12 serious faults were props without a hand or an exit)
**S9** Everyone on screen has a feeling, a cause and something they do about it. (user: "more alive")

## P: picture (numbers and stills, before the full render)
**P1** `node tools/qa.mjs videos/<slug>` says QA PASSED, and SOLID names every single thing he goes through. A fault you see is a fault even if the numbers pass.
**P2** Not a ghost: what he hits is really wrecked before he passes, he touches the pieces, and they stay behind. Look 0.2 s before, at, and 0.2 s after every hit. (user, M11)
**P3** Every object is recognised in one second without its label: `node kit/flat2d/film.mjs stills videos/<slug> <seconds> --bare`. Name each one aloud before you look at the story. (user, M14: the sofa that looked like blocks)
**P4** Real steps, planted feet, no gliding, floating or swinging; the run is calm for the ground it covers. (user, M6)
**P5** Seated people sit on the seat; whoever walks away is seen from behind. (user)
**P6** The figures are the locked ones; the place is the real place of this story, dark, lived in, and not the place of an earlier film (M28, M29). The hero is the clearest thing in the picture. (user, M4 M9 M13)
**P7** The character is exactly the approved one: far limbs shaded, scarf, heart, face. (user, M4)
**P8** Hands: joined to a shoulder, never missing, in front of what they hold; nothing moves by itself. (user, Milk packet)
**P9** Every effect has contact, reaction and aftermath: look at the contact, 0.2 s and 1 s after. (user, Iceland)
**P10** Faces can be read on a phone and change with the story; no piece or prop lies across his face for more than a moment.
**P11** Labels are readable, spelled right, inside the picture, and not on top of each other. (found: YOU and LATER on one spot)
**P12** The camera does not bob, tremble or jump; the hero is always in the picture. (user: "it should never happen again")
**P13** Nothing gives the turn away before it comes, and nothing behind him undoes the story. (found)
**P14** No real logo, brand, user name or protected emblem, on phones and signs too. (found)

## F: finished film
**F1** `inspector/film_check.py` on this exact file has no FAIL, and every sheet it made was opened and every LOOK judged.
**F2** Nothing pops, flickers or shakes in motion. This is the first time it is seen moving. (found in most films)
**F3** The big sounds are heard before or at the hit and are the loudest thing there. (user: the helicopter nobody heard)
**F4** The silence is silent, and the music returns with the picture. (measured)
**F5** Sounds land on the contact frame; every step has one. (user)
**F6** The last picture is quiet, stays long enough to read, and means something.
**F7** 1080x1920, 30 fps, light enough for YouTube, under 95 MB. (user: "don't make it heavy")
**F8** `publish.md` has the title, a short description, 3 to 5 hashtags, a question for the comments, and says the music and sound are our own.

## Film by film
| Film | The user said | Became |
|---|---|---|
| Heavy Door (3D) | loved the world and the animation; "running so fast yet running a small distance" | P4 |
| Foundations (3D) | "I don't think this is good, the visuals I don't like. Simple yet eye catching" | P6 |
| Fan test (2D) | "this style is perfect"; "it should wreck, then he should pass it, otherwise it looks like he is a ghost" | P2 |
| Keep It Lit | "everything is perfect ... mind blowing"; the sofa must look like a sofa; he should break the wall with something he gained | P3 S6 S7 |
| Earlier channels | praise: detail, camera, colours, acting. Complaints: static openings, gliding, water without a splash, people who only watch, a sound nobody heard, jitter, walking backwards | S4 S9 P4 P5 P9 P12 F3 |

**What counts as serious:** the user would stop the film or name it. A quick slip inside a joke that nobody sees at normal speed is small.
