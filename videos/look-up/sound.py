"""Soundtrack of Look Up Before It's Gone: python3 sound.py -> out/sound_raw.wav. All made by code.
The phone: a sweet little loop that never ends and goes nowhere. The sky: one great tune in D. We hear two, three, four, five notes of it, each time cut off when he looks up too late.
When he looks up at last we hear all of it. The girl is one bright bell: a high one when she is small, lower every time, and then a gap."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(7)
def tom(p=62): t = T(.8); return norm(np.sin(2 * np.pi * np.cumsum(p + 60 * np.exp(-t / .03)) / SR) * np.exp(-t / .24) + .22 * band(noise(.8), 200, 2500) * np.exp(-t / .02))
def brass(m, d):                                                              # the voice of the sky: broad and warm
    t = T(d); x = sum(np.sin(2 * np.pi * hz(m) * (1 + c) * k * t + k) / k ** (1.15 + .5 * np.exp(-3 * 1)) for k in range(1, 8) for c in (-.003, .003)); return norm(band(x, 80, 2600)) * np.minimum(1, t / .07) * np.clip((d - t) / .16, 0, 1)
def call(d, a, b, c):                                                         # the whale: one long note that rises and sinks
    t = T(d); u = t / d; f = np.interp(u, [0, .35, .7, 1], [a, b, b * .97, c]) * (1 + .012 * np.sin(2 * np.pi * 4.6 * t)); p = 2 * np.pi * np.cumsum(f) / SR
    return norm(sum(np.sin(k * p) * w for k, w in ((1, 1), (2, .5), (3, .32), (4, .12)))) * np.sin(np.pi * u) ** .7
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
def sky(m, t, d, db, big=0):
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
# ---- 1, the whale over the road: two notes, and the loop on top
loop(0, 25.05, up=lambda t: 0 if t < 14 else min(4.0, (t - 14) * .35)); fx(L.wind({'dur': 9}), 0, -22, .2, .3); mu(call(3.0, 196, 330, 247), .05, -5, .1, .8); mu(call(2.4, 247, 392, 294), 4.45, -7, .3, .8)
for m in (50, 57, 62): mu(strings(m, 3.5, .3, .8), 0, -14, (m % 3 - 1) * .3, .5)
groove(0, E['pull1'] - .3, .20, -7, .5); sky(62, .3, 1.15, -8); sky(69, 1.55, 1.6, -7); [fx(L.chuckle({}) if 0 else L.gasp({}), x, -21, -.4, .3) for x in (.45, 1.65)]; mu(L.riser({'dur': .8}), E['pull1'] - .8, -14, 0, .2)
# ---- 2, she pulls: the beat falls in. The tune wants to begin: three notes. Then he looks up, and all of it is cut
p = E['pull1']; mu(kick(), p, 2); mu(tom(70), p, -2, 0, .3); fx(L.impact({'dur': .9}), p, -8, 0, .3); bell(86, p, -3); fx(L.rustle({'dur': .3}), p - .03, -12, -.2); [(bell(86, x, -7), fx(L.rustle({'dur': .22}), x, -16, -.2)) for x in (4.45, 5.29, 6.13)]
groove(p, 7.0, .21, -4, 1.5); fx(marimba(50, .5), E['finger1'] + .25, -3, 0, .2); fx(marimba(57, .5), E['finger1'] + .25, -5, 0, .2)
sky(62, 5.0, .72, -4); sky(69, 5.75, .62, -3); sky(74, 6.4, .8, -2, 1)
M.cut(7.02, E['go1'] + .02); fx(L.whoosh({'dur': .5, 'lo': 200, 'hi': 1800}), 6.8, -13, .5, .4); fx(L.breath({}), 7.6, -14, -.3, .3); fx(marimba(62, .8), 7.35, -9, -.3, .5)
# ---- 3, the bridge: she is taller, her bell is lower. Four notes
g = E['go1'] + .03; mu(kick(), g, 0); n = groove(g, 10.35, .20, -5, 1.6); mu(L.riser({'dur': .7}), E['pull2'] - .7, -15, 0, .2); p = E['pull2']; mu(kick(), p, 2); mu(tom(66), p, -2, 0, .3); fx(L.impact({'dur': .9}), p, -9, 0, .3); bell(83, p, -3); [bell(83, x, -7) for x in (11.6, 12.4)]; groove(p, 12.95, .20, -4, 2.0); fx(marimba(50, .5), E['finger2'] + .22, -3, 0, .2); fx(marimba(57, .5), E['finger2'] + .22, -5, 0, .2)
for i, s in enumerate(E['stars']): fx(L.tinkle({}) if i % 3 == 0 else bellp(98 - 2 * (i % 5), .7), s + .1, -19 if s < 14 else -22, .7 * np.sin(i * 2.1), .7); s < 14 and fx(L.whoosh({'dur': .55, 'lo': 900, 'hi': 5200}), s, -22, .6 * np.sin(i * 1.3), .4)
for i, m in enumerate((62, 69, 74, 76)): sky(m, 11.05 + .47 * i, .44 if i < 3 else .55, -4 + .6 * i, i > 1)
M.cut(E['gone2'] - .15, E['go2'] + .02); fx(marimba(59, .8), 13.45, -9, -.3, .5); fx(L.breath({}), 13.6, -15, -.3, .3)
# ---- 4, the lights: five notes, very soft, and no pull at all
g = E['go2'] + .03; mu(kick(), g, -1); groove(g, 16.35, .20, -5, 2.0); groove(16.4, 19.3, .20, -12, .6)
for m in (74, 78, 81, 86): mu(choir(m, 5.0, 1.4, 1.6), 15.1, -13, (m % 3 - 1) * .5, .8)
for i, m in enumerate((62, 69, 74, 76, 78)): sky(m, 16.75 + .52 * i, .5, -9)
fx(L.breath({}), 17.05, -14, -.3, .3); fx(L.knock({}) if 0 else marimba(79, .3), E['hang'], -8, -.1, .4); fx(L.tick({}), E['hang'] + .02, -9, -.1, .4); fx(L.rustle({'dur': .4}), 18.0, -18, -.1); mu(piano(66, 3), 19.35, -11, -.3, .8); mu(piano(62, 3), 19.95, -12, -.3, .8)
# ---- 5, faster, fuller, emptier
t = E['go3'] + .02; n = 0; mu(kick(), t, 1); mu(tom(60), t, -4, 0, .3)
while t < E['dies'] - .04:
    u = (t - E['go3']) / (E['dies'] - E['go3']); q = .20 - .075 * u ** 1.3; groove(t, t + q * .9, q, -.5 + 3.5 * u, 2.6, n); n += 1; t += q
for i in range(4): bellx = E['finger3'] + .3 + .6 * i; fx(marimba(50, .4), bellx, -6 - i, 0, .2) if i == 0 else None
mu(L.riser({'dur': 2.2}), E['dies'] - 2.2, -11, 0, .2); [fx(L.beep({}) if 0 else band(noise(.06), 2000, 9000) * .6, x, -9, .2) for x in (24.75, 25.02, 25.3)]
loop(25.05, 25.3, -10, 1); loop(25.36, E['dies'], -9, 3); M.cut(25.02, 25.17, .15); M.cut(E['dies'], E['glass'] - .1)
fx(L.thud({'pitch': 80}), E['dies'], 0, 0, .0); fx(L.slam({'dur': .3}), E['dies'], -9, 0, 0); t_ = T(.28); fx(np.sin(2 * np.pi * np.cumsum(900 * np.exp(-t_ / .09)) / SR) * np.exp(-t_ / .08), E['dies'], -8, .1, 0)
# ---- 6, the glass
for a in (27.0, 28.05, 28.95): fx(L.thud({'pitch': 78, 'dur': .3}), a, -8, 0, .2); fx(L.thud({'pitch': 72, 'dur': .25}), a + .23, -12, 0, .2)
s = E['star']; fx(L.whoosh({'dur': .9, 'lo': 1200, 'hi': 6000}), s, -19, .3, .6); fx(bellp(98, 2.4), s + .12, -8, .3, .9); fx(bellp(93, 2.0), s + .7, -13, .4, .9); fx(L.gasp({}), 28.15, -13, 0, .3); o = E['open']
fx(L.breath({}), 29.35, -9, 0, .3); mu(L.riser({'dur': 1.5}), o - 1.5, -9, 0, .3); mu(strings(57, 1.4, 1.2, .05), o - 1.4, -13, 0, .4); mu(strings(69, 1.4, 1.2, .05), o - 1.4, -13, 0, .4)
# ---- 7, all of it
fx(L.impact({'dur': 1.8}), o, 1, 0, .5); fx(L.boom({}), o, 0, 0, .4); fx(L.crash({}), o, -8, .1, .5); mu(kick(), o, 2); mu(call(2.6, 220, 440, 294), o + .15, -8, -.4, .8)
for m in (38, 50, 57, 62, 66, 69, 74): mu(piano(m, 3.2), o, -8, (m % 5 - 2) * .2, .6); mu(strings(m, 2.6, .05, .8), o, -11, (m % 3 - 1) * .3, .6)
for i, m in enumerate(TU[:8]): sky(m, o + (0, .36, .72, .98, 1.24, 1.5, 1.68, 1.86)[i], (.36, .36, .28, .28, .28, .2, .2, .55)[i], -2, 1); 
groove(o, E['turn'] + .3, .13, -4, 1.9); fx(L.thud({'pitch': 92}), E['drop'] + .42, -9, .3, .2); fx(L.snow_steps({'n': 1}), E['drop'] + .42, -9, .3)
M.cut(E['turn'] + .38, E['alone'] - .12); fx(L.wind({'dur': 3.0}), 32.3, -15, -.4, .3); mu(bellp(86, 2.6), E['alone'], -5, -.3, .9); mu(bellp(83, 2.4), E['alone'] + .62, -9, -.3, .9); mu(piano(59, 3), 33.0, -13, 0, .8); fx(marimba(79, .3), 33.75, -11, 0, .5); mu(L.riser({'dur': .8}), E['run'] - .75, -12, 0, .2)
for a in (33.05, 33.8): fx(L.thud({'pitch': 78, 'dur': .3}), a, -10, 0, .2); fx(L.thud({'pitch': 72, 'dur': .25}), a + .2, -13, 0, .2)
# ---- 8, back through every place: each gives the tune one more voice
r, z = E['run'], E['there']; mu(kick(), r, 2); fx(L.impact({'dur': .8}), r, -6, 0, .3); Q = .1475; groove(r, E['bench'], Q, -5, 1.6); groove(E['bench'], E['bridge'], Q, -4.5, 2.1, 4); groove(E['bridge'], z - .1, Q, -4, 2.8, 4)
for k in ('bench', 'bridge', 'tree'): fx(L.whoosh({'dur': .4}), E[k] - .2, -11, 0, .3); mu(tom(66), E[k], -3, 0, .3); mu(kick(), E[k], 2); bell({'bench': 81, 'bridge': 83, 'tree': 86}[k], E[k], -4)
for i in range(18):
    t = r + .295 * i
    if t < z - .15: sky(TU[(i * 1) % 16], t, .29, -5 + .12 * i, i > 4)
for a in np.arange(r + .4, z, .6): fx(L.breath({}), a, -20, 0, .1)
# ---- 9, the same loop, now hers
M.cut(z + .1, z + .9); fx(L.breath({}), z + .15, -11, .2, .2); fx(L.breath({}), z + .65, -13, .2, .2); loop(z - .5, 44.72, -13, 0, -.2, lambda t: min(3, (t - 39.3) * 2 - 2))
g = E['tug']; bell(86, g, -2); fx(L.rustle({'dur': .3}), g, -12, -.1); bell(86, g + .42, -4); fx(tom(60), E['finger4'] + .25, -5, 0, .3); fx(marimba(50, .6), E['finger4'] + .25, -2, 0, .2); fx(marimba(57, .6), E['finger4'] + .25, -4, 0, .2)
for dt, m in ((.55, 69), (1.0, 66), (1.45, 62)): mu(piano(m, 3), E['finger4'] + dt, -9, .1, .8)
fx(marimba(79, .3), E['take'] + .12, -8, .1, .5); mu(strings(62, 2.6, 1.4, .6), 42.9, -14, 0, .6); mu(strings(69, 2.6, 1.4, .6), 42.9, -15, .3, .6); bell(74, E['show'] + .1, -8); bell(78, E['show'] + .45, -9)
fx(L.gasp({}), 44.45, -14, -.2, .3); fx(L.thud({'pitch': 92}), 45.19, -7, -.1, .2); fx(L.snow_steps({'n': 1}), 45.19, -8, -.1)
# ---- 10, together
v = E['give']; bell(86, v, -2, .8); mu(piano(74, 3), v + .02, -6, .1, .7); fx(L.chime({}), v, -15, 0, .8); mu(call(3.2, 196, 330, 262), 45.2, -8, -.5, .9)
for m in (50, 57, 62, 66): mu(strings(m, 2.2, .9, .5), 45.1, -12, (m % 3 - 1) * .3, .6)
mu(L.riser({'dur': 1.1}), E['raise'] - 1.0, -17, 0, .4); w = E['raise']
for m in (38, 50, 57, 62, 66, 69, 74, 78): mu(piano(m, 3.6), w, -8, (m % 5 - 2) * .2, .7); mu(strings(m, 2.4, .08, .8), w, -14, (m % 3 - 1) * .3, .6)
mu(kick(), w, -2); fx(L.boom({}), w, -10, 0, .4); n = groove(w, D - 1.0, .205, -9, 1.5)
for i, m in enumerate((62, 69, 74, 76, 78, 76, 74, 81)): sky(m, w + .41 * i, .40 if i < 7 else 1.1, -6, 1); mu(bellp(m + 12, 1.2), w + .41 * i + .2, -14, -.3, .7)
for m in (50, 57, 62, 66, 69): mu(strings(m, 1.7, .3, .9), D - 1.55, -11, (m % 3 - 1) * .3, .6); mu(piano(m, 2.4), D - 1.2, -12, 0, .6)
mu(call(2.6, 247, 392, 294), 48.0, -11, .2, .9); fx(L.birds({'dur': 3.2}), D - 3.5, -27, .4, .4)
for a in E['his']: fx(L.snow_steps({'n': 1}), a, -11 if 34 < a < 39.6 else -14, .05, .06)
for a in E['hers']: fx(L.snow_steps({'n': 1}), a, -19, -.35, .06)
M.master(H + '/out/sound_raw.wav', quiet=[[E['q1'], E['q2']]], end=.5)
