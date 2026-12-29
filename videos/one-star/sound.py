"""Soundtrack of He Lit One Star Every Night: python3 sound.py -> out/sound_raw.wav. All made by code.
One tune. Every star that lands plays its next note, and the beat is made of the time between two stars. In the clouds the notes go on, dull and far away.
When the clouds open the whole tune is heard for the first time. The child's star is the note after the last one."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(7)
TU = [72, 69, 72, 77, 76, 72, 67, 72, 74, 69, 74, 77, 74, 70, 74, 77, 81, 77, 72, 77, 79, 76, 72, 76, 77, 74, 69, 74, 82, 77, 74, 77]
CH = [(41, (57, 60, 65)), (48, (55, 60, 64)), (38, (57, 62, 65)), (46, (58, 62, 65))]; ch = lambda n: CH[(n // 4) % 4]
def tom(p=62): t = T(.8); return norm(np.sin(2 * np.pi * np.cumsum(p + 60 * np.exp(-t / .03)) / SR) * np.exp(-t / .24) + .22 * band(noise(.8), 200, 2500) * np.exp(-t / .02))
def fly(m0, m1, d):                                                            # a spark on its way up: thin, rising, a little shaky
    d = max(.2, d); t = T(d); f = hz(m0) * 2 ** ((m1 - m0) / 12 * (1 - (1 - t / d) ** 1.8)) * (1 + .006 * np.sin(2 * np.pi * 9 * t)); ph = 2 * np.pi * np.cumsum(f) / SR; return norm(np.sin(ph) + .35 * np.sin(2 * ph) + .12 * np.sin(3 * ph)) * np.minimum(1, t / .05) * np.clip((d - t) / .06, 0, 1) * (.45 + .55 * t / d)
def star(m, t, db, r=.7, p=.15, d=2.4): mu(bellp(m, d), t, db, p, r); mu(bellp(m + 12, d * .6), t, db - 9, -p, r); mu(marimba(m, .8), t, db - 5, p, r); mu(piano(m, 2.2), t, db - 7, 0, r)
dull = lambda x, f=950: norm(band(x, 60, f))
def heart(t, db): fx(L.thud({'pitch': 92, 'dur': .28}), t, db, 0, .15); fx(L.thud({'pitch': 84, 'dur': .22}), t + .22, db - 4, 0, .15)
S = E['stars']; TH = E['throws']
# ---- the first one
fx(L.wind({'dur': 8}), 0, -20, .2, .3); mu(strings(53, 2.6, .6, .5), .0, -15, 0, .5); mu(strings(60, 2.6, .6, .5), .1, -17, .2, .5); fx(L.ignite({'dur': .5}), E['pull'] + .02, -8, .1, .3); mu(bellp(84, .8), E['pull'] + .08, -14, .1, .5)
mu(pizz(53, .6), .02, -4, 0, .4); mu(pizz(57, .6), .32, -5, 0, .4); mu(pizz(60, .6), .62, -4, 0, .4); fx(L.whoosh({'dur': .5}), TH[0] - .22, -7, .1, .2); mu(tom(60), TH[0], -8, 0, .3); mu(fly(60, 84, S[0] - TH[0]), TH[0] + .02, -13, .15, .6)
star(TU[0], S[0], -2, .9, .2, 3.4); mu(bellp(96, 1.4), S[0] + .01, -16, .3, .8); mu(strings(65, 2.6, .5, 1.2), S[0], -16, 0, .6); mu(strings(60, 2.6, .5, 1.2), S[0], -16, .3, .6)
# ---- the people laugh
fx(L.laugh({'pitch': 230}) if True else 0, E['laugh'] + .05, -5, .35, .25); fx(L.chuckle({}), E['laugh'] + .8, -7, .45, .25); fx(L.chuckle({}), E['shrug'] + .35, -8, -.4, .25)
for i, (dt, m) in enumerate(((0, 48), (.55, 52), (1.1, 48), (1.65, 45))): mu(pizz(m, .5), E['laugh'] + dt, -5, -.1, .3); mu(marimba(m + 12, .5), E['laugh'] + dt + .27, -9, .2, .3)
for i in range(7): fx(L.snow_steps({'n': 1}), E['away'] + .2 * i, -15 - i, .5 * (-1) ** i, .1)
star(TU[0], E['away'] + .1, -8, .9)
# ---- one more, and one more: the beat lies between two stars
t0 = E['go'] + .1; marks = [t0] + S[1:]; n = 0
for i in range(len(marks) - 1):
    a, b = marks[i], marks[i + 1]; k = max(2, 2 * round((b - a) / .44)) if b - a > .5 else 2; u = i / (len(marks) - 2); c, tri = ch(i); lv = -11 + 7 * u
    mu(strings(tri[0], b - a + .15, .1, .15), a, lv - 4, -.3, .4); mu(strings(tri[1], b - a + .15, .1, .15), a, lv - 5, .3, .4); mu(strings(tri[2], b - a + .15, .1, .15), a, lv - 5, 0, .4)
    for j in range(k):
        x = a + (b - a) * j / k; mu(kick(), x, lv + 1) if j % 2 == 0 else mu(snare(), x, lv - 6 + 2 * u, 0, .3); j % 2 == 0 and M.duck(x); mu(bass(c, (b - a) / k * .95), x, lv); mu(hat(), x + (b - a) / k / 2, lv - 9, .3)
        if i > 7: mu(tom(58 + 5 * (j % 3)), x + (b - a) / k / 2, lv - 3, .3 * (-1) ** j, .3)
        mu(pizz(tri[j % 3], .4), x + (b - a) / k / 2, lv - 4, -.2, .3)
for i in range(1, len(S)):
    fx(L.whoosh({'dur': .28}), TH[i] - .13, -13 + .2 * i, -.1, .15); mu(fly(TU[i] - 12, TU[i], S[i] - TH[i]), TH[i], -19, .1, .5); star(TU[i], S[i], -4 + .12 * i, .55, .2 - .03 * i)
# the storm on the steep hill
fx(L.wind({'dur': 7.2}), E['cloud1'], -11, -.3, .2); fx(L.whoosh({'dur': 1.8, 'lo': 80, 'hi': 700}), E['climb'], -9, -.4, .3); fx(L.sweep_broom({'dur': .5}), E['slip'], -8, 0, .2); fx(L.gasp({}), E['slip'] + .02, -10); fx(L.thunder({}), E['cloud1'] + .9, -13, -.3, .4)
# at the top he looks at them: all the notes so far, small and quick
g = E['turnback'] + .25; [mu(bellp(TU[i], 1.0), g + .062 * i, -13 + .25 * i, .3 - .04 * i, .7) for i in range(15)]; mu(strings(65, 1.7, .4, .2), g, -13, 0, .5); mu(strings(69, 1.7, .4, .2), g + .1, -13, .3, .5); mu(strings(72, 1.6, .4, .2), g + .2, -14, -.3, .5)
sh = E['shut']; fx(L.rumble({'dur': 1.6}), sh - 1.3, -5, 0, .3); fx(L.whoosh({'dur': 1.5, 'lo': 90, 'hi': 900}), sh - 1.25, -4, -.2, .3); mu(strings(44, 1.2, .8, .05), sh - 1.15, -8, 0, .3); mu(strings(50, 1.2, .8, .05), sh - 1.15, -9, 0, .3)
fx(L.thud({'pitch': 84}), sh, 2, 0, .35); fx(L.slam({'dur': .7}), sh, -4, 0, .4); mu(tom(48), sh, 0, 0, .4)
# ---- nothing left to see
fx(L.wind({'dur': 5}), sh + .1, -10, -.2, .3); fx(L.breath({}), sh + .65, -9, 0, .3); mu(piano(62, 3), E['down'] - .2, -11, 0, .8); mu(piano(57, 3), E['down'] + .5, -13, 0, .8)
# ---- he goes on: the notes are still there, dull, inside the cloud
fx(L.wind({'dur': 7}), E['on'], -11, .2, .3); C = E['cthrows']; K = E['clands']; mu(strings(50, K[2] - E['on'], 1.2, .8), E['on'] + .2, -14, 0, .4); mu(strings(46, 2.4, .5, .6), K[2] - .2, -13, 0, .4)
for i, (a, b) in enumerate(zip(C, K)):
    m = TU[(15 + i) % 32]; big = i < 3 or i == len(C) - 1; w = i / len(C)
    if i == len(C) - 1: continue
    big and fx(L.whoosh({'dur': .35}), a - .16, -10, -.1, .2); mu(fly(m - 12, m, b - a), a, -20 if big else -24, 0, .4); mu(dull(bellp(m, 1.6) + .8 * piano(m, 1.6)), b, -4 if big else -13 + 3 * w, .15 * (-1) ** i, .9); big and fx(dull(L.boom({}), 500), b, -12, 0, .4)
    if not big and i % 3 == 0: mu(tom(60 + i), b, -11 + 5 * w, 0, .3); mu(kick(), b, -11 + 4 * w)
for t in np.arange(E['on'] + .3, C[3], .92): heart(t, -9)
for x, v in ((E['stop'] + .15, -8), (E['stop'] + 1.0, -9), (E['last'] + .35, -10)): heart(x, v)
fx(L.breath({}), E['stop'] + .35, -9, 0, .3); mu(strings(45, 1.6, .3, .8), E['stop'], -15, 0, .4)
fx(L.whoosh({'dur': .4}), E['last'] - .2, -14, 0, .3); mu(fly(57, 64, .65), E['last'], -18, 0, .5); mu(dull(piano(65, 1.0), 700), K[-1], -9, 0, .5); fx(L.snow_steps({'n': 1}), E['knees'] + .45, -7, 0, .2); fx(L.thud({'pitch': 70, 'dur': .4}), E['knees'] + .5, -8, 0, .2)
# ---- one star
q2, op, rl = E['star'], E['open'], E['relit']; star(TU[0], q2, -4, .9, .1, 3.2); mu(piano(TU[1], 2.2), q2 + .62, -14, .1, .9); mu(bellp(TU[2], 1.6), q2 + .98, -13, .1, .9); mu(L.riser({'dur': .95}), op - .97, -9, 0, .3); mu(strings(60, 1.0, .9, .03), op - 1.0, -13, 0, .4); mu(strings(55, 1.0, .9, .03), op - 1.0, -13, 0, .4)
# ---- the clouds open: the whole tune
fx(L.impact({'dur': 2.}), op, 0, 0, .5); fx(L.boom({}), op, 0, 0, .4); fx(L.crash({}), op, -6, .1, .5); fx(L.whoosh({'dur': 2.4, 'lo': 120, 'hi': 1600}), op + .05, -9, 0, .4)
for i in range(26): mu(bellp(72 + [0, 5, 9, 12, 17, 21, 24][i % 7], 1.1), op + .08 + .075 * i, -15 + (i % 3), .8 * np.sin(i * 1.3), .7)
Q = (rl - op) / 16
def whole(a, n0, n1, db, drums=1., cho=1., hi=0):
    for n in range(n0, n1):
        t = a + (n - n0) * Q; k = n % 32; c, tri = CH[(k // 4) % 4]; m = TU[k]
        mu(bellp(m, 1.4), t, db, .2, .5); mu(piano(m, 1.6), t, db - 1, 0, .5); mu(pizz(m, .5), t, db - 2, -.15, .4); hi and mu(bellp(m + 12, .9), t, db - 8, -.3, .6)
        if n % 4 == 0:
            for i, x in enumerate(tri): mu(strings(x, Q * 4.5, .05, .25), t, db - 4, (i - 1) * .4, .5); mu(strings(x + 12, Q * 4.5, .08, .25), t, db - 7, (1 - i) * .4, .5); cho and mu(choir(x + 12, Q * 4.5, .1, .3), t, db - 8 + 3 * cho, (i - 1) * .5, .6)
            mu(strings(m, Q * 4.3, .06, .2), t, db - 5, 0, .5); mu(bass(c, Q * 3.7), t, db - 1)
        if drums:
            if n % 4 == 0: mu(kick(), t, db + 3 * drums); M.duck(t)
            if n % 8 == 6: mu(kick(), t, db - 1)
            if n % 4 == 2: mu(snare(), t, db - 4 + 2 * drums, 0, .35); mu(tom(62), t, db - 7, .2, .3)
            mu(hat(), t, db - 11, .3); mu(hat(), t + Q / 2, db - 14, .3)
whole(op, 0, 16, -5, 1., 1., 0); mu(fly(96, 72, rl - E['drop']), E['drop'], -13, .2, .6); fx(L.whoosh({'dur': .6}), rl - .55, -9, .2, .3)
fx(L.impact({'dur': 1.4}), rl, -2, 0, .4); fx(L.ignite({'dur': .8}), rl, -5, 0, .3); fx(L.chime({}), rl, -10, .1, .8); [mu(tom(54 + 4 * i), rl - Q * 2 + Q / 2 * i, -7 + i, .3 * (-1) ** i, .3) for i in range(4)]; heart(rl + .75, -4)
nEnd = 16 + int((E['night'] - rl) / Q) // 4 * 4; whole(rl, 16, nEnd, -5, 1., 1., 1); tN = rl + (nEnd - 16) * Q
for i, x in enumerate(E['crowd']): x < E['kid'] - .4 and fx(L.snow_steps({'n': 1}), x, -19, .5 * np.sin(i), .1)
# the child catches one
mu(fly(89, 77, E['catch'] - E['fall']), E['fall'], -18, .4, .6); mu(bellp(84, 1.6), E['catch'], -6, .35, .7); mu(bellp(89, 1.6), E['catch'] + .12, -9, .35, .7)
# ---- the next night: the tune alone, slower, and the note that comes after
ks = E['kidstar']; kd = E['kid']; m_ = [72, 69, 72, 77, 76, 72, 67, 72]; dt = (kd - .1 - tN) / 8 if kd - tN > 1.2 else .25
for i, m in enumerate(m_): mu(piano(m, 2.2), tN + dt * i, -9, 0, .7); mu(bellp(m, 1.4), tN + dt * i, -15, .2, .7)
for i, x in enumerate((53, 60, 65)): mu(strings(x, ks - tN + .3, .4, .6), tN, -13, (i - 1) * .3, .6)
fx(L.whoosh({'dur': .35}), kd - .17, -11, .25, .2); mu(pizz(60, .5), kd, -7, .2, .4); mu(fly(65, 81, ks - kd), kd, -13, .25, .6)
star(81, ks, -1, .9, .2, 3.6); mu(bellp(93, 1.6), ks + .01, -13, -.2, .9)
for x in (41, 53, 60, 65, 69, 77): mu(piano(x, 3.4), ks, -9, (x % 5 - 2) * .15, .7)
for x in (53, 60, 65, 69): mu(strings(x, D - ks, .1, 1.0), ks, -11, (x % 3 - 1) * .4, .6); mu(choir(x + 12, D - ks, .3, 1.1), ks, -14, (1 - x % 3) * .4, .7)
e = ks + .95
for i, m in enumerate((77, 79, 81, 84)): mu(piano(m, 2.4), e + .42 * i, -8, .1, .7); mu(bellp(m, 1.8), e + .42 * i, -12, .2, .7)
fx(L.wind({'dur': 7}), E['night'], -24, .1, .4)
for a, c in E['steps']: fx(L.snow_steps({'n': 1}), a, -9 if c else -12, 0, .08)
M.cut(E['q1'] - .12, E['q2'] + .02)
M.master(H + '/out/sound_raw.wav', quiet=[[E['q1'], E['q2']]], end=.8)
