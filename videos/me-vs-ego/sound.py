"""Soundtrack of Me vs Ego: python3 sound.py -> out/sound_raw.wav. All made by code. He is a marimba, the little one a small bell: one tune, played together.
The Ego is a horn that plays his tune slower, lower and louder. Up on the tower half of the tune is missing. At the catch both halves meet again."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(12)
def horn(m, d, a=.06, br=1.0):
    t = T(d); f = hz(m) * (1 + .003 * np.sin(2 * np.pi * 5 * t) * np.clip(t / .5, 0, 1)); ph = 2 * np.pi * np.cumsum(f) / SR; x = sum(np.sin(k * ph) / k ** (1.25 - .25 * br) * np.minimum(1, t / (a * (1 + .22 * k))) for k in range(1, 12)); return norm(x) * np.minimum(1, t / a) * np.clip((d - t) / .12, 0, 1)
def tom(p=70): t = T(.7); return norm(np.sin(2 * np.pi * np.cumsum(p + 60 * np.exp(-t / .03)) / SR) * np.exp(-t / .2) + .25 * band(noise(.7), 200, 2500) * np.exp(-t / .02))
def clapn(n=9, w=.07):
    x = np.zeros(int(SR * .5))
    for i in range(n): c = band(noise(.09), 700, 4200) * np.exp(-T(.09) / .016); a = int(SR * w * rng.random()); x[a:a + len(c)] += c * (.5 + .5 * rng.random())
    return norm(x)
me_ = lambda m, t, db, r=.3: (mu(marimba(m, .8), t, db, -.15, r), mu(pizz(m, .4), t, db - 5, -.15, r)); she = lambda m, t, db, r=.5: (mu(bellp(m + 12, 1.1), t, db - 3, .3, r), mu(marimba(m + 12, .5), t, db - 6, .3, r))
CH = [(41, (65, 69, 72)), (48, (64, 67, 72)), (50, (65, 69, 74)), (46, (65, 70, 74))]                         # F C Dm Bb
TUNE = [(0, 72, 0), (1, 77, 1), (2, 76, 0), (3, 74, 1), (4, 72, 0), (5, 79, 1), (6, 77, 0), (7, 76, 1), (8, 74, 0), (9, 81, 1), (10, 79, 0), (11, 77, 1), (12, 74, 0), (13, 77, 1), (14, 72, 0), (15, 76, 1)]   # who plays it: 0 he, 1 she
def together(a, b, Q=.26, db=-7, both=1, drums=1., n0=0, bs=1, pad=1):
    n = n0; t = a
    while t < b - .04:
        c, tri = CH[(n // 4) % 4]; _, m, w = TUNE[n % 16]
        if w == 0: me_(m, t, db)
        elif both: she(m, t, db)
        if bs and n % 4 in (0, 3): mu(bass(c, Q * 1.6), t, db - 7)
        if n % 4 == 0 and pad:
            for q in tri: mu(strings(q - 12, min(Q * 4.2, b - t + .2), .06, .15), t, db - 9, (q % 5 - 2) * .2, .3)
        if drums:
            if n % 4 == 0: mu(kick(), t, db - 5 + 2 * drums); M.duck(t)
            if n % 4 == 2: mu(snare(), t, db - 5 + 2 * drums, 0, .2)
            mu(hat(), t + Q / 2, db - 15, .3)
        t += Q; n += 1
    return n
# 0: two who run, one tune
n = together(0, E['leap'] + .1, drums=.6); fx(L.whoosh({'dur': .5}), E['leap'], -13); fx(L.whoosh({'dur': .4}), E['leapL'], -19, .3); fx(L.thud({'pitch': 150, 'dur': .2}), E['landL'], -15, .3)
h = E['hang']; fx(L.thud({'pitch': 92}), h, -3, .1, .2); fx(L.rocks({'dur': .8, 'n': 9}), h + .05, -12, .1); fx(L.gasp({}), h + .08, -14); mu(strings(57, 1.0, .05, .2), h, -14, 0, .3); mu(strings(58, 1.0, .05, .2), h, -15, .2, .3)
for i in range(4): mu(pizz(57 + i, .3), h + .3 + .22 * i, -13, 0, .2)
fx(L.thud({'pitch': 200, 'dur': .12}), E['give'], -8, .1, .1); she(76, E['give'] + .02, -7)
for i in range(3): fx(L.squeeze({}), E['pull'] + .05 + .24 * i, -15, .1); me_(65 + 2 * i, E['pull'] + .06 + .24 * i, -9); she(69 + 2 * i, E['pull'] + .18 + .24 * i, -9)
fx(clapn(2, .01), E['hand'], -7, .1, .2); me_(77, E['hand'], -5); she(81, E['hand'] + .01, -5)
# he jumps higher, they clap: every clap feeds something low
n = together(E['run1'], E['l3'], drums=1.1)
for a, b in (('j1', 'l1'), ('j2', 'l2'), ('j3', 'l3')): fx(L.whoosh({'dur': .45, 'up': True}), E[a], -13, -.1); fx(L.thud({'pitch': 105}), E[b], -7, 0, .15)
together(E['l3'], E['rise'] - .02, db=-9, drums=.8, n0=n)
for i, c in enumerate(E['claps']):
    far = i < 2; fx(clapn(14, .10), c, -9 if far else -4, .4, .25 if far else .15); fx(clapn(9, .12), c + .09, -14 if far else -9, .55, .2); mu(horn(41 + (0, 0, 2, 4, 5, 7, 9, 10, 12)[i], .32, .03), c, -17 + 1.1 * i, -.35, .3); mu(tom(58), c, -13 + 1.0 * i, -.3, .3)
    for k in range(3): mu(bellp(93 + 2 * k, .5), c + .12 + .07 * k, -26, .3 - .3 * k, .5)
r = E['rise']; fx(L.rumble({'dur': .9}), r - .1, -10, -.4); fx(L.whoosh({'dur': .6, 'lo': 90, 'hi': 900}), r + .05, -6, -.4, .2); fx(L.thud({'pitch': 60}), r + .55, -2, -.3, .3)
k_ = E['ecrown']; fx(L.clang({'dur': 1.0, 'pitch': 980}), k_, -9, -.3, .5); mu(bellp(89, 2), k_, -12, -.3, .7)
for i, (m, d) in enumerate(((53, .16), (53, .16), (60, .5))): mu(horn(m, d + .1), k_ + .08 + .17 * i, -8, -.2, .4); mu(horn(m - 12, d + .1), k_ + .08 + .17 * i, -10, -.2, .4)
c = E['crown']; fx(L.clang({'dur': .8, 'pitch': 1250}), c, -11, 0, .5); mu(bellp(96, 2), c, -13, 0, .7)
for i, m in enumerate((77, 81, 84, 89)): mu(bellp(m, 1.2), c + .05 + .07 * i, -16, .1 * i, .6)
# the Ego lifts him: his tune, slower, lower, bigger. Every step is a drum
l0, l1 = E['bow'], E['walk']; mu(L.riser({'dur': l1 - l0}), l0, -14, -.2, .2)
for i, m in enumerate((41, 45, 48, 53, 57, 60)): mu(horn(m, .34), l0 + .1 + i * (l1 - l0 - .1) / 6, -13 + i, -.2, .4); mu(strings(m + 12, .5, .06, .2), l0 + .1 + i * (l1 - l0 - .1) / 6, -13 + i, .2, .4)
fx(L.steelgroan({'dur': 1.2}), E['lift'], -20, -.2, .3)
w0, w1 = l1, E['tower']; B = (E['ego'][-1] - E['ego'][0]) / max(1, len(E['ego']) - 1) if len(E['ego']) > 1 else .8
for i, a in enumerate(E['ego']): fx(L.impact({'dur': 1.2}), a, -4, .3 * (-1) ** i, .4); fx(L.boom({}), a, -6, 0, .3); mu(tom(52), a, -3, 0, .3); mu(snare(), a + B / 2, -10, .1, .3); M.duck(a)
BIG = [(41, (57, 60, 65)), (41, (57, 60, 65)), (46, (58, 62, 65)), (48, (60, 64, 67)), (50, (62, 65, 69)), (46, (58, 62, 65)), (43, (58, 62, 67)), (48, (60, 64, 67))]; hm = [(0, 65, .75), (.75, 69, .25), (1, 72, 1), (2, 74, .5), (2.5, 72, .5), (3, 67, 1), (4, 69, .75), (4.75, 72, .25), (5, 77, 1.5), (6.5, 76, .5), (7, 74, .9)]
nb = int((w1 - w0) / B) + 1
for i in range(nb):
    a = w0 + i * B; c, tri = BIG[i % 8]; d = min(B * 1.05, w1 - a + .3)
    if d < .1: break
    mu(bass(c, d), a, -9)
    for m in tri: mu(strings(m + 12, d, .05, .12), a, -10, (m % 5 - 2) * .22, .4); mu(choir(m + 12, d, .08, .15), a, -16, (2 - m % 5) * .2, .5)
for s, m, d in hm:
    a = w0 + s * B
    if a < w1 - .1: mu(horn(m, d * B + .06), a, -6, -.1, .4); mu(horn(m - 12, d * B + .06), a, -10, .1, .4)
for i in range(9):                                                              # she calls, twice, thinner each time
    a = E['call'] + i * .27; v = -9 - 1.3 * i
    if a < E['away'] + .3: she((77, 81, 79)[i % 3], a, v)
fx(L.breath({}), E['left'] + .3, -20, -.5, .4)
# the tower: his half of the tune, and holes where she was
fx(L.thud({'pitch': 110}), E['tower'] + .5, -8, 0, .3); fx(L.whoosh({'dur': 1.5, 'lo': 80, 'hi': 500, 'up': False}), E['sink'], -11, -.4, .3); fx(L.wind({'dur': E['turn'] - E['tower']}), E['tower'] + .3, -14, .2, .3); a0 = E['alone']
for i, (s, m, w) in enumerate(TUNE[:12]):
    a = a0 + .15 + s * .42
    if w == 0 and a < E['face'] + 2.2: mu(marimba(m, 1.2), a, -10 - .8 * i, 0, .9); mu(marimba(m - 12, 1.2), a, -15 - .8 * i, 0, .9)
fx(L.breath({}), E['arms'] + .1, -12, 0, .5); fx(L.breath({}), E['down'] + .2, -11, 0, .4)
for i, m in enumerate((38, 45, 50, 53)): mu(horn(m, E['turn'] - E['face'] + .4, 1.4, .3), E['face'] + .1, -14 + .5 * i, (i - 1.5) * .3, .5); mu(choir(m + 12, E['turn'] - E['face'] + .4, 1.8, .3), E['face'] + .1, -19, (1.5 - i) * .3, .6)
fx(L.rumble({'dur': 2.6}), E['face'], -13)
# the fight: each blow is answered by something larger
p = E['punch']; t = E['turn'] + .1; i = 0
while t < E['close']: mu(tom(66 + 8 * (i % 3)), t, -12, .2 * (-1) ** i, .3); mu(pizz(50 + (i % 4), .3), t, -11, 0, .2); t += .2; i += 1
for i, a in enumerate(p):
    fx(L.whoosh({'dur': .16}), a - .14, -11); fx(L.thud({'pitch': 96 - 5 * i}), a, -1, 0, .2); fx(L.slam({'dur': .7}), a, -5, .1, .3); fx(L.impact({'dur': .9}), a, -5 + .4 * i, .1, .4)
    for q in (38 - i, 45 - i, 50 - i, 57 - i, 62 - i): mu(horn(q, .42 + .05 * i, .04), a + .13, -8 + .9 * i, .3, .45)
    fx(L.crash({}), a + .01, -10 + .6 * i, .2, .2)
cl_ = E['close']; bl = E['black']; mu(L.riser({'dur': bl - cl_}), cl_, -8, 0, .2)
for m in (38, 39, 44, 50, 51): mu(horn(m, bl - cl_ + .1, .5), cl_, -9, (m % 5 - 2) * .3, .4)
for i in range(4): fx(L.wobble({}), cl_ + .15 + .2 * i, -17, 0, .3)
fx(L.slam({'dur': 1.0}), bl - .1, 1, 0, .2); fx(L.boom({}), bl - .1, -1)
# the black: a heart, two eyes, one tune found again
fx(L.breath({}), E['heart'] + .1, -8)
for a in np.arange(E['heart'], E['drop'] - .6, .95): fx(L.thud({'pitch': 60, 'dur': .3}), a, -8, 0, .3); fx(L.thud({'pitch': 56, 'dur': .25}), a + .22, -11, 0, .3)
mu(strings(50, 2.4, .8, .8), E['eyes'] - .1, -17, .2, .7); mu(horn(50, 1.2, .4, .2), E['eyes'] + .1, -17, -.4, .8); mu(horn(53, 1.4, .4, .2), E['eyes'] + 1.2, -19, -.4, .8)
for i, (dt, m) in enumerate(((0, 60), (.55, 65), (1.1, 64), (1.65, 62))): mu(piano(m, 3), E['take'] - .9 + dt, -9, 0, .8)
fx(L.clink({}) if hasattr(L, 'clink') else L.tick({}), E['take'] + .1, -14, 0, .5); d0 = E['drop']; fx(L.whoosh({'dur': .5, 'lo': 300, 'hi': 1500, 'up': False}), d0, -17)
rg = E['ring']; [(fx(L.clang({'dur': 1.4, 'pitch': 1180 + 30 * i}), rg + a, v, 0, .9), mu(bellp(89, 2.6), rg + a, v - 3, 0, .9)) for i, (a, v) in enumerate(((0, -8), (.42, -13), (.68, -17), (.84, -21)))]
# he lets go: one instrument after another comes back
s0, s1 = E['step'], E['catch']; fx(L.wind({'dur': s1 - s0}), s0 + .1, -9, 0, .2); fx(L.whoosh({'dur': 1.0}), s0 + .1, -9); Q = .26; nn = int((s1 - s0 - .3) / Q); st = s1 - nn * Q
for i in range(nn):
    a = st + i * Q; u = i / nn; c, tri = CH[(i // 4) % 4]; _, m, w = TUNE[i % 16]
    if w == 0: me_(m, a, -13 + 8 * u)
    if i % 4 == 0:
        for q in tri: mu(strings(q - (0 if u > .5 else 12), Q * 4.3, .1, .2), a, -18 + 8 * u, (q % 5 - 2) * .25, .5)
        mu(piano(c, 2), a, -15 + 6 * u, 0, .5)
        if u > .45: mu(bass(c, Q * 3.5), a, -15 + 5 * u)
    if u > .3 and i % 2 == 0: mu(tom(70), a, -20 + 12 * u, 0, .3)
    if u > .7: mu(snare(), a, -24 + 12 * u, .2, .3); mu(snare(), a + Q / 2, -26 + 12 * u, -.2, .3)
mu(L.riser({'dur': 1.4}), s1 - 1.4, -12, 0, .2)
fx(L.thud({'pitch': 120}), s1, -3, 0, .2); fx(clapn(2, .008), s1, -4, 0, .2); fx(L.impact({'dur': 1.5}), s1, -4, 0, .5); fx(L.chime({}), s1 + .02, -11, .2, .8)
for m in (41, 53, 57, 60, 65, 69, 72, 77, 81): mu(piano(m, 3), s1, -10, (m % 5 - 2) * .2, .5)
for m in (65, 69, 72, 77): mu(choir(m, 1.9, .05, .5), s1, -13, (m % 3 - 1) * .3, .6)
n = together(s1, E['home'] + .1, db=-4, drums=1.6)
for i in range(3): fx(L.squeeze({}), E['pull2'] + .08 + .25 * i, -14)
# home: the two halves, soft; and a very small horn
n = together(E['home'] + .1, D - 2.6, Q=.29, db=-10, drums=.35, n0=0)
pl = E['plop']; fx(L.boing({}), pl, -13, -.4, .2); fx(L.thud({'pitch': 230, 'dur': .15}), pl, -10, -.4)
for i, (m, d) in enumerate(((77, .10), (77, .10), (84, .3))): mu(horn(m, d + .06, .02, .4), pl + .28 + .13 * i, -13, -.45, .4)
for i in range(int((E['trot2'] - E['trot']) / .115)): fx(L.tick({}), E['trot'] + .115 * i, -17, -.4 + .02 * i, .1)
pa = E['pat']; [fx(L.thud({'pitch': 260, 'dur': .1}), pa + .12 + .35 * i, -15, -.1, .1) for i in range(4)]; mu(horn(81, .16, .02, .3), pa + .45, -15, -.3, .4); mu(horn(84, .3, .02, .3), pa + .62, -15, -.3, .4)
en = D - 2.6
for i, ms in enumerate(((41, 53, 60, 65, 69), (46, 53, 58, 65, 70), (41, 53, 60, 65, 72))):
    for k, m in enumerate(ms): mu(piano(m, 3.6), en + (.0, .75, 1.5)[i] + .02 * k, -12, (k - 2) * .15, .6)
me_(72, en, -9); she(77, en + .29, -9); me_(74, en + .75, -9); she(77, en + 1.04, -10); me_(77, en + 1.5, -9); she(81, en + 1.5, -10)
for m in (60, 65, 69, 72): mu(strings(m, 2.8, .4, 1.0), en, -17, (m % 3 - 1) * .3, .6)
fx(L.birds({'dur': 3.5}), E['home'] + .4, -25, .4, .3); fx(L.birds({'dur': 3.5}), D - 4, -25, -.3, .3)
for a in E['steps']: fx(L.footsteps({'n': 1}), a, -15, 0, .1)
M.cut(bl + .02, E['heart'] - .1)
M.master(H + '/out/sound_raw.wav', quiet=[[E['q1'], E['q2']]], end=.7)
