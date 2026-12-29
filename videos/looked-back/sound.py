"""Soundtrack of He Was First. Then He Looked Back.: python3 sound.py -> out/sound_raw.wav. All made by code. He is a plucked string with a marimba, the child is a small bell.
A race of many drums whose tune always climbs and stops one note short of the top. When he turns round every drum falls away except one: his steps. At the lamp the bell takes the last note, and all the drums come back."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(9)
def tom(p=62, d=.8): t = T(d); return norm(np.sin(2 * np.pi * np.cumsum(p + 70 * np.exp(-t / .03)) / SR) * np.exp(-t / .22) + .45 * np.sin(2 * np.pi * p * 2.7 * t) * np.exp(-t / .07) + .30 * band(noise(d), 200, 2800) * np.exp(-t / .02))
def dark(d, a=.8, r=.6):                                                        # the wave: a deep roll with grit, so that a phone plays it too
    t = T(d); return norm(norm(band(noise(d), 60, 260)) * L.wander(d, 3, .5, 1) + .8 * norm(band(noise(d), 260, 1100)) * L.wander(d, 5, .25, 1) + .35 * norm(L.grains(d, 34, 500, 3000, .006))) * np.minimum(1, t / a) * np.clip((d - t) / r, 0, 1)
his = lambda m, t, db, r=.3, p=-.1: (mu(pizz(m, .6), t, db, p, r), mu(marimba(m, .9), t, db - 2, p, r)); hers = lambda m, t, db, r=.6: (mu(bellp(m, 1.9), t, db, .22, r), mu(marimba(m, .6), t, db - 8, .22, r))
CH = [(45, (57, 60, 64)), (41, (57, 60, 65)), (48, (55, 60, 64)), (43, (55, 59, 62))]              # Am F C G
TU = [69, 72, 76, 74, 72, 77, 76, 72, 76, 79, 76, 74, 74, 79, 83, 79]; B = .32                      # climbs to 83; the top note is 84 and is not heard until the lamp
def race(a, b, db=-8, n0=0, full=1., tune=1., up=0, choirs=0):
    n = n0; t = a
    while t < b - .04:
        c, tri = CH[(n // 4) % 4]; k = n % 4
        for j, (p, v) in enumerate(((74, 0), (92, -7), (82, -4), (104, -6)) if k != 3 else ((74, 0), (92, -4), (104, -3), (120, -2))): mu(tom(p, .5), t + j * B / 4, db - 3 + v + 3 * full, .35 * (-1) ** j, .18)
        if k in (0, 2): mu(kick(), t, db + 3 * full); M.duck(t)
        if k in (1, 3): mu(snare(), t, db - 6 + 3 * full, .05, .3)
        mu(hat(), t + B / 2, db - 11, .3); mu(hat(), t, db - 14, .3); mu(bass(c, B * .9), t, db - 3); mu(bass(c, B * .4), t + B / 2, db - 6)
        if tune: his(TU[n % 16] + up, t, db + 1 + 2 * (tune - 1)); his(tri[n % 3] + 12 + up, t + B / 2, db - 7)
        if k == 0:
            for i, m in enumerate(tri): mu(strings(m, min(B * 4.3, b - t + .2), .06, .2), t, db - 6, (i - 1) * .4, .4); choirs and mu(choir(m + 12, min(B * 4.3, b - t + .2), .1, .2), t, db - 6 + choirs, (1 - i) * .4, .5)
        t += B; n += 1
    return n
def hit(t, v=0): fx(L.impact({'dur': 1.3}), t, -1 + v, 0, .35); mu(tom(58), t, 1 + v, 0, .3); mu(kick(), t, 1 + v); mu(snare(), t, -7 + v, 0, .4); fx(L.whoosh({'dur': .45}), t - .3, -10 + v, -.2, .2)
# ---- 0: the wave breaks behind them, and everybody runs
fx(L.wave({'rise': .28, 'dur': 2.4}), .0, -1, -.4, .25); fx(dark(4.6, .05, 1.6), 0, -9, -.35, .1); fx(L.scream({}) if 0 else L.gasp({}), .35, -15, -.4, .3); n = race(.02, E['ground'] - .02, -7)
for i in range(26): fx(L.footsteps({'n': 1}), .1 + .165 * i + .03 * rng.random(), -18, -.5 + .3 * rng.random(), .1)
fx(L.whoosh({'dur': .5}), E['rock'] - .4, -9, 0, .2); fx(L.earth({'dur': .5}), E['land'], -7, 0, .1); mu(tom(66), E['land'], -5, 0, .2)
# ---- the fall, the cry; the race goes on in the distance
f = E['ground']; fx(L.thud({'pitch': 92}), f, -3, -.2, .2); fx(L.earth({'dur': .5}), f, -8, -.2, .1); hers(76, f + .14, -6, .9); hers(75, f + .40, -7, .9); fx(L.sweep_broom({'dur': .45}), E['stop'] - .3, -12, .3); n = race(f + .02, E['j1'] - .45, -15, 0, .4, .0)
mu(strings(57, E['up'] - E['see'], .8, .5), E['see'], -17, 0, .5); mu(strings(56, E['up'] - E['see'], 1.4, .5), E['see'], -20, .3, .5)
for k, (j, l) in enumerate((('j1', 'l1'), ('j2', 'l2'), ('j3', 'l3'))):
    hit(E[j], .6 * k); fx(L.earth({'dur': .4}), E[l], -8, .1, .1); mu(tom(70), E[l], -7, .1, .2); hers((76, 77, 79)[k], E[j] + .24, -10, .9); hers((75, 76, 78)[k], E[j] + .42, -12, .9)
    for c in (45, 52, 57, 60 + k): mu(strings(c, .7, .02, .4), E[j], -9, 0, .4)
for j in ('j4', 'j5'): mu(tom(74), E[j], -6, -.2, .3); fx(L.whoosh({'dur': .35}), E[j] - .2, -15, -.3, .2)
for i in range(15): mu(tom((80, 96, 88)[i % 3], .4), E['l1'] + .16 * i, -17, .4 * (-1) ** i, .2)
# ---- he could still win: the drums call from far away, his heart beats over them
u, w = E['up'], E['turn']; race(u + .05, w - .12, -19, 0, .2, 0); fx(L.heartbeat({'dur': w - u - .2, 'rate': 1.75}), u + .1, -5)
for i, m in enumerate((69, 72, 76, 79, 81, 83)): his(m, u + .1 + .22 * i, -11, .5)
hers(76, E['cry'], -9, .9); hers(75, E['cry'] + .28, -10, .9); mu(strings(71, w - E['torn'], .8, .05), E['torn'], -16, 0, .4); mu(strings(83, w - E['torn'], 1., .05), E['torn'], -19, .2, .4)
# ---- he turns: one drum, his steps. Nothing else
for t, k in E['steps']:
    if k == 2: mu(tom(68, .9), t, 3, 0, .30); mu(tom(150, .5), t, 1, 0, .35); fx(L.knock({}) if 0 else L.thud({'pitch': 120}), t, -5, 0, .2); mu(kick(), t, -2); fx(L.earth({'dur': .3}), t, -8, 0, .1)
    elif k == 3: mu(tom(60, .9), t, -3, 0, .30); fx(L.earth({'dur': .35}), t, -10, 0, .1); mu(kick(), t, -9)
    else: fx(L.earth({'dur': .3}), t, -13, 0, .08)
for b in ('bump1', 'bump2'): fx(L.thud({'pitch': 88}), E[b], -3, .1, .2); fx(L.flop({}), E[b], -8, .1, .1)
k, h, l, g, c = (E[x] for x in ('knee', 'heart', 'lift', 'go', 'crash'))
fx(dark(c - w + .1, 2.2, .2), w + .2, -8, -.3, .15); fx(L.sweep_broom({'dur': .5}), k - .35, -9); fx(L.earth({'dur': .6}), k, -6); mu(tom(60), k, -3, 0, .3)
for m, v in ((45, -12), (52, -14), (57, -15)): mu(strings(m, h - k + .2, .9, .2), k, v, 0, .4)
# the light that stays in the palm
hers(88, h + .06, -3, .9); hers(84 - 1, h + .42, -9, .9); fx(L.chime({}), h + .06, -13, .2, .8); [hers(m, h + .55 + .14 * i, -13, .9) for i, m in enumerate((76, 79, 83))]
for m in (57, 60, 64, 67): mu(choir(m, l - h + .5, .3, .5), h + .05, -14, (m % 3 - 1) * .4, .6)
for i, m in enumerate((69, 72, 76, 79)): his(m, l + .2 + .24 * i, -8 + i, .4)
mu(L.riser({'dur': 1.1}), c - 1.1, -9, -.2, .2); fx(L.wave({'rise': 1.0, 'dur': 3.2}), c - 1.0, 2, -.3, .3); fx(L.impact({'dur': 1.6}), c, 0, -.2, .4); fx(L.rocks({'dur': 1.3}), c + .1, -10, -.3, .2)
# ---- slow, and last: the same tune at half the speed, one drum under it
fx(dark(E['rise'] - g, 1.2, 1.), g + .3, -12, -.4, .1); t = g + .55; i = 0; q = .56
while t < E['t1'] - .5:
    ch, tri = CH[(i // 4) % 4]; mu(piano(TU[i % 16] - 12, 1.6), t, -11 + .12 * i, 0, .5); i % 2 == 0 and his(TU[i % 16], t, -15, .5)
    if i % 4 == 0:
        for z, m in enumerate((ch, *tri)): mu(strings(m, q * 4.4, .5, .6), t, -16 + .25 * i, (z - 1.5) * .3, .5)
    if i % 4 == 2: fx(L.breath({}), t + .1, -17, 0, .2)
    t += q; i += 1
# ---- the winners: every jump climbs, and falls one note short
for z, (a, d, base) in enumerate((('t1', 'd1', 0), ('t2', 'd2', 0), ('t3', 'd3', 0))):
    for i, m in enumerate((69, 72, 76, 79, 83)): his(m + base, E[a] - .40 + .10 * i, -9 + i * .6, .3)
    [mu(tom(70 + 9 * i, .4), E[a] - .40 + .10 * i, -9 + i, .2 * (-1) ** i, .2) for i in range(4)]; mu(snare(), E[a], -9, 0, .3); mu(strings(82, .35, .02, .2), E[a] + .02, -14, 0, .4); fx(L.earth({'dur': .5}), E[d], -5, 0, .2); mu(tom(58), E[d], -3, 0, .3)
fx(L.flop({}), E['push'], -5, 0, .2); fx(L.thud({'pitch': 86}), E['push'], -5, 0, .2); fx(L.squeak({}), E['slide'] + .05, -10, .4, .2); fx(L.squeak({}), E['slide'] + .30, -12, .4, .2); fx(L.earth({'dur': .5}), E['slideend'], -6, .4, .2); fx(L.gasp({}), E['rise'] + .5, -12, .2, .3)
r, b = E['rise'], E['black']; fx(dark(b - r + .4, 1.6, .1), r - .2, -1, 0, .15); fx(L.rumble({'dur': b - r}), r, -6); mu(L.riser({'dur': 1.8}), b - 1.8, -8, 0, .2)
for z, m in enumerate((45, 51, 57, 58, 63)): mu(strings(m, b - r, 1.6, .05), r, -11, (z - 2) * .3, .4)
for i in range(9): t = r + (b - r) * (1 - (1 - i / 9) ** 1.5); mu(tom(56, .6), t, -8 + i * .8, 0, .3)
fx(L.boom({}), b - .12, -1, 0, .0); fx(L.slam({'dur': .4}), b - .12, -6)
# ---- black. His heart, a small hand, one note after the other
a = E['hand']; fx(L.heartbeat({'dur': E['light'] - a - .6, 'rate': 1.15}), a, -8)
hers(69, a + .35, -9, .9); hers(72, E['look'] + .1, -8, .9); hers(76, E['stand'] + .3, -8, .9)
for i, m in enumerate((69, 72, 76, 79, 81)): hers(m, E['pulse0'] + (E['pulse1'] - E['pulse0']) * i / 5, -10 + .6 * i, .8)
s, tt = E['short'], E['touch']; hers(83, E['pulse1'], -5, .9); hers(82, s + .2, -11, .9); mu(strings(83, E['light'] - s - .05, 1.6, .03), s, -14, 0, .6); mu(strings(71, E['light'] - s - .05, 1.6, .03), s, -16, 0, .6); fx(L.breath({}), E['toes'], -12, 0, .3)
li = E['light']; hers(84, tt, -2, .9); hers(88, tt + .02, -9, .9); fx(L.sizzle({'dur': li - tt + .2}), tt, -9, .1, .3); mu(L.riser({'dur': li - tt + .35}), tt - .35, -8, 0, .2)
# ---- the lamp burns: every drum of the race comes back at once, and now the tune reaches its last note
fx(L.ignite({'dur': 1.2}), li, 1, 0, .4); fx(L.impact({'dur': 1.8}), li, 2, 0, .5); fx(L.boom({}), li, 0, 0, .4); fx(L.crash({}), li, -9, 0, .4); mu(kick(), li, 2); fx(L.wave({'rise': .15, 'dur': 3.0}), li + .1, -4, 0, .3)
for m in (45, 57, 60, 64, 69, 72, 76, 84): mu(piano(m, 3.4), li, -8, (m % 5 - 2) * .2, .6)
TU[:] = [69, 72, 76, 79, 81, 77, 81, 84, 84, 79, 76, 79, 83, 79, 83, 84]; end = E['down'] + .9; n = race(li + .02, end, -6, 0, 1.2, 1.3, 0, 2)
for i in range(int((end - li) / B)): i % 2 and hers(CH[(i // 4) % 4][1][i % 3] + 24, li + i * B, -9)
fx(L.cheer({}), li + 1.35, -15, .1, .4); fx(dark(3., .1, 2.2), li + .2, -10, -.4, .2); fx(L.fire({'dur': 6}), li + .3, -20, 0, .2)
# ---- morning: soft, and one drum again, the steps of the one who went down
t = end; i = 0; q = .32
while t < D - 2.7:
    c_, tri = CH[(i // 8) % 4]
    if i % 2 == 0: his(TU[(i // 2) % 16], t, -9, .5)
    if i % 4 == 2: hers(tri[(i // 4) % 3] + 24, t, -12, .8)
    if i % 8 == 0:
        mu(bass(c_, q * 6), t, -13)
        for z, m in enumerate(tri): mu(strings(m, q * 8.6, .5, .8), t, -13, (z - 1) * .4, .6); mu(piano(m, 2.6), t + .02 * z, -14, (1 - z) * .3, .6); mu(choir(m + 12, q * 8.4, .8, .8), t, -20, (1 - z) * .4, .7)
    t += q; i += 1
for x in E['walk']: mu(tom(62, .7), x, -11, -.4, .3); fx(L.earth({'dur': .3}), x, -17, -.4, .1)
hers(88, E['text'] + .1, -9, .8); hers(84, E['text2'] + .1, -8, .8); hers(88, E['text2'] + .4, -11, .8)
for z, m in enumerate((41, 53, 57, 60, 65)): mu(piano(m, 2.6), t, -10, (z - 2) * .15, .7)
for z, m in enumerate((48, 55, 60, 64, 72)): mu(piano(m, 2.6), t + 1.0 + .03 * z, -9, (z - 2) * .15, .7); mu(strings(m, 1.7, .3, .9), t + 1.0, -16, 0, .6)
his(79, t + .5, -9, .6); hers(84, t + 1.06, -6, .9); fx(L.birds({'dur': 4.}), D - 6.2, -27, .4, .4)
M.cut(b + .0, a - .05); M.cut(w - .02, w + .0)
M.master(H + '/out/sound_raw.wav', quiet=[[E['q1'], E['q2']]], end=.7)
