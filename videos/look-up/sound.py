"""Soundtrack of Look Up Before It's Gone (second story): python3 sound.py -> out/sound_raw.wav. All made by code.
The phone: a sweet little loop that never ends and goes nowhere. She: one tune in D, and one bright bell. We hear three notes of her tune at the candles, four on the sled, each time cut off when he looks up too late; then a gap.
When he opens her drawing we hear all of it. The bell is lower every time she is taller."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(7)
def tom(p=62): t = T(.8); return norm(np.sin(2 * np.pi * np.cumsum(p + 60 * np.exp(-t / .03)) / SR) * np.exp(-t / .24) + .22 * band(noise(.8), 200, 2500) * np.exp(-t / .02))
def brass(m, d):                                                              # her tune, played broad and warm
    t = T(d); x = sum(np.sin(2 * np.pi * hz(m) * (1 + c) * k * t + k) / k ** (1.15 + .5 * np.exp(-3 * 1)) for k in range(1, 8) for c in (-.003, .003)); return norm(band(x, 80, 2600)) * np.minimum(1, t / .07) * np.clip((d - t) / .16, 0, 1)
def toyb(m, d=.42): t = T(d); f = hz(m); return norm(np.sin(2 * np.pi * f * t) * np.exp(-t / .10) + .35 * np.sin(4 * np.pi * f * t) * np.exp(-t / .05) + .12 * np.sin(2 * np.pi * 5.1 * f * t) * np.exp(-t / .02))
# ---- the phone
LP = (86, 90, 93, 90, 88, 90, 85, 90); LQ = .20
def loop(a, b, db=-15, n0=0, pan=.18, up=None):
    t = a; n = n0
    while t < b - .02:
        v = db + (up(t) if up else 0); fx(toyb(LP[n % 8], min(.42, b - t + .02)), t, v - (2.5 if n % 2 else 0), pan, .10)
        if n % 8 in (0, 5): fx(toyb(LP[n % 8] - 12, min(.4, b - t + .02)), t, v - 5, pan, .1)
        t += LQ; n += 1
# ---- the great tune: 16 long notes; each is said by many
TU = [62, 69, 74, 76, 78, 76, 74, 81, 79, 78, 74, 71, 73, 76, 81, 86]; CH = [(38, (62, 66, 69)), (43, (62, 67, 71)), (47, (62, 66, 71)), (45, (61, 64, 69))]
def tune(m, t, d, db, big=0):
    mu(brass(m, d), t, db, -.1, .5); mu(strings(m, d + .1, .06, .2), t, db - 3, .3, .5); mu(piano(m, d + .8), t, db - 4, 0, .5)
    if big: mu(choir(m, d + .1, .08, .2), t, db - 3, -.35, .6); mu(brass(m - 12, d), t, db - 5, .2, .4); mu(bellp(m + 12, d + .6), t, db - 10, .3, .6)
def groove(a, b, q, db, lvl, n0=0):                                           # lvl 0..3: how much of a beat has grown out of his steps
    t = a; n = n0
    while t < b - .03:
        c, tri = CH[(n // 8) % 4]; k = n % 8
        if k in (0, 4) or (lvl >= 2.5 and k == 3): mu(kick(), t, db + 1); M.duck(t)
        if k == 0 or k == 3 and lvl >= 1 or k == 6 and lvl >= 1.5: mu(bass(c, q * (2.6 if k else 3)), t, db - 3); mu(bass(c + 12, q * 2.2), t, db - 9)
        if lvl >= 1 and k == 4: mu(snare(), t, db - 5, .05, .3)
        if lvl >= .5 and n % 2: mu(hat(), t, db - 11 + lvl, .3)
        if lvl >= 2 and n % 2 == 0: mu(hat(), t, db - 14 + lvl, -.3)
        if lvl >= 1: m = tri[(0, 2, 1, 2, 0, 1, 2, 1)[k]]; mu(marimba(m, .5), t, db - 8 + lvl, .3 * (-1) ** n, .3); lvl >= 2 and mu(pizz(m + 12, .35), t, db - 9 + lvl, -.3 * (-1) ** n, .3)
        t += q; n += 1
    return n
bell = lambda m, t, db, r=.55: (mu(bellp(m, 1.8), t, db, -.25, r), mu(marimba(m, .7), t, db - 6, -.25, r), mu(pizz(m - 12, .6), t, db - 6, -.2, r))
breathy = lambda d: norm(band(noise(d), 300, 3800)) * np.sin(np.pi * np.clip(T(d) / d, 0, 1)) ** .8
# ---- 1, her birthday. The beat falls in when she pulls
loop(0, 23.82, up=lambda t: 0 if t < 15 else min(4.0, (t - 15) * .4)); fx(L.wind({'dur': 9}), 0, -23, .2, .3)
for m in (50, 57, 62): mu(strings(m, 2.2, .2, .8), 0, -14, (m % 3 - 1) * .3, .5)
groove(0, E['pull1'] - .25, .20, -6, .6); tune(62, .1, .6, -6); tune(69, .75, .75, -5); bell(86, .3, -7)
p = E['pull1']; mu(kick(), p, 2); mu(tom(70), p, -2, 0, .3); fx(L.impact({'dur': .9}), p, -8, 0, .3); bell(86, p, -3); fx(L.rustle({'dur': .3}), p - .03, -12, -.2); [(bell(86, x, -7), fx(L.rustle({'dur': .22}), x, -16, -.2)) for x in (2.45, 3.3, 4.1)]
groove(p, 4.95, .20, -4, 1.6); fx(marimba(50, .5), E['finger1'] + .2, -3, 0, .2); fx(marimba(57, .5), E['finger1'] + .2, -5, 0, .2); tune(62, 3.05, .6, -4); tune(69, 3.7, .6, -3); tune(74, 4.35, .7, -2, 1)
bl = E['blow']; M.cut(bl - .02, E['go1'] + .02); fx(breathy(.25), bl - .32, -14, -.3, .2); fx(breathy(.42), bl, -3, -.3, .2); [fx(L.tick({}), bl + .06 + .035 * i, -13 + i * .5, -.4, .4) for i in range(6)]
fx(marimba(62, .8), 6.05, -8, .1, .5); fx(L.breath({}), 6.1, -14, .1, .3); fx(L.paper({}), 6.0, -10, -.3, .2); fx(L.paper({}), E['tuck'], -8, -.1, .2)
for i, m in enumerate((74, 78)): fx(bellp(m, 1.6), E['tuck'] + .05 + .3 * i, -11, -.2, .8)
# ---- 2, over the hill and down again
g = E['go1'] + .03; mu(kick(), g, 0); groove(g, 11.45, .20, -5, 1.7); bell(83, 11.5, -5); bell(83, 11.8, -6); mu(L.riser({'dur': .9}), E['slide'] - .75, -10, 0, .2)
s = E['slide'] + .12; mu(kick(), s, 2); fx(L.impact({'dur': .8}), s, -6, 0, .3); mu(tom(66), s, -2, 0, .3); fx(L.whoosh({'dur': 1.5, 'lo': 250, 'hi': 3800}), s - .1, -5, -.4, .3); fx(breathy(1.35) * (.6 + .4 * np.sin(2 * np.pi * 21 * T(1.35))), s, -11, -.3, .1); groove(s, 13.86, .17, -3, 2.3)
fx(marimba(50, .5), E['finger2'] + .25, -3, .1, .2); fx(marimba(57, .5), E['finger2'] + .25, -5, .1, .2); fx(L.snow_steps({'n': 2}), E['land'], -5, -.2)
for i, m in enumerate((62, 69, 74, 76)): tune(m, s + .36 * i, .36 if i < 3 else .6, -3 + .5 * i, i > 0)
M.cut(13.88, E['go2'] + .02); fx(marimba(59, .8), 14.2, -8, .1, .5); fx(L.breath({}), 14.25, -15, .1, .3)
# ---- 3, grown up. No pull, no note
g = E['go2'] + .03; mu(kick(), g, -1); groove(g, 17.3, .20, -5, 2.0); groove(17.35, 18.9, .20, -13, .6)
fx(L.wind({'dur': 3.2}), 14.9, -13, .2, .3); fx(breathy(1.3) * .5, 16.4, -16, -.4, .1)
for m in (62, 66, 69): mu(strings(m, 3.2, .9, 1.2), 17.0, -13, (m % 3 - 1) * .4, .7)
fx(L.breath({}), 18.15, -13, -.3, .3); mu(piano(69, 3), 18.3, -10, -.3, .8); mu(piano(66, 3), 18.95, -11, -.3, .8); mu(piano(62, 3), 19.5, -12, -.3, .8)
# ---- 4, to nobody: faster, fuller, emptier
t = E['go3'] + .02; n = 0; mu(kick(), t, 1); mu(tom(60), t, -4, 0, .3)
while t < E['dies'] - .04:
    u = (t - E['go3']) / (E['dies'] - E['go3']); q = .20 - .075 * u ** 1.3; groove(t, t + q * .9, q, -.5 + 3.5 * u, 2.6, n); n += 1; t += q
fx(marimba(50, .4), E['finger3'] + .3, -5, 0, .2); mu(L.riser({'dur': 2.0}), E['dies'] - 2.0, -11, 0, .2); [fx(band(noise(.06), 2000, 9000) * .6, x, -9, .2) for x in (23.55, 23.82, 24.1)]
loop(23.82, 24.1, -10, 1); loop(24.16, E['dies'], -9, 3); M.cut(23.82, 23.97, .15); M.cut(E['dies'], E['glass'] - .05)
fx(L.thud({'pitch': 80}), E['dies'], 0, 0, .0); fx(L.slam({'dur': .3}), E['dies'], -9, 0, 0); t_ = T(.28); fx(np.sin(2 * np.pi * np.cumsum(900 * np.exp(-t_ / .09)) / SR) * np.exp(-t_ / .08), E['dies'], -8, .1, 0)
# ---- 5, only himself; then the empty road
for a in (25.7, 26.75, 27.8, 28.85, 29.9): fx(L.thud({'pitch': 78, 'dur': .3}), a, -7, 0, .2); fx(L.thud({'pitch': 72, 'dur': .25}), a + .23, -11, 0, .2)
fx(L.breath({}), 27.0, -11, 0, .3); fx(L.wind({'dur': 5.5}), 27.8, -14, -.3, .3); mu(piano(57, 3.4), E['open'], -8, 0, .8); mu(piano(62, 3.4), E['open'] + .04, -9, 0, .8); fx(L.gasp({}), E['open'] + .12, -14, 0, .3)
fx(L.thud({'pitch': 92}), E['drop'] + .42, -8, .3, .2); fx(L.snow_steps({'n': 1}), E['drop'] + .42, -8, .3); mu(piano(66, 3), E['alone'], -10, 0, .8); mu(piano(61, 3), E['alone'] + .6, -11, 0, .8)
fx(L.paper({}), E['find'], -7, 0, .3); fx(bellp(74, 2.2), E['find'] + .1, -8, -.2, .9)
# ---- 6, her drawing: all of the tune
o = E['unfold']; fx(L.paper({}), o, -3, 0, .3); fx(L.paper({}), o + .25, -5, .1, .3); mu(L.riser({'dur': .9}), o - .5, -13, 0, .4); w = o + .42
for m in (38, 50, 57, 62, 66, 69, 74): mu(piano(m, 3.4), w, -7, (m % 5 - 2) * .2, .6); mu(strings(m, 2.4, .10, .8), w, -11, (m % 3 - 1) * .3, .6)
fx(L.boom({}), w, -5, 0, .4); mu(kick(), w, 0); bell(86, w, -3, .8)
for i, m in enumerate(TU[:8]): tune(m, w + (0, .30, .60, .82, 1.04, 1.26, 1.42, 1.58)[i], (.30, .30, .22, .22, .22, .16, .16, .42)[i], -3, 1)
mu(L.riser({'dur': .8}), E['run'] - .8, -10, 0, .2)
# ---- 7, he runs: each place gives the tune one more voice
r, z = E['run'], E['there']; mu(kick(), r, 2); fx(L.impact({'dur': .8}), r, -6, 0, .3); Q = .1475; groove(r, E['hill'], Q, -5, 1.7); groove(E['hill'], E['bench'], Q, -4.5, 2.2, 4); groove(E['bench'], z - .1, Q, -4, 2.8, 4)
for k, m in (('hill', 83), ('bench', 86)): fx(L.whoosh({'dur': .4}), E[k] - .2, -11, 0, .3); mu(tom(66), E[k], -3, 0, .3); mu(kick(), E[k], 2); bell(m, E[k], -4)
for i in range(17):
    t = r + .295 * i
    if t < z - .15: tune(TU[i % 16], t, .29, -5 + .12 * i, i > 4)
for a in np.arange(r + .4, z, .6): fx(L.breath({}), a, -20, 0, .1)
b = E['busstop']; d_ = 4.4; t_ = T(d_); hum = norm(band(np.sin(2 * np.pi * np.cumsum(74 - 22 * np.clip(t_ / 3.2, 0, 1)) / SR * 1.0) + .5 * noise(d_), 60, 900)) * np.clip(t_ / 2.2, 0, 1) * np.clip((d_ - t_) / .9, 0, 1); fx(hum, b - 3.4, -12, -.6, .2); fx(breathy(.7), b + .02, -9, -.6, .3); fx(L.squeak({}), b - .25, -21, -.6, .3); fx(breathy(.35), b + .75, -14, -.6, .3)
# ---- 8, the same loop, now hers
M.cut(z + .1, z + .6); fx(L.breath({}), z + .12, -11, .2, .2); fx(L.breath({}), z + .55, -13, .2, .2); loop(z - .5, 43.86, -12, 0, -.2)
g = E['tug']; bell(86, g, -2); fx(L.rustle({'dur': .3}), g, -12, -.1); bell(86, g + .42, -4); fx(tom(60), E['finger4'] + .25, -5, 0, .3); fx(marimba(50, .6), E['finger4'] + .25, -2, 0, .2); fx(marimba(57, .6), E['finger4'] + .25, -4, 0, .2)
for dt, m in ((.55, 69), (1.0, 66), (1.4, 62)): mu(piano(m, 3), E['finger4'] + dt, -9, .1, .8)
mu(strings(62, 2.2, 1.2, .6), 42.2, -13, 0, .6); mu(strings(69, 2.2, 1.2, .6), 42.2, -14, .3, .6); fx(L.paper({}), E['show'], -8, -.1, .2); bell(74, E['show'] + .1, -8); bell(78, E['show'] + .4, -9)
fx(L.gasp({}), 43.55, -13, .2, .3); fx(L.thud({'pitch': 92}), 44.23, -6, 0, .2); fx(L.snow_steps({'n': 1}), 44.23, -7, 0)
# ---- 9, together
v = E['both']; bell(86, v, -1, .8); mu(piano(74, 3), v + .02, -5, .1, .7); mu(piano(62, 3), v + .02, -6, -.1, .7); fx(L.chime({}), v, -14, 0, .8)
for m in (50, 57, 62, 66): mu(strings(m, 2.4, .8, .5), 44.4, -11, (m % 3 - 1) * .3, .6)
for i, m in enumerate((62, 69, 74)): tune(m, v + .45 + .42 * i, .42, -9)
mu(L.riser({'dur': 1.0}), E['hug'] - .95, -15, 0, .4); w = E['hug'] + .1; fx(L.rustle({'dur': .4}), w - .05, -13)
for m in (38, 50, 57, 62, 66, 69, 74, 78): mu(piano(m, 3.6), w, -7, (m % 5 - 2) * .2, .7); mu(strings(m, 2.4, .08, .8), w, -13, (m % 3 - 1) * .3, .6)
mu(kick(), w, -1); fx(L.boom({}), w, -9, 0, .4); groove(w, D - 1.0, .205, -9, 1.5)
for i, m in enumerate((62, 69, 74, 76, 78, 76, 74, 81)): tune(m, w + .41 * i, .40 if i < 7 else 1.0, -6, 1); mu(bellp(m + 12, 1.2), w + .41 * i + .2, -14, -.3, .7)
for m in (50, 57, 62, 66, 69): mu(strings(m, 1.7, .3, .9), D - 1.55, -11, (m % 3 - 1) * .3, .6); mu(piano(m, 2.4), D - 1.1, -12, 0, .6)
fx(L.birds({'dur': 3.2}), D - 3.5, -27, .4, .4)
for a in E['his']: fx(L.snow_steps({'n': 1}), a, -11 if 33 < a < 38.9 else -14, .05, .06)
for a in E['hers']: fx(L.snow_steps({'n': 1}), a, -19, -.35, .06)
M.master(H + '/out/sound_raw.wav', quiet=[[E['q1'], E['q2']]], end=.5)
