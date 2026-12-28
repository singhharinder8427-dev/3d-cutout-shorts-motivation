"""Soundtrack of Every Door Said No: python3 sound.py -> out/sound_raw.wav. All made by code.
The tune knocks: three quick notes, then an answer. N-O is two notes falling (77 74), O-N is the same two rising (74 77)."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(8)
Q = .27
MIN = [(50, (69, 74, 77)), (46, (70, 74, 77)), (41, (69, 72, 77)), (48, (67, 72, 76))]; MAJ = [(41, (69, 72, 77)), (48, (67, 72, 76)), (46, (70, 74, 77)), (48, (70, 72, 76))]
MEL = [74, 74, 74, None, 77, None, 76, 74, 70, 70, 70, None, 74, None, 72, 70, 72, 72, 72, None, 77, None, 76, 72, 67, None, 72, None, 76, None, 74, None]; MEL2 = [77, 77, 77, None, 81, None, 79, 77, 76, 76, 76, None, 79, None, 77, 76, 74, 74, 74, None, 77, None, 81, 82, 84, None, 82, None, 79, None, 84, None]
def groove(a, b, full=1., mel=1., drums=1., ch=MIN, tune=MEL, n0=0):
    n = n0; t = a
    while t < b - .05:
        c, tri = ch[(n // 8) % 4]; h = n % 8
        if drums:
            if h in (0, 3, 5): mu(kick(), t, -9 + 2 * (drums - 1)); M.duck(t)
            if h in (2, 6): mu(snare(), t, -8, 0, .25)
            mu(hat(), t, -20, .3); mu(hat(.04), t + Q / 2, -23, -.3)
        if h in (0, 3, 5): mu(bass(c - 12, Q * 1.9), t, -15 + 3 * (full - 1)); mu(bass(c, Q * 1.0), t, -16 + 3 * (full - 1))
        if h == 0:
            for m in tri: mu(strings(m - 12, min(Q * 8.3, b - t + .3), .08, .2), t, -13 + 5 * (full - 1), (m % 5 - 2) * .25, .3)
        if h % 2 == 1: mu(pizz(tri[(n // 2) % 3], .4), t, -14, .35, .3)
        m = tune[n % 32]
        if mel and m: mu(lead(m, .34), t, -6 + 5 * (mel - 1), .1, .45); mu(marimba(m, .6), t, -13, -.3, .4)
        n += 1; t += Q
    return n
def NO(t, db=-8): mu(piano(77, 1.6), t, db, -.1, .5); mu(piano(65, 1.6), t, db - 3, -.1, .5); mu(piano(74, 2.2), t + .24, db, .1, .6); mu(piano(62, 2.2), t + .24, db - 3, .1, .6)
def ON(t, db=-8, k=0, g=.26): mu(piano(74 + k, 2), t, db, -.1, .6); mu(bellp(86 + k, 2), t, db - 10, -.2, .6); mu(piano(77 + k, 3), t + g, db, .1, .7); mu(bellp(89 + k, 2.4), t + g, db - 8, .2, .7)
def slam(t, big=0., pan=0.): fx(L.slam({'dur': 1.0}), t, -4 + big, pan, .3); fx(L.thud({'pitch': 72}), t, -4 + big, pan, .2); fx(L.boom({}), t, -11 + big, pan); fx(L.clank({}), t + .02, -17 + big, pan, .2); fx(L.whoosh({'dur': .22, 'lo': 200, 'hi': 3500}), t - .2, -13 + big, pan)
def knob(t, db=-14): fx(L.clang({'dur': .35, 'pitch': 1250}), t, db, .1, .3); fx(L.tick({}), t, db + 2, .1)
# 0: he is sure of himself. A light knock of a beat
t = 0.; n = 0
while t < E['slam1'] - .1: mu(kick(), t, -12); mu(pizz([62, 62, 62, 65][n % 4], .4), t, -11, .2, .3); mu(pizz([62, 62, 62, 69][n % 4], .4), t + Q, -15, -.2, .3); mu(hat(), t + Q, -22); t += 2 * Q; n += 1
fx(L.creak({'dur': .7}), .3, -23, .4); s1 = E['shut1']
fx(L.squeak({}), E['grab'], -20, .2); slam(s1, 2); fx(L.crash({}), s1, -13, .1, .2); fx(L.grunt({}) if hasattr(L, 'grunt') else L.gasp({}), s1 + .08, -13)
fx(L.twang({}), s1 + .1, -15, -.3, .2); fx(L.whoosh({'dur': .5}), s1 + .25, -17, -.3); fx(L.wobble({}) if hasattr(L, 'wobble') else L.clank({}), E['sign'], -16, 0, .2); fx(L.thud({'pitch': 180, 'dur': .2}), E['sign'], -10); NO(s1 + .02, -9)
n = groove(s1, E['run1'], .7, 0, .75); fx(L.breath({}), E['look'] + .1, -14); knob(E['look'] + .15, -19)
for i in range(3): fx(L.squeeze({'dur': .16}), E['tug'] + .04 + .13 * i, -15); fx(L.wood_scrape({'dur': .14}), E['tug'] + .04 + .13 * i, -20)
n = groove(E['run1'], E['push'], 1., 1, 1)
# door 2: a jaw. Drums and a string that climbs, falls back, gives up
p0, p1 = E['push'], E['kick']; t = p0; i = 0
while t < p1 - .12: mu(kick(), t, -10); mu(bass(50 - (i // 6), .4), t, -14); mu(snare(), t + Q, -17); t += 2 * Q; i += 1
for i, m in enumerate((57, 58, 60, 62, 63, 65, 64, 62, 60, 58, 57)): mu(strings(m, .34, .05, .12), p0 + i * (p1 - p0) / 11, -13 + .5 * i, 0, .3); mu(strings(m + 7, .34, .05, .12), p0 + i * (p1 - p0) / 11, -17 + .5 * i, .3, .3)
for i in range(4): fx(L.creak({'dur': .6}), p0 + .1 + .58 * i, -10 + (i == 3), .2, .15); fx(L.wood_scrape({'dur': .4}), p0 + .3 + .58 * i, -17, .1)
for i in range(3): fx(L.squeeze({}), p0 + .4 + .7 * i, -15, -.1)
slam(p1 + .04, 1, .1); fx(L.whoosh({'dur': .4}), p1, -11); fx(L.thud({'pitch': 80}), E['fall2'] - .12, -7); fx(L.wood_scrape({'dur': .35}), E['fall2'] - .08, -14); NO(p1 + .05, -10); fx(L.breath({}), E['fall2'] + .15, -13)
# three doors, three slams: the knock itself
n = groove(E['run2'], E['s3'] + .05, 1.05, 1, 1.05)
for i, k in enumerate(('s1', 's2', 's3')): slam(E[k] + .02, .5 * i, -.2 + .2 * i); mu(piano(77 - i, 1.2), E[k] + .02, -9, 0, .5); mu(piano(65 - i, 1.2), E[k] + .02, -11, 0, .5)
fx(L.whoosh({'dur': .3}), E['s3'] - .12, -10); fx(L.thud({'pitch': 75}), E['s3'] + .16, -7); fx(L.wood_scrape({'dur': .5}), E['s3'] + .2, -13); mu(strings(50, 2.2, .3, 1.), E['s3'] + .1, -19, 0, .5); fx(L.thud({'pitch': 95}), E['floor'], -5, 0, .2); fx(L.breath({}), E['floor'] - .4, -12); fx(L.breath({}), E['up'] - .1, -13)
# the waiting room: tired lift music, a little out of tune, and the clock
w0, w1 = E['up'] + .35, E['walk']; wal = [(65, 69, 72), (62, 65, 70), (60, 65, 69), (60, 64, 70)]; i = 0; t = w0
while t < w1 - .1:
    c = wal[(i // 3) % 4]; de = -.14 * (i / 9); sl = .30 + .012 * i
    if i % 3 == 0: mu(marimba(c[0] - 12 + de, 1.2), t, -9, -.2, .5)
    else: mu(marimba(c[i % 3] + de, .9), t, -14, .2, .5); mu(marimba(c[1] + de, .9), t, -16, .2, .5)
    if i % 3 == 0 or i % 6 == 4: mu(bellp([84, 81, 82, 79, 77, 76][(i // 2) % 6] + de, 1.2), t, -19, .3, .7)
    t += sl; i += 1
for t in np.arange(w0, E['open'], .5): fx(L.tick({}), t, -15 if t < w1 else -22, .4, .3)
fx(L.cough({}), w0 + .5, -20, -.5, .4); fx(L.thud({'pitch': 210, 'dur': .12}), E['sitpat'] + .15, -17, .1); fx(L.thud({'pitch': 210, 'dur': .12}), E['sitpat'] + .42, -17, .1); fx(L.creak({'dur': .5}), E['sit'] + .3, -20, .1); mu(bellp(89, 2), E['see'] + .1, -19, .5, .9); mu(bellp(93, 2), E['see'] + .35, -20, .5, .9)
n = groove(w1, E['open'], .8, .8, .85)
# the great door: hope climbs. Then nothing is left of it
g0, g1 = E['open'], E['slam'] + .02; groove(g0, g1, 1.15, 0, 1, MAJ)
for k, ms in enumerate(((53, 60, 65, 69), (55, 60, 67, 72), (58, 65, 70, 74), (60, 67, 72, 76))):
    a = g0 + k * (g1 - g0) / 4
    for m in ms: mu(choir(m, (g1 - g0) / 4 + .25, .12 if k else .5, .2), a, -17 + 1.6 * k, (m % 5 - 2) * .2, .5); mu(strings(m + 12, (g1 - g0) / 4 + .2, .1, .15), a, -20 + 1.8 * k, (m % 3 - 1) * .3, .4)
fx(L.creak({'dur': 1.4}), g0 + .05, -12, .3, .4); fx(L.rumble({'dur': 1.8}), g0, -17, .2); mu(L.riser({'dur': 1.3}), g1 - 1.3, -13, 0, .2)
fx(L.slam({'dur': 2.0}), g1, 6, 0, .6); fx(L.slam({'dur': 1.2}), g1 + .01, 4, 0, .4); fx(L.clank({}), g1 + .02, -3, 0, .4); fx(L.boom({}), g1, 0, 0, .3); fx(L.impact({'dur': 2.0}), g1, 4, 0, .5); fx(L.crash({}), g1 + .03, 3, .3, .3); fx(L.timber({'dur': 1.3}), g1 + .10, 0, .4, .2); fx(L.glass({}), g1 + .2, -9, .5, .3); fx(L.wind({'dur': 1.9}), g1, -5, .3, .1); fx(L.gasp({}), g1 + .15, -14)
for i in range(6): fx(L.clank({}), g1 + .45 + .16 * i + .06 * rng.random(), -13 - i * .4, -.3 + .15 * i, .25); fx(L.thud({'pitch': 100 + 40 * rng.random()}), g1 + .8 + .17 * i, -10 - i, .4 - .14 * i, .2)
la = E['land']; fx(L.impact({'dur': 1.1}), la, 3, .1, .4); fx(L.crash({}), la, 0, .1, .2); fx(L.timber({'dur': .5}), la + .03, -1, 0, .2); fx(L.thud({'pitch': 58, 'dur': .5}), la, -2); fx(L.rocks({'dur': 1.0, 'n': 14}), la + .1, -12, 0, .2)
for i in range(6): knob(E['roll'] + .12 + .15 * i + .02 * i * i, -17 - 1.4 * i)
fx(L.wood_scrape({'dur': .3}), E['cover'] - .2, -19); mu(strings(50, 1.6, .5, .8), la + .3, -20, 0, .5); mu(strings(49, .9, .3, .5), E['cover'] - .1, -20, 0, .5)
# the black. One second of nothing. Then two letters
mu(piano(62, 3.2), E['glow'], -13, 0, .9); mu(piano(69, 3.0), E['glow'] + .55, -15, .1, .9); fx(L.breath({}), E['grip'] - .05, -9)
for i in range(3): fx(L.squeeze({}), E['grip'] + .5 + .28 * i, -11 + i, 0, .2)
fx(L.creak({'dur': .8}), E['snap'] - .75, -13, 0, .4); fx(L.twang({}), E['snap'], -7, 0, .5); fx(L.wood_scrape({'dur': .3}), E['snap'] + .15, -15, 0, .3); fx(L.thud({'pitch': 200, 'dur': .15}), E['on'], -12, 0, .3)
ON(E['on'] + .06, -7, 0, .34); fx(L.breath({}), E['on'] + .75, -10)
for a, l in ((E['beat'], -4), (E['beat'] + .28, -7)): fx(L.thud({'pitch': 62, 'dur': .3}), a, l, 0, .2); fx(L.drum_hit({}), a, l - 6, 0, .3)
mu(L.riser({'dur': .8}), E['burst'] - .8, -15, 0, .3); b = E['burst']; fx(L.ignite({}), b - .04, -4, 0, .3); fx(L.whoosh({'dur': 1.0, 'hi': 7000, 'up': False}), b, -8, 0, .3); fx(L.boom({}), b, -9); fx(L.fire({'dur': 1.4}), b, -20)
for i, m in enumerate((53, 60, 65, 69, 72, 77, 81, 84)): mu(piano(m, 3), b - .35 + .05 * i, -11 + .5 * i, -.4 + .1 * i, .6)
for m in (41, 53, 60, 65, 69, 72): mu(strings(m, E['wallh'] - b + .1, .06, .5), b, -14, (m % 5 - 2) * .2, .5); mu(choir(m + 12, 1.6, .1, 1.), b, -20, (m % 3 - 1) * .3, .6)
# he looks. The handle, held to a wall where no door is: the music holds its breath
knob(E['pick'] + .02, -13); wh = E['wallh']; knob(wh, -10); fx(L.thud({'pitch': 150, 'dur': .15}), wh, -11)
for i, m in enumerate((74, 74, 74)): mu(pizz(m, .5), wh + .28 + .27 * i, -8, .1, .5); mu(marimba(m, .7), wh + .28 + .27 * i, -10, -.1, .5)
mu(strings(65, 1.2, .5, .2), wh + .1, -18, 0, .5)
# he builds: the hammer is the drum
h = [E[k] for k in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6')]
for i, a in enumerate(h): fx(L.clang({'dur': .3, 'pitch': 760 + 40 * i}), a, -9, -.1, .25); fx(L.thud({'pitch': 135}), a, -2, 0, .2); mu(snare(), a, -7, 0, .3); mu(kick(), a, -6); M.duck(a); fx(L.whoosh({'dur': .16}), a - .15, -18)
a = h[0] - .27; n = 0
while a < E['edge'] - .1:
    k = int((a - h[0] + .27) / (8 * Q)) % 4; c, tri = MAJ[k]; mu(pizz(tri[n % 3], .4), a, -9, .3 * (-1) ** n, .3); mu(pizz(tri[(n + 1) % 3] - 12, .4), a + Q / 2, -13, -.3 * (-1) ** n, .3)
    if n % 4 == 0: mu(bass(c, Q * 2.5), a, -13)
    if n % 8 == 0:
        for m in tri: mu(strings(m - 12, 8 * Q, .15, .3), a, -15, (m % 5 - 2) * .2, .3)
    if n >= 0 and MEL2[n % 32] and not E['drop'] - .1 < a < E['give'] + .1: mu(marimba(MEL2[n % 32], .6), a, -7, .1, .4)
    a += Q; n += 1
fx(L.wood_scrape({'dur': .3}), h[0] - .4, -14); fx(L.wood_scrape({'dur': .3}), h[1] - .35, -14); fx(L.wood_scrape({'dur': .3}), h[2] - .35, -14); fx(L.creak({'dur': .25}), E['drop'], -12); fx(L.clank({}), E['drop'] + .26, -9, -.2, .2); fx(L.thud({'pitch': 120}), E['drop'] + .26, -7, -.2)
for i in range(6): fx(L.footsteps({'n': 1, 'pitch': 1.4}), E['smallwalk'] + .32 * i, -25, -.6, .2)
for i, m in enumerate((81, 84, 89)): mu(bellp(m, 2), E['lift'] + .2 + .2 * i, -15, -.3, .8)
fx(L.breath({}), E['sure'] - .4, -15)
fx(L.clank({}), E['take'], -14, .2, .2); fx(L.clang({'dur': .4, 'pitch': 620}), E['letgo'], -13, .2, .3); fx(L.thud({'pitch': 140}), E['letgo'], -10, .2)
# his door
o = E['open2'] + .06; mu(L.riser({'dur': .65}), o - .65, -11, 0, .3); fx(L.creak({'dur': .5}), o - .05, -11, 0, .3); knob(o - .3, -12)
fx(L.impact({'dur': 1.6}), o, -3, 0, .5); fx(L.boom({}), o, -5, 0, .3); fx(L.whoosh({'dur': 1.4, 'hi': 8000, 'up': False}), o, -7, 0, .4); fx(L.chime({}), o + .05, -12, .2, .8)
for m in (41, 53, 57, 60, 65, 69, 72, 77): mu(strings(m, E['turn'] - o + .6, .04, .9), o, -11, (m % 5 - 2) * .22, .5); mu(piano(m, 3.5), o, -10, (m % 5 - 2) * .2, .5)
for m in (65, 69, 72, 77): mu(choir(m, E['turn'] - o + .3, .08, .8), o, -15, (m % 3 - 1) * .35, .6)
groove(o, E['turn'] - .15, 1.3, 1.25, 1.2, MAJ, MEL2)
# the small one turns its own
fx(L.wood_scrape({'dur': .3}), E['turn'] + .1, -20, -.3, .3); tt = E['turn'] + .92; fx(L.thud({'pitch': 230, 'dur': .12}), tt, -16, -.2, .3); ON(tt, -8, 0, .3); mu(strings(65, 3, .6, 1.), E['turn'], -20, 0, .6); mu(strings(69, 3, .6, 1.), E['turn'], -21, 0, .6)
# out into the morning: the same knock, very soft
k0 = E['wave'] + .55; so = [(0, 77), (.3, 77), (.6, 77), (1.2, 81), (1.8, 79), (2.1, 77), (2.7, 84), (3.3, 81), (3.75, 77)]
for dt, m in so:
    if k0 + dt < D - .35: mu(piano(m, 3.2), k0 + dt, -13, .1, .7)
for dt, ms in ((0, (41, 48, 57)), (1.2, (48, 55, 64)), (2.4, (46, 53, 62)), (3.3, (41, 53, 60, 65))):
    for i, m in enumerate(ms): mu(piano(m, 3.8), k0 + dt + .02 * i, -17, -.2, .6)
for m in (60, 65, 69, 72): mu(strings(m, D - k0 + .3, 1.2, .8), k0, -22, (m % 3 - 1) * .3, .6)
for i in range(4): a = E[f'tn{i}'] + .42; mu(bellp((77, 81, 84, 89)[i], 2), a, -17, -.5 + .2 * i, .8); fx(L.thud({'pitch': 230, 'dur': .1}), a, -24, -.5, .3)
fx(L.birds({'dur': 3.5}), o + 1.4, -25, .4, .3); fx(L.birds({'dur': 3.5}), D - 3.6, -24, .3, .3)
for a in E['steps']: fx(L.footsteps({'n': 1}), a, -16 + rng.random() * 2, -.05, .2)
for i in range(9): fx(L.footsteps({'n': 1}), E['wave'] + .2 + .33 * i, -26, -.6, .3)
M.cut(g1, E['glow'] - .1, .25)
M.master(H + '/out/sound_raw.wav', quiet=[[E['quiet1'], E['quiet2']]])
