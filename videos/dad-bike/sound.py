"""Soundtrack of Dad Never Let Go of the Bike: python3 sound.py -> out/sound_raw.wav. All made by code.
His running steps are the beat of the song. Her tune is a small bell. At every lamp a year is over and one more player joins. The crash stops everything; only the wheel ticks.
When she rides alone the tune has no beat: his steps are missing. At the end his own three steps bring it back."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(11)
def bell2(p=2100): t = T(1.1); return norm(sum(a * np.sin(2 * np.pi * p * k * t) * np.exp(-t / d) for k, a, d in ((1, 1, .35), (1.51, .5, .3), (2.74, .4, .16))) * (1 + .6 * (np.sin(2 * np.pi * 17 * t) > 0) * (t < .35)))
def squeal(d): t = T(d); return norm(np.sin(2 * np.pi * np.cumsum(1500 + 500 * t / d + 60 * np.sin(2 * np.pi * 38 * t)) / SR) + .5 * band(noise(d), 1800, 5200)) * np.minimum(1, t / .05) * np.clip((d - t) / .05, 0, 1)
def tyre(d): t = T(d); return norm(band(noise(d), 250, 1500) * (.7 + .3 * np.sin(2 * np.pi * 9 * t))) * np.minimum(1, t / .3) * np.clip((d - t) / .3, 0, 1)
def tick1(): t = T(.05); return norm(np.sin(2 * np.pi * 1900 * t) * np.exp(-t / .005) + .8 * band(noise(.05), 1500, 6500) * np.exp(-t / .006))
CH = [(43, (59, 62, 67)), (40, (59, 64, 67)), (48, (60, 64, 67)), (50, (57, 62, 66))]             # G Em C D
TU = [79, 83, 86, 83, 79, 83, 88, 86, 84, 88, 91, 88, 86, 90, 93, 90]; TU2 = [86, 83, 79, 83, 88, 83, 79, 76, 84, 79, 76, 79, 86, 81, 78, 74]
hers = lambda m, t, db, r=.5: (mu(bellp(m, 1.3), t, db, .25, r), mu(marimba(m - 12, .6), t, db - 4, .2, .3)); uke = lambda m, t, db: mu(pizz(m, .5), t, db, -.25, .25)
# ---- the run: one bar = eight of his steps
S = [s for s in E['steps'] if s < E['grab'] + .1]; g1, g2, g3 = E['lamp1'], E['lamp2'], E['lamp3']; R1 = [s for s in S if s < E['meet'] - .7]; R2 = [s for s in S if s > E['off']]
def play(L_, n0, lift=0, tense=0):
    for i, t in enumerate(L_):
        n = n0 + i; q = min(.34, (L_[i + 1] - t) if i + 1 < len(L_) else .31); a = (t > g1 - .1) + (t > g2 - .1) + (t > g3 - .1); c, tri = CH[(n // 4) % 4]; up = lift + (int(i * tense)); T_ = TU if (n // 16) % 2 == 0 else TU2; db = -9 + 1.3 * a
        hers(T_[n % 16] + up, t, db + 1); uke(tri[n % 3] + 12 + up, t, db - 3); uke(tri[(n + 1) % 3] + 12 + up, t + q / 2, db - 7); n % 2 and mu(bellp(T_[(n + 1) % 16] + up, .6), t + q / 2, db - 6, .3, .4)
        mu(kick(), t, -9 + 1.6 * a if n % 2 == 0 else -14 + a); M.duck(t)
        if a >= 1: n % 2 == 0 and mu(bass(c + up, q * 1.8), t, -10 + 1.2 * a); mu(hat(), t + q / 2, -17 + a, .3)
        if a >= 2: n % 4 == 2 and mu(snare(), t, -11 + a, .1, .3); n % 4 == 0 and [mu(strings(m + 12 + up, q * 4.2, .05, .2), t, -13 + a, (k - 1) * .4, .5) for k, m in enumerate(tri)]
        if a >= 3: mu(lead(T_[n % 16] - 12 + up, q * 1.4), t, -11, -.3, .3); n % 4 == 0 and [mu(choir(m + 12 + up, q * 4.2, .05, .2), t, -13, (1 - k) * .4, .5) for k, m in enumerate(tri)]; n % 2 and mu(snare(), t + q / 2, -19, .2, .2)
    return n0 + len(L_)
n = play(R1, 0)
for t in S: fx(L.footsteps({'n': 1}), t, -13, -.1, .05)
fx(tyre(E['meet']), 0, -24, .1); fx(tyre(E['grab'] - E['off'] + .4), E['off'], -23, .1); fx(L.crickets({'dur': 9}), 0, -29, .5, .3)
for k in (g1, g2, g3): fx(bell2(2050), k - .12, -7, .25, .4); fx(bell2(2050), k + .06, -9, .25, .4); mu(L.riser({'dur': .8}), k - .85, -15, 0, .2); [mu(bellp(91 + 2 * j, .8), k + .05 * j, -15, .4 - .2 * j, .6) for j in range(5)]
fx(L.laugh({'n': 5, 'pitch': 260}), E['friends'] + .5, -16, -.5, .2); fx(L.laugh({'n': 4, 'pitch': 330}), E['friends'] + 1.4, -17, .4, .2); fx(bell2(2600), E['friends'] + .9, -12, -.4, .3)
# ---- the boy: everything stops but three low notes
m = E['meet']; fx(squeal(.28), m - .55, -19, .1, .1); [(mu(pizz(p, .8), m + .12 + .30 * i, -4, -.1, .3), mu(bass(p, .25), m + .12 + .30 * i, -8)) for i, p in enumerate((43, 46, 42))]; fx(L.gulp({}), E['gulp'] + .05, -5, .35, .15); mu(pizz(91, .4), E['gulp'] + .45, -9, .3, .3); mu(pizz(42, .7), E['gulp'] + .72, -5, -.2, .3); fx(L.breath({}), E['off'] - .15, -14, -.2)
n = play(R2, 32, 0, .55)
# ---- he does not let go
g, tp, cr = E['grab'], E['tip'], E['crash']; mu(L.riser({'dur': cr - g - .12}), g, -9, 0, .2); [mu(strings(m, cr - g - .12, .3, .02), g, -11, (m % 3 - 1) * .3, .4) for m in (61, 67, 73, 79)]; fx(squeal(cr - E['squeal'] - .32), E['squeal'], -13, .2, .2); fx(L.gasp({}), g + .3, -10, .2, .2)
for i in range(9): t = g + .12 + (cr - g - .38) * (1 - (1 - i / 9) ** .8); mu(snare(), t, -16 + 1.2 * i, 0, .2); mu(kick(), t, -12 + i)
fx(L.crash({'dur': 1.2}), cr, 6, .15, .35); fx(L.clang({'pitch': 520, 'dur': 1.4}), cr + .02, 1, .2, .4); fx(L.thud({'pitch': 84}), cr, 4, 0, .25); fx(L.slam({'dur': .5}), cr, 2, .1, .3); fx(L.thud({'pitch': 100}), E['ground'], 0, .05, .2); fx(L.clang({'pitch': 830, 'dur': .8}), E['ground'] + .03, -11, .35, .3); fx(L.rustle({'dur': .7}), E['ground'], -13, .2)
M.cut(cr + .05, E['knee'] - .1)
# ---- only the wheel
for i, t in enumerate(E['ticks']): fx(tick1(), t, -9 - .15 * i, .3, .2)
fx(L.crickets({'dur': 7}), cr + 1.2, -24, .5, .4); fx(L.wind({'dur': 7}), cr + .8, -27, -.3, .3); fx(L.breath({}), E['knee'] + .2, -11, .1, .2)
for i, (dt, m) in enumerate(((0, 67), (.55, 66), (1.1, 64))): mu(piano(m, 3.4), E['knee'] + .3 + dt, -9 - i, -.1, .7)
w = E['wait']; mu(piano(71, 3.), w, -8, .1, .7); mu(strings(59, 2.6, .9, .8), w, -17, 0, .5); [mu(piano(m, 2.6), E['up'] + .28 * i, -9, .1, .7) for i, m in enumerate((67, 71, 74))]
for t in E['hers']: fx(L.footsteps({'n': 1}), t, -14 if t < 30 else -12, .1, .1)
p = E['pick']; fx(L.clang({'pitch': 900, 'dur': .5}), p, -15, .2, .2); fx(L.clicks({'n': 5, 'gap': .06}), E['mount'] + .1, -14, .2); [mu(piano(m, 2.4), p + .30 * i, -10, .1, .7) for i, m in enumerate((74, 78, 81))]
# ---- she rides alone: her tune, and no beat under it
a = E['go']; e8 = E['end8']; fx(tyre(e8 - a), a, -21, .3); q = .31; t = a + .05; i = 0
while t < e8 + .6:
    u = (t - a) / (e8 - a); wob = .05 * np.sin(i * 2.1) * max(0, 1 - u * 2.5); k = min(1, .55 + u); mu(bellp(TU[i % 16], 1.8), t + wob, -10 + 5 * k - 5 * max(0, u - .75) * 3, .1 + .4 * u, .7); mu(piano(TU[i % 16] - 12, 2.2), t + wob, -10 + 3 * k - 4 * max(0, u - .75) * 3, .1, .6)
    if i % 4 == 0 and i > 3: c, tri = CH[(i // 4) % 4]; [mu(strings(m + 12, q * 4.4, .3, .4), t, -14 + 3 * min(1, u * 1.6), (k_ - 1) * .4, .6) for k_, m in enumerate(tri)]
    t += q * (1 + max(0, u - .7) * .5); i += 1
fx(bell2(2050), a + 2.0, -12, .6, .6); [fx(L.footsteps({'n': 1}), t, -11, -.2, .1) for t in E['steps'] if 29 < t < 31.2]
# ---- years on the porch
s = E['snow']; fx(L.wind({'dur': 4.4}), s - .8, -19, -.3, .4); [fx(L.snow_steps({'n': 1}), e8 + .22 + .36 * i, -14 - i, 0, .1) for i in range(4)]; fx(L.wood_scrape({'dur': .3}), s, -18)
for i, m in enumerate((79, 83, 86, 83, 79)): mu(piano(m - 12, 3.6), s - .6 + .62 * i, -9 - .4 * i, .1, .9)
mu(strings(52, 3.6, 1., 1.), s, -17, 0, .6); mu(strings(59, 3.6, 1., 1.), s, -18, .2, .6); fx(L.crickets({'dur': 7}), E['season'], -26, .4, .4)
# ---- slow steps, a walker
for k in ('clack1', 'clack2', 'clack3'): fx(L.knock({}), E[k], -7, .2, .2); fx(L.clang({'pitch': 700, 'dur': .3}), E[k], -17, .2, .2)
for t in E['steps']:
    if 38 < t < E['free']: fx(L.footsteps({'n': 1}), t, -10, 0, .1); mu(kick(), t, -10)
for i in range(4): fx(L.knock({}), E['rise'] + .75 + .3 * i, -13, .1, .2)
fx(L.creak({'dur': .5}), E['rise'], -14); fx(L.gasp({}), E['shaky'] + .02, -8, -.1, .2); mu(strings(61, .7, .1, .2), E['shaky'], -11, 0, .4); mu(strings(66, .7, .1, .2), E['shaky'], -12, .2, .4)
h = E['hand']; fx(L.rustle({'dur': .3}), h, -14); [mu(strings(m, E['free'] - h + .2, .5, .6), h, -12, (m % 3 - 1) * .35, .6) for m in (43, 55, 62, 67, 71)]
for i, m in enumerate((79, 83, 86, 83, 79, 83, 88, 86)): hers(m, h + .05 + .33 * i, -8 - (i % 2), .7)
# ---- she lets go. he walks
f, s1, s2, s3 = E['free'], E['first'], E['second'], E['third']; mu(strings(86, s1 - f + .2, .3, .1), f + .1, -17, 0, .7); fx(L.breath({}), f + .3, -9, 0, .3)
for t, c, ms, db in ((s1, 40, (59, 64, 67, 71), -7), (s2, 48, (60, 64, 67, 76), -5), (s3, 50, (62, 66, 69, 78), -3)):
    fx(L.thud({'pitch': 78}), t, -5 + (db + 7) * .5, 0, .2); mu(kick(), t, -4 + (db + 7) * .6); mu(bass(c, .7), t, db); [(mu(piano(m, 2.4), t, db - 3, (m % 5 - 2) * .15, .6), mu(strings(m + 12, .85, .05, .15), t, db - 5, (m % 3 - 1) * .4, .5)) for m in ms]; hers(ms[-1] + 12, t, db - 1)
mu(L.riser({'dur': .7}), s3 - .05, -11, 0, .2); e = s3 + .72; q = .31; i = 0; t = e
while t < D - 1.35:
    c, tri = CH[(i // 4) % 4]; db = -8; hers(TU[i % 16], t, db + 2); mu(piano(TU[i % 16] - 12, 1.8), t, db - 1, .1, .4); uke(tri[i % 3] + 12, t, db - 2); mu(bellp(TU2[i % 16], .7), t + q / 2, db - 6, -.3, .4); i % 2 == 0 and (mu(kick(), t, -5), M.duck(t), mu(bass(c, q * 1.8), t, -8)); i % 4 == 2 and mu(snare(), t, -11, 0, .3); mu(hat(), t + q / 2, -17, .3)
    if i % 4 == 0: [(mu(strings(m + 12, q * 4.3, .05, .3), t, -9, (k - 1) * .4, .5), mu(choir(m + 12, q * 4.3, .08, .3), t, -12, (1 - k) * .4, .6)) for k, m in enumerate(tri)]
    t += q; i += 1
[(mu(piano(m, 3.), t + .03 * k, -7, (k - 3) * .12, .7), mu(bellp(m + 24, 2.), t + .05 * k, -14, .2, .7)) for k, m in enumerate((43, 55, 62, 67, 71, 79))]; [mu(strings(m, D - t + .3, .1, .9), t, -12, (m % 3 - 1) * .3, .6) for m in (55, 62, 67, 71)]
fx(L.laugh({'n': 4, 'pitch': 170}), E['turn'] + .35, -15, .3, .3); fx(L.birds({'dur': 4.}), s3, -23, .4, .4); [fx(L.earclap({}), E['turn'] + .2 + .185 * j, -15, -.35, .2) for j in range(10)]
M.master(H + '/out/sound_raw.wav', quiet=[], end=.6)
