"""Soundtrack of He Said I'm Fine Again: python3 sound.py -> out/sound_raw.wav. All made by code.
A slow, cosy beat for his room; the phone has its own bright, cheap tune. With every "I'm fine" the beat gets duller, as if somebody shut a door in front of it, until only the rain is left.
The friend is a guitar outside the door. When they wash up, plates, water and steps become the beat, and for the first time the whole band plays with open windows."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx = M.fx; rng = np.random.default_rng(8)
FC = [(0, 9000), (E['ans1'], 9000), (E['ans1'] + 1, 3600), (E['ans2'], 3600), (E['ans2'] + 1, 2000), (E['ans3'], 1700), (E['ans3'] + 1.2, 1000), (E['ans4'], 700), (E['wash'], 700), (E['wash'] + .1, 5000), (E['clean'], 12000), (D, 12000)]
fc = lambda t: float(np.interp(t, [a for a, _ in FC], [b for _, b in FC]))
def mu(x, t, db, pan=0., rev=0.): f = fc(t); M.mu(band(np.asarray(x), 30, f) if f < 8500 else x, t, db + (0 if f > 3000 else 2.5), pan, rev)
def guitar(m, d=2.2, br=.5):                                                 # a plucked steel string (Karplus and Strong)
    n = int(SR / hz(m)); b = rng.uniform(-1, 1, n); b = np.convolve(b, np.ones(3) / 3, 'same') if br < .6 else b; N = int(SR * d); y = np.zeros(N); y[:n] = b
    for i in range(n, N, n - 1):
        j = min(N, i + n - 1); k = j - i; y[i:j] = .996 * .5 * (y[i - n:i - n + k] + y[i - n + 1:i - n + 1 + k])
    return norm(band(y, 70, 6500)) * np.minimum(1, T(d) / .003) * np.clip((d - T(d)) / .2, 0, 1)
def cheap(m, d=.13): t = T(d); return norm(band(np.sign(np.sin(2 * np.pi * hz(m) * t)), 900, 3600)) * np.exp(-t / .07)
def meow():
    d = .62; t = T(d); f = np.interp(t, [0, .12, .3, .62], [430, 760, 690, 430]) * (1 + .012 * np.sin(2 * np.pi * 24 * t)); ph = 2 * np.pi * np.cumsum(f) / SR; x = sum(np.sin(k * ph) / k ** .8 for k in range(1, 14)); a = band(x, 500, 1300) + .8 * band(x, 1500, 3400) * np.interp(t, [0, .15, .4, .62], [.2, 1, .6, .1]); return norm(a) * np.interp(t, [0, .05, .4, .62], [0, 1, .7, 0])
def buzz(n=2):
    x = np.zeros(int(SR * .34 * n))
    for i in range(n): t = T(.22); b = np.sign(np.sin(2 * np.pi * 155 * t)) * .6 + np.sin(2 * np.pi * 155 * t); j = int(SR * .34 * i); x[j:j + len(b)] += band(b, 110, 1800) * np.minimum(1, t / .01) * np.clip((.22 - t) / .02, 0, 1)
    return norm(x)
def pop(up=1): t = T(.10); f = np.interp(t, [0, .06], [420, 920] if up else [700, 380]); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .035))
key = lambda: norm(band(noise(.03), 1500, 6000) * np.exp(-T(.03) / .005) + .4 * np.sin(2 * np.pi * 240 * T(.03)) * np.exp(-T(.03) / .008)); box_ = lambda p=150: norm(band(noise(.16), 120, 1500) * np.exp(-T(.16) / .03) + .7 * np.sin(2 * np.pi * p * T(.16)) * np.exp(-T(.16) / .04)); plate = lambda m=88: norm(sum(np.sin(2 * np.pi * hz(m) * k * T(.35)) * np.exp(-T(.35) / q) * a for k, q, a in ((1, .09, 1), (2.7, .05, .6), (5.1, .025, .4))))
rain = lambda d, f=5200: norm(band(noise(d), 500, f)) * np.minimum(1, T(d) / .6) * np.clip((d - T(d)) / .6, 0, 1)
# Fmaj7  Em7  Dm7  Cmaj7: bass and soft piano
CH = [(41, (57, 60, 64)), (40, (55, 59, 62)), (38, (53, 57, 60)), (36, (52, 55, 59))]; TU = [(0, 72), (1.5, 76), (3, 74), (4, 71), (5.5, 74), (7, 72), (8, 69), (9.5, 72), (11, 71), (12, 67), (13.5, 71), (15, 72)]; Q = .36
def room(a, b, db=-9, n0=0, tune=1., kit=1., shift=0, q=Q, full=0):
    n = n0; t = a
    while t < b - .04:
        bar, k = (n // 4) % 4, n % 4; c, tri = CH[bar]; sw = .05 if n % 2 else 0; s = t + sw
        if k == 0:
            mu(bass(c + shift, q * 2.7), t, db - 1)
            for i, m in enumerate(tri): mu(piano(m + shift, 2.0), t + .014 * i, db - 4, (i - 1) * .25, .35)
            if full:
                for i, m in enumerate(tri): mu(strings(m + 12 + shift, q * 4.3, .15, .3), t, db - 8, (i - 1) * .45, .5)
        if k == 2 and full: [mu(guitar(m + 12 + shift, 1.0), t + .02 * i, db - 5, -.35, .3) for i, m in enumerate(tri)]
        if kit:
            if k == 0 or n % 8 == 5: mu(kick(), t, db - 1 + 3 * kit); k == 0 and M.duck(t)
            if k == 2: mu(snare(), t, db - 9 + 4 * kit, .05, .3)
            mu(hat(), s, db - 15 + 3 * kit, .3)
        for x, m in TU:
            if tune and abs(x - n % 16) < .01 or tune and abs(x - .5 - n % 16) < .01: mu(marimba(m + shift, .9), t + (.5 * q if x % 1 else 0), db - 5 + 2 * tune, .15, .45); full and mu(bellp(m + 12 + shift, .9), t + (.5 * q if x % 1 else 0), db - 13, -.2, .6)
        t += q; n += 1
    return n
# ---- what they see
t = 0.
for i, m in enumerate((84, 88, 91, 88, 86, 89, 93, 89, 84, 88, 91, 96, 95, 91)):
    if .0 + i * .135 < E['hang'] - .05: fx(cheap(m), i * .135, -9 if i % 2 else -7, .1); i % 4 == 0 and fx(cheap(m - 24, .12), i * .135, -10)
fx(pop(), E['q0'], -9, -.2); fx(pop(), E['a0'], -8, .2); fx(cheap(79, .12), E['hang'], -5); fx(cheap(72, .2), E['hang'] + .12, -5)
# ---- what is true: the room, the rain, the beat
fx(rain(E['jump'][0] - E['hang'] + .5), E['hang'] + .1, -23, -.3); fx(L.breath({}), E['hang'] + .55, -13, .1, .2); t0 = E['hang'] + .95; n = room(t0, E['jump'][0] + .1, -8, tune=1.)
fx(box_(190), E['catdown'], -14, -.2); [fx(L.tick({}), E['catdown'] + .09 * i, -22, -.2) for i in range(5)]
for i in range(16): fx(key(), E['pour'] + .1 + .045 * i + .01 * rng.random(), -19 + 3 * rng.random(), -.1)
for i in range(6): fx(L.munch({}) if hasattr(L, 'munch') else key(), E['eatcat'] + .25 * i, -25, -.1)
for c in E['crunch']: fx(L.chew({}) if hasattr(L, 'chew') else key(), c, -13)
fx(L.thud({'pitch': 110, 'dur': .2}), E['sit'] + .25, -14); fx(buzz(1), E['mom'] - .05, -17); fx(pop(), E['mom'] + .05, -9, -.2); fx(pop(), E['ans1'], -8, .2)
for a in E['steps']: fx(L.footsteps({'n': 1}), a, -19, 0, .08)
def sweep(t, db=-15): fx(L.whoosh({'dur': .7, 'lo': 200, 'hi': 2200}), t - .35, db, .2, .3); [fx(L.tick({}), t - .3 + .075 * i, -19, .3 * (-1) ** i) for i in range(8)]
sweep(E['jump'][0])
# ---- work
n = room(E['jump'][0] + .15, E['jump'][1], -9, n, tune=.6); t = E['jump'][0] + .4
while t < E['cat2']: fx(key(), t, -17 + 4 * rng.random(), .1); t += .085 + .06 * rng.random() + (.2 if rng.random() < .12 else 0)
for i in range(9): fx(key(), E['catup'] + .12 * i, -11 + 3 * rng.random(), .3 - .05 * i)
fx(buzz(1), E['boss'] - .05, -19); fx(pop(), E['boss'], -9, -.1); fx(pop(), E['ans2'], -8, .2); fx(box_(260), E['shut'] + .05, -7, .1); fx(L.breath({}), E['shut'] + .3, -14); sweep(E['jump'][1])
# ---- the same days, always a little lower
a = E['jump'][1] + .1
for i, b in enumerate((E['days'][0], E['days'][1], E['k1'][0] - .9)):
    room(a, b, -12 - 1.5 * i, 0, tune=.8 - .3 * i, kit=.8 - .3 * i, shift=-i); i < 2 and sweep(b, -17); a = b + .1
fx(buzz(1), E['fr'] - .05, -20); fx(pop(), E['fr'], -10, -.2); fx(pop(), E['ans3'], -9, .2)
# ---- 3:12
r0 = E['days'][1] + .6; fx(rain(E['hand'] - r0), r0, -19, -.2); fx(L.clock({}) if hasattr(L, 'clock') else L.tick({}), E['k1'][0] - .8, -26); UP = (60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81)
for i, k in enumerate(E['k1']): fx(key(), k, -13); fx(piano(UP[i % 13], 2.0), k + .01, -16, -.1 + .02 * i, .6)
for i, k in enumerate(E['k2']): fx(key(), k, -14); fx(piano(UP[max(0, len(E['k1']) - 1 - i)] - 1, .4), k + .01, -18, .1, .4)
fx(pop(0), E['ans4'], -7, .2); fx(piano(41, 3.5), E['ans4'] + .02, -12, 0, .7); fx(piano(53, 3.5), E['ans4'] + .02, -14, 0, .7)
# ---- not at home
o = E['out']; fx(buzz(2), o - .06, -3, .1); fx(pop(), o, -7); fx(strings(76, .5, .02, .2), o + .05, -13, 0, .3); fx(strings(77, .5, .02, .2), o + .05, -14, 0, .3); fx(L.gasp({}), o + .15, -12); fx(L.rustle({'dur': .35}), o + .25, -14)
fx(L.clicks({}) if False else key(), E['on'], -4); fx(box_(120), E['on'] + .02, -13); fx(L.thud({'pitch': 130, 'dur': .2}), E['kick'], -5); fx(L.wood_scrape({}) if hasattr(L, 'wood_scrape') else L.rustle({'dur': .3}), E['kick'] + .05, -16, -.2); fx(key(), E['off'], -4)
for i, m in enumerate((57, 60, 59, 62, 61, 64, 63)): x = E['tip0'] + i * (E['tip1'] - E['tip0']) / 7; fx(pizz(m, .3), x, -7, .1 - .06 * i, .25); fx(pizz(m - 12, .3), x, -11, .1 - .06 * i, .2)
fx(meow(), E['meow'], -1, .25, .25); fx(pizz(45, .5), E['meow'] + .75, -9, 0, .3)
# ---- the door between them: a guitar outside, his own tune inside
fx(L.rustle({'dur': .8}), E['slide1'] + .1, -13, -.4); fx(L.thud({'pitch': 95, 'dur': .25}), E['slide1'] + .8, -9, -.4); g0 = E['slide1'] + .75; q = .33; AR = [(41, 57, 60, 64, 60, 57), (40, 55, 59, 62, 59, 55), (38, 53, 57, 60, 57, 53), (36, 52, 55, 59, 55, 52)]; t = g0; i = 0
while t < E['hand'] - .1:
    b = AR[(i // 6) % 4]; m = b[i % 6]; fx(guitar(m + 12 if i % 6 else m + 12, 1.9), t, -8 if i % 6 else -6, -.42, .35); t += q; i += 1
fx(pop(), E['m5'], -8, -.4); fx(buzz(1), E['m5'], -17, .3); fx(pop(), E['m6'], -8, -.4); fx(buzz(1), E['m6'], -17, .3); fx(L.rustle({'dur': .8}), E['slide2'] + .2, -13, .4); fx(L.thud({'pitch': 92, 'dur': .25}), E['slide2'] + .9, -9, .4)
for k, m in enumerate((72, 76, 74, 71, 74, 72)): x = E['slide2'] + 1.05 + .5 * k; x < E['hand'] - .2 and (fx(piano(m, 2.4), x, -9, .42, .6), fx(marimba(m, .9), x, -14, .42, .5))
# ---- he opens
h = E['hand']; fx(L.breath({}), h - .35, -9, .2, .3); fx(key(), E['open'] - .06, -2, 0, .3); fx(box_(210), E['open'] - .04, -5); fx(L.creak({}), E['open'] + .02, -11, -.1, .4)
for i in range(9): fx(box_(130 + 14 * (i % 4)), E['topple'] + .30 + .055 * i + .015 * rng.random(), -3 - .5 * i, .1 - .05 * i, .2)
fx(L.rustle({'dur': .5}), E['topple'] + .5, -13, -.2); fx(can_ := L.clink({}) if hasattr(L, 'clink') else plate(80), E['land'] + .35, -14, -.3, .4); fx(L.breath({}), E['land'] + .75, -13, .2, .3)
fx(guitar(53, 2.6), E['mopen'], -9, -.3, .5); fx(guitar(60, 2.6), E['mopen'] + .12, -11, -.3, .5)
t = E['go'] - .2; i = 0
while t < E['wash'] - .1: b = AR[(i // 6) % 4]; fx(guitar(b[i % 6] + 12, 1.6), t, -13 + 4 * (t - E['go']) / 3, -.3 + .1 * (t - E['go']), .35); t += .33 - .02 * i / 3; i += 1
for a in E['fsteps']: fx(L.footsteps({'n': 1}), a, -9, -.1, .15)
# ---- the washing up is the beat
w, c = E['wash'], E['clean']; fx(norm(band(noise(4.2), 700, 7000)) * np.minimum(1, T(4.2) / .15) * np.clip((4.2 - T(4.2)) / .5, 0, 1), w - .1, -19, .1); m0 = w + .15; k = 0; t = m0
while t < E['jump'][2] - .1:
    k % 2 == 0 and fx(plate((88, 91, 86, 93)[(k // 2) % 4]), t, -11 if t < c else -14, .2, .3); k % 4 == 1 and fx(L.squeak({}), t + .05, -23, -.1); k % 4 == 2 and fx(plate(79), t, -10, -.2, .3); t += Q / 1; k += 1
m1 = m0 + Q * int(round((c - m0) / Q)); room(m0, m1, -13, 0, tune=.0, kit=.35); n = room(m1, E['jump'][2] + .3, -1, 0, tune=1.4, kit=1.4, full=1)
fx(L.crash({}), m1, -13, .2, .4); fx(kick(), m1, -2); sweep(m1 + .2, -16); [fx(L.rustle({'dur': .25}), m1 + .35 + .36 * i, -18, .3 * (-1) ** i) for i in range(5)]
# ---- the first honest answer
e0 = m1 + Q * int(round((E['jump'][2] + .3 - m1) / Q)); n = room(e0, E['last'] - .1, -9, 0, tune=.0, kit=.4); fx(rain(D - e0), e0, -26, -.2); fx(buzz(1), E['mom2'] - .05, -16); fx(pop(), E['mom2'] + .05, -9, -.2)
for i, k in enumerate(E['k3']): fx(key(), k, -13); fx(piano(UP[i], 1.6), k + .01, -11, 0, .5)
for i, k in enumerate(E['k4']): fx(key(), k, -13); fx(piano(UP[max(0, len(E['k3']) - 1 - i)], .4), k + .01, -13, 0, .4)
a5 = E['ans5']; fx(pop(), a5, -6, .2)
for i, m in enumerate((41, 53, 60, 64, 67, 72)): M.mu(piano(m, 4), a5 + .03 * i, -11, (i - 2.5) * .12, .7)
for m in (60, 64, 69): M.mu(strings(m, D - a5, .5, 1.4), a5, -13, (m % 3 - 1) * .4, .6)
for i, m in enumerate((72, 76, 79, 81, 79, 84)): x = a5 + .55 + .42 * i; x < D - .7 and (M.mu(guitar(m - 12, 2.2), x, -9, -.3, .5), M.mu(marimba(m, 1.0), x, -10, .3, .5))
M.mu(piano(36, 3), E['last'] + .35, -8, 0, .6); M.mu(bellp(88, 2.2), E['last'] + .38, -14, .1, .8)
M.master(H + '/out/sound_raw.wav', end=.8)
