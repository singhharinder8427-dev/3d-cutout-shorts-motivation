"""Soundtrack of He Protected It From Every Storm: python3 sound.py -> out/sound_raw.wav. All made by code.
Every storm is the same five notes, each time louder and lower. The tree he gave up on has one deep note of its own, soft from the first second; in the roots it becomes the bass of everything.
The little tree is two bells. In the morning all three are heard together, in a bright key."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(7)
def tom(p=62): t = T(.8); return norm(np.sin(2 * np.pi * np.cumsum(p + 60 * np.exp(-t / .03)) / SR) * np.exp(-t / .24) + .22 * band(noise(.8), 200, 2500) * np.exp(-t / .02))
def deep(d, a=.25, r=.8, bright=1.0):                                          # the deep note of the strong tree: D, with enough overtones for a phone
    t = T(d); x = sum(g * np.sin(2 * np.pi * 73.42 * k * t * (1 + .0006 * np.sin(2 * np.pi * (.7 + .1 * k) * t)) + k) for k, g in ((1, 1), (2, .8), (3, .62 * bright), (4, .5 * bright), (5, .22 * bright), (6, .28 * bright), (8, .14 * bright))); return norm(x) * np.minimum(1, t / a) * np.minimum(1, (d - t) / r)
def crack():                                                                   # living wood that breaks: many short snaps and one dry blow
    d = .9; x = np.zeros(int(SR * d))
    for i, a in enumerate((0, .012, .03, .055, .09, .15, .24, .36)): c = band(noise(.06), 500, 7500) * np.exp(-T(.06) / .007); j = int(a * SR); x[j:j + len(c)] += c[:len(x) - j] * (1 - i * .10)
    t = T(d); return norm(norm(x) + .8 * np.sin(2 * np.pi * (210 - 90 * t) * t) * np.exp(-t / .05))
STORM = (62, 65, 64, 60, 57); TREE = (81, 86); HOME = (69, 74, 77, 76, 74, 81, 79, 77)
tree = lambda t, db=-10, up=0: [(mu(bellp(m + up, 1.8), t + .16 * i, db - i, .25, .6), mu(pizz(m + up - 12, .6), t + .16 * i, db - 3, .15, .4)) for i, m in enumerate(TREE)]
def blast(t, db, dn=0, q=.18, size=1.):                                        # one storm: its five notes, sharp, lower every time
    for i, m in enumerate(STORM):
        a = t + q * i; mu(strings(m + 12 - dn, q * 2.2 + (1.0 if i == 4 else 0), .03, .25), a, db, -.2, .35); mu(strings(m + 24 - dn, q * 1.8, .03, .2), a, db - 5, .3, .35); mu(pizz(m + 12 - dn, .5), a, db + 1, 0, .25)
        if size > 1: mu(lead(m + 12 - dn, q * 1.6), a, db - 7, .1, .3); mu(choir(m + 12 - dn, q * 2.4, .05, .3), a, db - 5, -.3, .5)
# ---- 1. in the storm, between two trees
fx(L.wind({'dur': 6.6}), 0, -9, .2, .2); fx(L.wind({'dur': 4.}), 2.6, -12, -.4, .2); fx(L.whoosh({'dur': 1.2, 'lo': 90, 'hi': 1100}), E['gust'] - .35, -6, .4, .2); q = E['hit'] / 16
for i in range(16):
    t = i * q; m = STORM[i % 5] + 24 if i < 14 else 0; m and (mu(pizz(m, .5), t + .01, -9 + (i % 2) * -3, .2, .3), mu(strings(m, q * 1.6, .04, .15), t, -15 + .3 * i, -.2, .4)); i % 4 == 0 and (mu(kick(), t + .01, -6), M.duck(t), mu(bass(38, q * 3.2), t, -9)); i % 4 == 2 and mu(tom(70), t, -13, .2, .3); i % 2 and mu(hat(), t, -18, .3)
mu(deep(3.4, .8), .35, -13, -.3, .3); tree(.1, -13); fx(L.gasp({}), E['letgo'] - .45, -11); mu(L.riser({'dur': 1.5}), E['hit'] - 1.5, -11, 0, .2)
# his back
h = E['hit']; fx(L.impact({'dur': 1.4}), h, -1, .1, .4); fx(L.thud({'pitch': 92}), h, 0, 0, .3); fx(L.whoosh({'dur': 1.6, 'lo': 120, 'hi': 1800}), h - .12, -3, .3, .3); mu(kick(), h, 0); blast(h, -7, -0, .2); mu(deep(2.4), h, -9, 0, .3)
fx(L.breath({}), E['calm'] - .1, -13, 0, .3); tree(E['calm'] + .35, -8); tree(E['calm'] + .95, -11, -5 + 5); mu(strings(57, 2.2, .7, .9), E['calm'], -17, 0, .5); mu(strings(62, 2.2, .7, .9), E['calm'], -18, .2, .5)
# ---- 3. to the stones
def stroll(a, b, notes, db=-10, q=.2):
    t = a; i = 0
    while t < b - .05: m = notes[i % len(notes)]; mu(marimba(m, .7), t, db - (i % 2) * 2, -.1, .3); mu(pizz(m - 12, .4), t, db - 5, -.1, .3); i % 4 == 0 and mu(bass(38 if i % 8 < 4 else 45, q * 2), t, db - 3); i % 2 and mu(hat(), t, db - 9, .3); t += q; i += 1
stroll(E['run'] + .1, E['pull'] - .1, (62, 69, 65, 69, 64, 69, 65, 72), -10, .19); fx(L.wind({'dur': 8.}), 6.4, -23, 0, .3)
for a, d, m in ((E['heave1'], .75, 50), (E['heave2'], E['slip'] - E['heave2'], 53)):
    t = T(d); mu(strings(m, d, d * .7, .05), a, -8, -.2, .3); mu(strings(m + 7, d, d * .7, .05), a, -10, .2, .3); fx(L.creak({'dur': d}), a + .05, -13, -.2, .2)
    for k in range(int(d / .11)): mu(tom(60 + 3 * k), a + .11 * k, -19 + 1.3 * k, 0, .2)
mu(deep(1.1, .02, .5), E['heave1'] + .78, -6, -.3, .3); s = E['slip']; fx(L.whoosh({'dur': .35}), s, -9); mu(deep(2.2, .02, 1.2), s + .03, -4, -.3, .4); fx(L.thud({'pitch': 88}), E['sat'], -2, 0, .2); fx(L.snow_steps({'n': 1}), E['sat'], -6); mu(pizz(50, .7), E['sat'] + .28, -8, 0, .3); mu(pizz(57, .7), E['sat'] + .46, -8, 0, .3)
stroll(E['pick'] + .32, E['stones'][0] - .1, (62, 65, 69, 74, 72, 69, 65, 69), -10, .2); fx(L.thud({'pitch': 110, 'dur': .2}), E['pick'], -9)
# ---- 4. the wall and three storms: the stones are the beat
for i, a in enumerate(E['stones']): fx(L.clank({'pitch': 520}) if 0 else L.knock({}), a, -6, .3, .15); fx(L.thud({'pitch': 120 + 6 * i, 'dur': .22}), a, -4, .3, .15); mu(marimba((62, 65, 69, 64, 67, 71, 65, 69, 74)[i], .7), a, -6, .2, .3); mu(kick(), a, -9); fx(L.rustle({'dur': .12}), a - .22, -17, .2)
bars = [E['A'], E['B'], E['C'], E['rest']]
for n in range(3):
    a, b = bars[n], bars[n + 1]; q = (b - a) / 8; fx(L.impact({'dur': 1.2}), a, -4 + 1.5 * n, .2, .3); fx(L.whoosh({'dur': 1.1, 'lo': 90, 'hi': 1500 - 250 * n}), a - .15, -4, .4, .25); fx(L.wind({'dur': 1.5}), a - .1, -9 + n, .1, .2); blast(a, -9 + 1.8 * n, 5 * n if n < 2 else 12, q * (1 if n < 2 else 1.05), 1 + n)
    for i in range(8):
        t = a + q * i; i in (0, 3, 6) and (mu(kick(), t, -4 + 1.5 * n), M.duck(t)); i in (2, 6) and mu(snare(), t, -11 + 2 * n, 0, .3); mu(hat(), t, -16 + n, .3); i % 2 == 0 and mu(bass(38 if n != 1 else 43, q * 1.8), t, -7 + n)
    mu(deep(b - a - .1, .3), a + .05, -13 + 2 * n, -.4, .3); n < 2 and tree(a + q * 5, -13, (0, 3)[n])
fx(L.rock_crack({}), E['twig'], -12, -.5, .3)
# ---- 5. quiet. he wants to go home
r = E['rest']; fx(L.wind({'dur': 5}), r, -23, 0, .3); fx(L.breath({}), r + .1, -11, 0, .3); mu(deep(2.0, .5, 1.), r + .1, -14, -.4, .4)
for i, m in enumerate(HOME[:4]): mu(piano(m, 2.6), r + .5 + .33 * i, -8, .1, .7)
c = E['creak']; fx(L.creak({'dur': 1.}), c - .15, -5, -.2, .3); fx(L.gasp({}), c + .05, -10); mu(strings(51, 1.0, .5, .1), c, -11, 0, .4); mu(strings(57, 1.0, .5, .1), c, -12, .2, .4)
fx(L.thud({'pitch': 96}), E['caught'], -2, 0, .25); fx(L.rustle({'dur': .6}), E['caught'], -9, .1, .3); fx(L.creak({'dur': .7}), E['caught'] + .1, -10)
for i, m in enumerate((69, 74, 77)): mu(piano(m, 3.2), E['caught'] + .55 + .42 * i, -10 - i, .1, .8)
for a in (E['caught'] + .5, E['caught'] + 1.5): fx(L.thud({'pitch': 60, 'dur': .3}), a, -12, 0, .2); fx(L.thud({'pitch': 56, 'dur': .25}), a + .22, -15, 0, .2)
# ---- 6. the storm he cannot stop
s, w, br, g, sn, bl = (E[k] for k in ('storm', 'wall', 'breath', 'gust6', 'snap', 'black')); fx(L.wind({'dur': br - s + .4}), s - .2, -6, .2, .2); fx(L.wind({'dur': br - w + .2}), w, -5, -.3, .2); fx(L.rumble({'dur': br - s}), s, -12); mu(L.riser({'dur': w - s}), s, -10, 0, .2); mu(deep(br - s, 1.), s, -11, -.4, .3)
q = (E['fly'][-1] - E['fly'][0]) / 6 / 2; t = w; i = 0
while t < br - .1:
    u = (t - w) / (br - w); m = STORM[(i // 2) % 5]; i % 2 == 0 and (mu(kick(), t, -2), M.duck(t), mu(lead(m, q * 1.8), t, -10 + 2 * u, .1, .3), mu(strings(m, q * 2.4, .03, .2), t, -5 + 2 * u, -.2, .3), mu(strings(m + 12, q * 2.2, .03, .2), t, -8 + 2 * u, .3, .3), mu(choir(m + 12, q * 2.4, .04, .2), t, -9 + 2 * u, .3, .4), mu(bass(38, q * 1.8), t, -5)); i % 4 == 2 and mu(snare(), t, -6 + 2 * u, 0, .3); mu(tom(58 + 8 * (i % 4)), t, -10 + 3 * u, .3 * (-1) ** i, .3); mu(hat(), t, -14, .3); t += q; i += 1
for i, a in enumerate(E['fly']): fx(L.thud({'pitch': 100 - 4 * i}), a, -3, .4, .2); fx(L.whoosh({'dur': .5, 'lo': 200, 'hi': 2200}), a + .02, -7, .4 - .13 * i, .2); fx(L.rocks({'dur': .35}) if 'rocks' in dir(L) else L.knock({}), a, -14, .4)
for a in E['hits']: fx(L.thud({'pitch': 84}), a, 1, .1, .25); fx(L.slam({'dur': .35}), a, -7, .1, .2); fx(L.thud({'pitch': 110, 'dur': .2}), a + .32, -8, .2, .2)
fx(L.creak({'dur': 1.6}), br - 1.7, -8, -.1, .2); tree(br + .25, -9); mu(strings(74, g - br + .1, .3, .1), br + .05, -17, 0, .6); fx(L.breath({}), br + .12, -9, 0, .3)
fx(L.whoosh({'dur': .6, 'lo': 90, 'hi': 1500}), g - .1, 0, .4, .2); fx(L.creak({'dur': sn - g}), g, -4, 0, .2)
fx(crack(), sn, 3, 0, .3); fx(L.impact({'dur': 1.6}), sn, 0, 0, .4); fx(L.boom({}), sn, -1, 0, .4); fx(L.crash({}), sn + .02, -8, -.2, .4); mu(kick(), sn, 1)
for m in (38, 45, 51, 57, 62): mu(piano(m, 2.5), sn, -8, 0, .5)
for m in (74, 77): mu(bellp(m - 12, 1.4), sn + .05, -9, .2, .6)
fx(L.wind({'dur': bl - sn + .4}), sn + .1, -3, 0, .2); fx(L.scream({'dur': .8}), sn + .35, -14, -.2, .5); fx(L.whoosh({'dur': 1.0, 'lo': 80, 'hi': 1000}), sn + .3, -2, -.3, .3)
# ---- 7. black
sl, gr = E['slide'], E['grip']; fx(L.sweep_broom({'dur': .9}), sl + .12, -13, .1, .15); fx(L.rustle({'dur': .8}), sl + .15, -16, -.1); [fx(L.knock({}), sl + x, -13 + 2 * i, -.1, .15) for i, x in enumerate((.35, .62, .85))]
fx(L.thud({'pitch': 100}), gr, 2, 0, .25); fx(L.slam({'dur': .35}), gr, -5, 0, .3); fx(L.creak({'dur': .5}), gr + .05, -12); mu(deep(E['light'] - gr + 1.0, .02, .6, 1.2), gr + .02, -2, 0, .5); fx(L.gasp({}), gr + .16, -9, 0, .3)
# ---- 8. the light goes down the roots: a note for every root, always deeper, and the deep note under all of it
l, d1, dr = E['light'], E['down'], E['drop']; mu(deep(dr - l, .8, .1, 1.1), l, -5, 0, .4)
for i, m in enumerate((86, 81, 77, 74)): mu(bellp(m, 1.8), l + .05 + .22 * i, -8, .1 * i - .2, .7)
t = d1; i = 0; ARP = (74, 69, 65, 62, 77, 74, 69, 65, 81, 77, 74, 69, 86, 81, 77, 74)
while t < dr - .04:
    u = (t - d1) / (dr - d1); q = .19 - .07 * u; m = ARP[i % 16] - (12 if u < .35 and i % 2 else 0); mu(pizz(m, .5), t, -8 + 2 * u, .5 * np.sin(i), .4); mu(marimba(m, .7), t, -10 + 2 * u, -.5 * np.sin(i), .4); mu(bellp(m + 12, .9), t, -15 + 2 * u, .4 * np.cos(i), .6); i % 4 == 0 and (mu(tom(56 + 14 * u), t, -9 + 5 * u, 0, .3)); u > .6 and i % 2 == 0 and mu(snare(), t, -15 + 7 * u, 0, .3); t += q; i += 1
for m, o in ((50, 0), (57, .7), (62, 1.3), (65, 1.8)): mu(strings(m, dr - d1 - o, 1., .1), d1 + o, -10, (m % 3 - 1) * .3, .5); mu(choir(m + 12, dr - d1 - o, 1., .1), d1 + o, -13, (1 - m % 3) * .3, .6)
mu(L.riser({'dur': 1.4}), dr - 1.4, -7, 0, .2)
fx(L.impact({'dur': 2.}), dr, 2, 0, .5); fx(L.boom({}), dr, 0, 0, .4); fx(L.crash({}), dr, -7, .1, .4); fx(L.wind({'dur': E['calm2'] - dr + .3}), dr - .1, -7, .2, .2); fx(L.whoosh({'dur': 1.4, 'lo': 100, 'hi': 1600}), dr - .1, -5, .4, .3); mu(deep(E['calm2'] - dr + .8, .02, .9, 1.3), dr, -2, 0, .35)
q = (E['calm2'] - dr) / 16
for i in range(16):
    t = dr + q * i; c, tri = ((38, (62, 65, 69)), (46, (62, 65, 70)), (41, (60, 65, 69)), (45, (61, 64, 69)))[i // 4]
    i % 4 in (0, 3) and (mu(kick(), t, 0), M.duck(t)); i % 4 == 2 and mu(snare(), t, -4, 0, .3); mu(hat(), t, -13, .3); i % 2 == 0 and mu(bass(c, q * 1.8), t, -4)
    m = STORM[i % 5]; mu(lead(m + 12, q * 1.5), t, -11, .3, .3); mu(pizz(m + 24, .4), t, -9, -.3, .3)
    if i % 4 == 0: [(mu(strings(m + 12, q * 4.3, .04, .2), t, -8, (k - 1) * .4, .5), mu(choir(m + 12, q * 4.3, .05, .2), t, -10, (1 - k) * .4, .6)) for k, m in enumerate(tri)]
# ---- 9. first light
z = E['calm2']; fx(L.wind({'dur': 7}), z, -22, 0, .4); [mu(strings(m, 3.4, 1., 1.2), z + .2, -14, 0, .6) for m in (50, 57, 65)]; fx(L.breath({}), E['up'] + .3, -11, 0, .3); fx(L.snow_steps({'n': 2}), E['up'] + .75, -9); fx(L.knock({}), E['up'] + .5, -14)
mu(deep(1.9, .15, 1.2), E['touch'] + .05, -4, 0, .5); fx(L.thud({'pitch': 120, 'dur': .2}), E['touch'], -12)
for i, m in enumerate((69, 65, 62)): mu(piano(m, 3.2), E['touch'] + .45 + .4 * i, -9 - i, .1, .8)
a = E['acorn']; fx(L.rustle({'dur': .5}), a - .45, -12, .2); tree(a - .02, -6); mu(strings(62, 2.4, .6, 1.), a, -14, 0, .6); mu(strings(69, 2.4, .6, 1.), a, -15, .3, .6)
fx(L.earth({'dur': .5}), E['pressed'] - .15, -7); fx(L.thud({'pitch': 90, 'dur': .2}), E['pressed'], -7); mu(deep(1.6, .2, .9), E['pressed'] + .05, -9, 0, .5)
# ---- 10. morning
p = E['peek']; BR = ((38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69)))
for i, m in enumerate((69, 74, 78, 81, 86, 90)): mu(bellp(m, 1.6), p + .15 * i, -11 + .6 * i, .2, .7); mu(pizz(m - 12, .5), p + .15 * i, -9, -.1, .4)
for m in (50, 57, 62, 66): mu(strings(m, E['wind'] - p + .3, .6, .4), p, -13, (m % 3 - 1) * .3, .6)
w, st, be, ok = E['wind'], E['stopped'], E['step'], E['stands']; fx(L.whoosh({'dur': 1.5, 'lo': 150, 'hi': 1300}), w - .2, -5, .4, .3); fx(L.wind({'dur': 3.2}), w - .1, -13, .2, .3); fx(L.gasp({}), w + .12, -13)
for i, m in enumerate(STORM): mu(strings(m + 12 + (1 if m == 65 else 0), .5, .08, .3), w + .1 + .24 * i, -10, -.2, .5); mu(pizz(m + 24 + (1 if m == 65 else 0), .5), w + .1 + .24 * i, -10, .2, .4)
mu(strings(69, ok - st + .1, .3, .2), st, -14, 0, .6); mu(strings(64, ok - st + .1, .3, .2), st, -15, .2, .6); fx(L.snow_steps({'n': 1}), be + .2, -6)
q = (D - .9 - ok) / 8
for i in range(8):
    t = ok + q * i; c, tri = BR[i // 2 % 4] if i < 6 else BR[3]; mu(piano(HOME[i] + (1 if HOME[i] == 77 else 0), 3.), t, -6, .1, .6); mu(marimba(HOME[i] + (1 if HOME[i] == 77 else 0) + 12, .9), t, -11, .2, .5)
    if i % 2 == 0: mu(bass(c, q * 1.9), t, -8); [(mu(strings(m, q * 2.3, .1, .4), t, -10, (k - 1) * .4, .5), mu(choir(m + 12, q * 2.3, .15, .4), t, -14, (1 - k) * .4, .6)) for k, m in enumerate(tri)]; mu(kick(), t, -9)
    else: tree(t, -12)
fx(L.chime({}), ok, -14, .1, .8); mu(deep(D - ok - .1, .1, 1.), ok, -8, 0, .4); fx(L.birds({'dur': 2.6}), ok, -25, .4, .4)
for a in E['steps']: fx(L.snow_steps({'n': 1}), a, -10 if a > 7 else -14, 0, .08)
M.cut(bl + .16, sl + .08)
M.master(H + '/out/sound_raw.wav', quiet=[[E['q1'], E['q2']]], end=.6)
