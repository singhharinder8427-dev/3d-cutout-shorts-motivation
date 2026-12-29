"""Soundtrack of Everyone Took One Thread: python3 sound.py -> out/sound_raw.wav. All made by code. He is a plucked string, warm and low; the girl is a small bell.
Every thread he gives away is one note. In the spin the same notes run faster and faster until nothing is left. After the no they come back, first two, then everybody."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(4)
def tom(p=62): t = T(.8); return norm(np.sin(2 * np.pi * np.cumsum(p + 60 * np.exp(-t / .03)) / SR) * np.exp(-t / .24) + .22 * band(noise(.8), 200, 2500) * np.exp(-t / .02))
def sing(m0, m1, d, br=.5):                                                    # a thread pulled tight: one long, thin, rising note
    t = T(d); f = hz(m0) * 2 ** ((m1 - m0) / 12 * (t / d) ** 1.6) * (1 + .005 * np.sin(2 * np.pi * 7 * t)); ph = 2 * np.pi * np.cumsum(f) / SR; return norm(sum(np.sin(k * ph) / k ** (1.5 - br) for k in range(1, 9))) * np.minimum(1, t / .15) * (.35 + .65 * t / d) * (.8 + .2 * np.sin(2 * np.pi * 13 * t))
def reel(d, r0=14, r1=14):                                                     # rows running out: soft ticks, faster or slower
    x = np.zeros(int(SR * d)); a = 0
    while a < d - .03: u = a / d; c = band(noise(.022), 900, 3600) * np.exp(-T(.022) / .006); i = int(a * SR); x[i:i + len(c)] += c[:len(x) - i] * (.6 + .4 * rng.random()); a += 1 / (r0 + (r1 - r0) * u)
    return norm(x)
his = lambda m, t, db, r=.3, p=-.12: (mu(pizz(m, .7), t, db, p, r), mu(marimba(m, 1.0), t, db - 3, p, r), mu(pizz(m - 12, .5), t, db - 9, p, r)); hers = lambda m, t, db, r=.6: (mu(bellp(m, 1.8), t, db, .28, r), mu(marimba(m, .6), t, db - 7, .28, r))
CH = [(38, (57, 62, 65)), (46, (58, 62, 65)), (41, (57, 60, 65)), (48, (55, 60, 64))]            # Dm Bb F C
TU = [62, 69, 74, 72, 70, 65, 74, 69, 65, 72, 77, 76, 72, 67, 76, 74]; Q = .30
def walk(a, b, db=-9, beat=1., n0=0, bell=0, pad=1., q=Q, up=0):
    n = n0; t = a
    while t < b - .05:
        c, tri = CH[(n // 4) % 4]; his(TU[n % 16] + up, t, db - (2 if n % 2 else 0))
        if n % 4 == 0:
            mu(bass(c, q * 3.4), t, db - 5)
            if pad:
                for i, m in enumerate(tri): mu(strings(m, min(q * 4.4, b - t + .3), .18, .4), t, db - 9 + 2 * pad, (i - 1) * .35, .5)
        if beat and n % 4 == 0: mu(kick(), t, db - 4 + 3 * beat); M.duck(t)
        if beat and n % 4 == 2: mu(snare(), t, db - 12 + 4 * beat, .05, .35)
        if beat and n % 2: mu(hat(), t, db - 17 + 2 * beat, .3)
        if bell and n % 4 in (1, 3): hers(tri[(n // 2) % 3] + 24, t + q / 2, db - 5)
        t += q; n += 1
    return n
# ---- the storm, and he in it
fx(L.wind({'dur': 5.5}), 0, -12, .2, .2); fx(L.whoosh({'dur': 1.3, 'lo': 90, 'hi': 900}), E['gust'] - .2, -8, .4, .2); n = walk(.05, E['see'], -8, .8, pad=.6)
hers(74, E['girlsees'], -13); hers(72, E['girlsees'] + .35, -14); his(62, E['kneel'], -12); mu(strings(57, 2.6, .8, .8), E['kneel'], -17, 0, .5); mu(strings(62, 2.6, .8, .8), E['kneel'], -18, .2, .5); mu(strings(65, 2.6, 1., .8), E['kneel'] + .3, -19, -.2, .5)
fx(L.rustle({'dur': .5}), E['kneel'], -18); fx(reel(.7, 16, 22), E['pull1'], -17, -.1); his(69, E['pull1'] + .05, -8); his(74, E['pull1'] + .5, -8)
for i, m in enumerate((74, 77, 79)): hers(m, E['wind1'] + .18 * i, -11 + i)
hers(81, E['tie1'], -6); hers(86, E['happy'] + .06, -9); [mu(bellp(93 + 2 * i, .7), E['tie1'] + .1 + .07 * i, -20, .3 - .2 * i, .7) for i in range(4)]; fx(L.wind({'dur': 13}), 4.6, -21, -.2, .3)
# ---- everyone: one note for every thread, and a beat that grows out of it
n = walk(E['go1'] + .05, E['takes'][0] - .1, -10, .5, pad=.5); K = E['takes']; NOTE = (69, 72, 74, 76, 77, 79, 81)
t = K[0]; i = 0; q = .30
while t < E['spin'] - .02:
    u = (t - K[0]) / (E['spin'] - K[0]); c, tri = CH[(i // 4) % 4]; q = .30 - .045 * u
    his(TU[i % 16], t, -12 + 2 * u); i % 4 == 0 and (mu(bass(c, q * 3.4), t, -12 + 2 * u), mu(kick(), t, -10 + 5 * u), M.duck(t)); i % 4 == 2 and mu(snare(), t, -15 + 5 * u, 0, .3); i % 2 and mu(hat(), t, -19 + 4 * u, .3)
    t += q; i += 1
for j, k in enumerate(K): hers(NOTE[j], k, -6 - .3 * j, .5); fx(reel(.55, 18, 26), k, -14 + .5 * j, .1); fx(L.squeak({}) if j > 3 else L.rustle({'dur': .25}), k - .05, -21); mu(tom(58 + 3 * j), k, -12 + j, .1, .3)
fx(L.gasp({}), K[4] + .75, -13)
# ---- the spin: the seven notes in a circle, each turn faster
a, b = E['spin'], E['stop']; t = a; i = 0
while t < b - .02:
    u = (t - a) / (b - a); q = .235 * (1 - u) + .068 * u; m = NOTE[i % 7] + (12 if u > .72 and i % 2 else 0); mu(pizz(m, .4), t, -9 + 3 * u, .5 * np.sin(i * .9), .3); mu(marimba(m, .5), t, -11 + 3 * u, .5 * np.sin(i * .9), .3); mu(bellp(m + 12, .6), t, -19 + 5 * u, -.5 * np.sin(i * .9), .4)
    t += q; i += 1
B4 = .47; t = a; i = 0
while t < b - .05:
    u = (t - a) / (b - a); c, tri = CH[(i // 4) % 4]; mu(kick(), t, -3); M.duck(t); mu(bass(c, .4), t, -6 + u); mu(bass(c, .2), t + .235, -8 + u); i % 2 and mu(snare(), t, -7 + 2 * u, 0, .3); [mu(hat(), t + .1175 * j, -15 + 2 * u, .3) for j in range(4)]
    if i % 4 == 0:
        for x, m in enumerate(tri): mu(strings(m + 12, min(B4 * 4.1, b - t), .08, .1), t, -10 + 2 * u, (x - 1) * .4, .4); mu(choir(m + 12, min(B4 * 4.1, b - t), .15, .1), t, -15 + 3 * u, (1 - x) * .4, .5)
    t += B4; i += 1
for k in E['turns']: fx(L.whoosh({'dur': .32}), k - .16, -9, .3); mu(tom(66), k, -8, 0, .3)
fx(reel(b - a, 16, 62), a, -10); mu(L.riser({'dur': 1.9}), b - 1.9, -11, 0, .2); fx(L.thud({'pitch': 84}), b, 0, 0, .25); fx(L.slam({'dur': .6}), b, -7, 0, .3); fx(L.twang({}), b + .02, -9, .2, .4)
# ---- he asks now
s = E['stop']; fx(L.breath({}), s + .35, -10, 0, .3); fx(L.wind({'dur': 5.4}), s + .4, -9, -.3, .2); fx(L.wind({'dur': 5.6}), s + 5.6, -7, .3, .2); fx(L.whoosh({'dur': 2., 'lo': 80, 'hi': 700}), s + 2.2, -13, -.4, .3)
[fx(L.footsteps({'n': 1}), E['pass0'] + .21 * i + .05 * rng.random(), -16 - .25 * i, -.4 + .055 * i, .15) for i in range(16)]
for i, (dt, m) in enumerate(((0, 69), (.8, 65), (1.7, 62))): mu(piano(m, 3.4), E['beg'] + .2 + dt, -12 - i, 0, .8)
hers(74, E['look'] + .05, -15, .9); hers(72, E['look'] + .45, -17, .9)
for a in np.arange(E['pass0'] + .4, E['black'] - .4, 1.02): fx(L.thud({'pitch': 58, 'dur': .3}), a, -11, 0, .2); fx(L.thud({'pitch': 54, 'dur': .25}), a + .23, -14, 0, .2)
# ---- the tall one
[fx(L.thud({'pitch': 66 - 2 * i}), E['tallstep'] + .1 + .46 * i, -7 + i, .5 - .1 * i, .3) for i in range(4)]; [mu(strings(m, 4.4, 1.2, .8), E['back'] + .3, -11, (i - 1) * .3, .5) for i, m in enumerate((38, 45, 50))]; his(74, E['hopeup'], -9); hers(77, E['hopeup'] + .3, -14)
h = E['hook']; mu(strings(39, 2.4, .1, .5), h + .1, -9, 0, .4); mu(strings(44, 2.4, .1, .5), h + .1, -11, .2, .4); mu(pizz(51, .6), h + .12, -8); fx(reel(E['last'] - h + .3, 34, 9), h + .1, -9, .1)
for i, m in enumerate((69, 65, 62, 57, 50)): mu(pizz(m, .7), h + .45 + .36 * i, -9 - .8 * i, 0, .4)
fx(L.breath({}), E['last'] - .1, -9, 0, .4); fx(L.boom({}), E['black'] - .25, -7, 0, .4)
# ---- black: the thread runs, the hand closes
f, c = E['fist'], E['close']; fx(reel(c - f - .28, 20, 24), f + .25, -12, 0, .15); [fx(L.thud({'pitch': 56, 'dur': .3}), x, -12, 0, .2) for x in (f + .55, f + 1.5)]; mu(sing(62, 62.4, c - f - .5, .2), f + .4, -25, 0, .6)
fx(L.thud({'pitch': 98}), c, 1, 0, .25); fx(L.slam({'dur': .4}), c, -6, 0, .3); mu(pizz(50, 1.2), c, -4, 0, .6); mu(pizz(62, 1.2), c, -6, 0, .6); mu(piano(38, 3.5), c, -8, 0, .7); mu(strings(50, 1.8, .9, .3), c + .25, -14, 0, .6)
# ---- no
t0, sn = E['tight'], E['snap']; fx(L.twang({}), t0 + .02, -5, .2, .3); mu(tom(50), t0, -1, 0, .3); mu(pizz(57, .8), t0, -5); mu(sing(62, 74, sn - t0 - .02, .55), t0 + .1, -10, .1, .4); mu(sing(50, 62, sn - t0 - .02, .45), t0 + .1, -12, -.1, .4); t = t0 + .35; i = 0
while t < sn - .05:
    u = (t - t0) / (sn - t0); mu(tom(50 + 22 * u), t, -8 + 6 * u, .3 * (-1) ** i, .3); i % 2 == 0 and mu(kick(), t, -8 + 5 * u); u > .55 and mu(snare(), t, -16 + 9 * u, 0, .3); i % 4 == 0 and [mu(strings(m, .9, .05, .2), t, -13 + 6 * u, 0, .3) for m in (38, 45, 50, 57)]; t += .235 - .10 * u; i += 1
fx(L.sweep_broom({'dur': .5}) if hasattr(L, 'sweep_broom') else L.rustle({'dur': .5}), E['slide'], -13); fx(L.snow_steps({'n': 2}), E['slide'], -9); fx(L.creak({}), E['tug'] + .9, -15, .1); mu(L.riser({'dur': 1.3}), sn - 1.3, -9, 0, .2)
for i in range(3): mu(bellp(86 + 3 * i, .9), E['light'] + .28 * i, -13 + i, -.1 + .2 * i, .6)
fx(L.impact({'dur': 1.8}), sn, 1, 0, .5); fx(L.boom({}), sn, 0, 0, .4); fx(L.crash({}), sn, -7, .1, .4); fx(L.twang({}), sn, -4, .2, .4); mu(kick(), sn, 1)
for m in (38, 50, 57, 62, 65, 69, 74): mu(piano(m, 3.4), sn, -9, (m % 5 - 2) * .2, .6); mu(strings(m, 2.4, .05, 1.2), sn, -13, (m % 3 - 1) * .3, .6)
for m in (62, 65, 69): mu(choir(m, 2.0, .05, .9), sn, -12, (m % 3 - 1) * .4, .7)
fx(L.thud({'pitch': 74}), E['fall'] - .02, 3, .35, .2); fx(L.impact({'dur': 1.0}), E['fall'] - .01, -3, .35, .3); fx(L.snow_steps({'n': 1}), E['fall'], -6, .4)
# ---- one stays
for i in range(12): fx(L.footsteps({'n': 1}), E['crowd1'] + .23 * i, -18 - .4 * i, .3, .3)
fx(L.wind({'dur': 7}), E['fall'], -20, 0, .4); mu(strings(62, 3.2, 1., 1.), E['crowd1'], -17, 0, .6); mu(strings(57, 3.2, 1., 1.), E['crowd1'], -18, .3, .6); his(62, E['crowd2'], -12, .7)
for i, m in enumerate((74, 77, 76, 74)): hers(m, E['girl'] + .1 + .38 * i, -9, .8)
his(69, E['offer'] - .15, -9, .6); hers(77, E['offer'] + .15, -8, .7); his(70, E['offer'] + .5, -9, .6); hers(79, E['offer'] + .8, -8, .7); his(72, E['offer'] + 1.1, -9, .6); hers(81, E['offer'] + 1.4, -7, .7); fx(L.rustle({'dur': .5}), E['offer'] + 1.2, -17)
kn = E['knot']; mu(L.riser({'dur': .9}), kn - .9, -17, 0, .4)
for m in (41, 53, 57, 60, 65, 69, 72, 77): mu(piano(m, 4), kn, -9, (m % 5 - 2) * .2, .7)
for m in (53, 60, 65, 69): mu(strings(m, 3.0, .15, 1.), kn, -11, (m % 3 - 1) * .4, .6); mu(choir(m + 12, 2.6, .2, 1.), kn, -14, (1 - m % 3) * .4, .7)
fx(L.chime({}), kn, -13, .1, .8); hers(89, kn + .02, -6, .8)
# ---- morning: everybody has the tune again
w = E['knit']; fx(reel(1.4, 22, 30), w, -17); n = walk(kn + 1.2, w + .05, -10, .0, n0=8, bell=1, pad=1.3); m0 = kn + 1.2 + (n - 8) * Q
def full_(a, b, db, n0):
    n = n0; t = a
    while t < b - .05:
        n_ = n; u = walk(t, t + Q, db, .9, n0=n_, bell=1, pad=1.5); c, tri = CH[(n // 4) % 4]
        if n % 8 == 0: [mu(choir(m + 12, Q * 8, .2, .5), t, db - 6, (i - 1) * .4, .6) for i, m in enumerate(tri)]
        t += Q; n += 1
    return n, t
n, t = full_(m0, D - 3.1, -8, n)
g = E['give']; hers(81, g + .45, -6, .7); his(74, g + .1, -7); fx(reel(.5, 18, 22), g + .1, -18); hers(86, E['neck'] + .05, -8, .7)
for i, (dt, ms) in enumerate(((0, (46, 58, 62, 65, 70)), (.75, (48, 60, 64, 67, 72)), (1.5, (41, 53, 60, 65, 69)))):
    for k, m in enumerate(ms): mu(piano(m, 3.4), t + dt + .02 * k, -11, (k - 2) * .15, .7)
    his((74, 76, 77)[i], t + dt, -9, .5); hers((82, 84, 89)[i], t + dt + .3 * (i < 2), -10, .7)
for m in (53, 60, 65, 69): mu(strings(m, 2.9, .5, 1.1), t, -16, (m % 3 - 1) * .3, .6)
fx(L.birds({'dur': 3.4}), E['walk'] + 1, -26, .4, .4); fx(L.birds({'dur': 3.2}), D - 3.4, -26, -.3, .4)
for a in E['steps']: fx(L.snow_steps({'n': 1}), a, -13, 0, .08)
M.cut(E['black'] + .22, f + .15)
M.master(H + '/out/sound_raw.wav', quiet=[[E['q1'], E['q2']]], end=.7)
