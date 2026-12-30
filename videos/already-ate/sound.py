"""Soundtrack of Dad Always Said He Already Ate: python3 sound.py -> out/sound_raw.wav. All made by code, and made of the kitchen: the clock is the beat, the plate is the drop, spoon and forks are the percussion.
Dad's sentence is five notes, "I al-read-y ate": low and warm, and they stop before the last note comes home. At the end the son plays the same five notes, higher, and Dad answers: only then the tune is complete."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
E = json.load(open(H + '/out/events.json')); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(11)
def slide(d, up=0):                                                             # the plate on the old table: wood, a little rattle, a soft stop
    t = T(d); u = t / d; v = np.sin(np.pi * np.clip(u, 0, 1)) ** .8; x = norm(band(noise(d), 260, 1500)) * v + .55 * norm(band(noise(d), 1500, 5200)) * v ** 2 * L.wander(d, 26, .3, 1) + .35 * norm(L.grains(d, 60, 700, 3600, .004)) * v; return norm(x)
def ding(p=1900, d=.5): t = T(d); return norm(sum(a * np.sin(2 * np.pi * p * k * t) * np.exp(-t / (q)) for k, a, q in ((1, 1, .12), (2.31, .6, .07), (3.9, .3, .03))) + .4 * band(noise(d), 2500, 9000) * np.exp(-t / .004))
def tick(hi=0): t = T(.09); return norm(np.sin(2 * np.pi * (1500 if hi else 1130) * t) * np.exp(-t / .010) + .7 * band(noise(.09), 1800, 7000) * np.exp(-t / .004) + .5 * np.sin(2 * np.pi * 420 * t) * np.exp(-t / .014))
def growl(d=.75): t = T(d); f = 128 + 46 * np.sin(2 * np.pi * 2.6 * t) + 20 * np.sin(2 * np.pi * 7 * t); ph = 2 * np.pi * np.cumsum(f) / SR; return norm((np.tanh(3 * np.sin(ph)) + .6 * np.sin(2.02 * ph) + .5 * np.sin(3.1 * ph)) * (.55 + .45 * np.sin(2 * np.pi * 17 * t)) * np.sin(np.pi * t / d) ** .7 + .10 * band(noise(d), 300, 1500))
def kn(): return norm(L.knock({}))
B = .5; CH = [(43, (59, 62, 67)), (40, (59, 64, 67)), (36, (60, 64, 67)), (38, (57, 62, 66))]      # G Em C D
warm = lambda m, t, db, d=2.2: (mu(piano(m, d), t, db, -.1, .5), mu(marimba(m, .9), t, db - 5, -.1, .4)); young = lambda m, t, db, d=1.6: (mu(bellp(m, d), t, db - 3, .2, .5), mu(piano(m, d), t, db - 3, .2, .5))
SAY = (62, 64, 67, 66, 69); STEP = (0, .18, .38, .56, .80)                      # I al-read-y ate: ends on the open note, 71 would be home
def say(t, db, up=0, who=warm, last=None):
    for i, (m, s) in enumerate(zip(SAY, STEP)): who((last if last and i == 4 else m) + up, t + s, db + (2 if i == 4 else 0), 2.6 if i == 4 else 1.3)
# ---- the clock never stops. Loud when nobody speaks
t = 0; i = 0
while t < D - .3:
    lone = 1 if 27.6 < t < 33.3 else 0
    if not any(a - .1 < t < b for a, b in E['spins']): fx(tick(i % 2), t, -15 + 8 * lone, -.45, .15 + .25 * lone)
    t += B; i += 1
def groove(a, b, db=-10, full=1., mel=None, bar0=0, soft=0):
    n = 0; t = np.ceil(a / B - .02) * B
    while t < b - .05:
        c, tri = CH[((n // 4) + bar0) % 4]; k = n % 4
        if k == 0: mu(bass(c, 1.1), t, db - 1); [mu(piano(m, 2.2), t + .012 * j, db - 5, (j - 1) * .3, .4) for j, m in enumerate(tri)]; [mu(strings(m, min(2.3, b - t + .3), .3, .5), t, db - 10, (1 - j) * .4, .5) for j, m in enumerate(tri)]
        if not soft:
            if k in (0, 2): mu(kick(), t, db + 2 * full); M.duck(t)
            if k in (1, 3): fx(kn(), t, db - 3 + 2 * full, .1, .25); fx(ding(1500 + 140 * (n % 3), .3), t, db - 13, .3, .3)
            fx(ding(2600, .16), t + B / 2, db - 13 + 2 * full, .35, .2)
            if full > .8: fx(kn(), t + B * .75, db - 9, -.2, .2)
        for j in range(2): mu(pizz(tri[(n + j * 2) % 3] + 12, .4), t + j * B / 2, db - 7, .2 - .4 * j, .3)
        if mel is not None: warm(mel[n % len(mel)], t, db - 1, 1.2)
        t += B; n += 1
MEL = [71, 74, 71, 67, 71, 76, 74, 71, 72, 76, 79, 76, 74, 78, 74, 69]
# ---- 1: hungry
[fx(kn(), .02 + .209 * i, -1 - .3 * i, .35, .15) for i in range(7)]; fx(L.fire({'dur': 5}), 0, -30, -.4); groove(0, 1.4, -6, .8, None); fx(ding(1700), 1.5, -11, -.3, .2)
s = E['slide1']; fx(slide(.85), s, -3, -.1, .15); fx(ding(1250, .5), s + .82, -9, .2, .25); mu(kick(), s + .1, -5); say(s + .15, -4); [mu(strings(m, 2.6, .4, 1.), s, -15, (k - 1) * .4, .5) for k, m in enumerate((55, 59, 62))]
fx(growl(), E['growl1'], 5, -.2, .15); fx(L.cough({}), E['growl1'] + .75, -9, -.3, .15); [fx(ding(2300 + 120 * (i % 2), .22), b + .1, -10, .25, .2) for i, b in enumerate(E['bites'])]
fx(slide(.4), E['back1'], -8, .1, .15); fx(ding(1900, .4), E['back1'] + .36, -11, -.1, .2); fx(L.wood_scrape({'dur': .3}), 4.95, -14, .3, .1); groove(2.6, 5.4, -14, .5, None, 1)
# ---- 2: what is left in the pan
fx(L.clank({}), E['pan'] + .35, -11, -.4, .25); fx(kn(), 6.98, -6, 0, .2); fx(ding(700, .5), 6.98, -9, 0, .3)
for i, x in enumerate(E['scr']): fx(norm(band(noise(.30), 1400, 5200) * np.sin(np.pi * T(.30) / .30) * L.wander(.30, 34, .4, 1)), x, -5, .05, .2); fx(ding(820 + 60 * i, .4), x + .28, -9, .05, .3)
for i, (m, dt) in enumerate(((67, 0), (66, .5), (62, 1.0), (59, 1.5), (57, 2.0))): warm(m, 7.0 + dt, -10 - .4 * i, 2.8)
[mu(strings(m, 3.2, 1., 1.), 6.4, -16, (k - 1) * .4, .6) for k, m in enumerate((52, 55, 59))]; young(74, 8.05, -14, 2.4); young(71, 8.45, -15, 2.4); fx(L.clank({}), 9.85, -13, -.4, .2)
# ---- the years: the clock runs away, the notes climb with it
def years(a, b, db, notes, big=0):
    for i, x in enumerate([q for q in E['ticks'] if a - .05 <= q <= b + .05]): fx(tick(i % 2), x, db - 1 + .02 * i, -.4 + .8 * ((x - a) / (b - a)), .2)
    d = b - a; mu(L.riser({'dur': d}), a, db - 6, 0, .25); fx(L.whoosh({'dur': d, 'lo': 120, 'hi': 2400}), a, db - 2, 0, .3); n = int(d / .0833)
    for i in range(n): m = notes[i % len(notes)] + 12 * (i // len(notes)); x = a + d * (i / n); mu(pizz(m, .35), x, db + 1, .6 * np.sin(i), .35); mu(marimba(m, .5), x, db - 1, .6 * np.sin(i), .35)
    mu(kick(), b, db + 4); fx(L.impact({'dur': .8}), b, db - 3 + 3 * big, 0, .35)
P5 = (55, 59, 62, 64, 67, 71); years(*E['spins'][0], -8, P5); years(*E['spins'][1], -7, P5); years(*E['spins'][2], -8, (52, 55, 59, 62, 64, 67)); years(*E['spins'][3], -14, (52, 55, 59, 64)); years(*E['spins'][4], -7, (48, 52, 55, 60, 64, 67), 1)
for i in range(4): fx(L.paper({'dur': .16}), 10.3 + .2 * i, -12, -.2, .1)
for i in range(3): fx(L.paper({'dur': .16}), 15.9 + .24 * i, -12, -.2, .1)
# ---- 3 and 4: the same evening again, and the beat grows
groove(11.25, E['slide2'], -9, .9, MEL, 0); s = E['slide2']; fx(slide(.8), s, -2, -.1, .15); fx(ding(1250, .5), s + .78, -8, .2, .25); mu(kick(), s, -3); say(s + .15, -3); groove(s + .5, 15.55, -9, 1., None, 1)
fx(growl(.7), E['growl2'], 5, -.2, .15); fx(slide(.4), E['back2'], -7, .1, .15); fx(ding(1900, .4), E['back2'] + .36, -10, -.1, .2)
def phones(a, b, db):                                                          # his music, small and far inside the headphones
    n = 0; t = a
    while t < b: fx(band(snare() if n % 2 else kick(), 900, 6000), t, db + 6, .35, .05); fx(hat(), t + .125, db + 2, .35, .05); [fx(band(lead(m, .12), 700, 6000), t + .0625 * q, db + 3, .35, .05) for q, m in enumerate((76, 79, 83, 79))]; t += .25; n += 1
phones(16.8, 21.6, -21); groove(16.95, E['slide3'], -10, 1., MEL, 2); s = E['slide3']; fx(slide(.75), s, -2, -.1, .15); fx(ding(1250, .5), s + .72, -8, .2, .25); mu(kick(), s, -3); say(s + .15, -5); groove(s + .5, 20.1, -12, .6, None, 3)
fx(slide(.3), E['back3'], -6, .1, .15); fx(ding(1900, .4), E['back3'] + .28, -9, -.1, .2); warm(66, 20.6, -11, 2.4); warm(64, 21.0, -12, 2.4)
# ---- he leaves
fx(L.squeak({}), 22.1, -18, .5, .3); [fx(L.tracks({'dur': .4}) if 0 else band(noise(.12), 300, 1800) * np.exp(-T(.12) / .04), 22.4 + .11 * i, -20, .5, .1) for i in range(8)]; [fx(band(noise(.12), 300, 1800) * np.exp(-T(.12) / .04), 26.2 + .11 * i, -19, .4 + .04 * i, .15) for i in range(9)]
groove(22.75, 26.1, -11, 0, [67, 71, 74, 71, 76, 74, 71, 67], 2, soft=1); fx(ding(900, .4), 24.65, -12, .1, .2); fx(L.rustle({'dur': .3}), 25.2, -15, .1, .1)
for i, (m, dt) in enumerate(((74, 0), (71, .45), (67, .9), (64, 1.4))): warm(m, 26.0 + dt, -9 - i, 3.0)
fx(L.slam({'dur': .5}), 27.35, -9, .6, .4); fx(L.wood_scrape({'dur': .35}), 28.3, -14, -.3, .1)
# ---- the empty chair: the plate, half the sentence, and only the clock
s = E['slide4']; fx(slide(1.0), s, -2, -.1, .35); fx(ding(1250, .7), s + .95, -8, .1, .5)
for m, dt in zip(SAY[:3], STEP): warm(m, s + .15 + dt * 1.4, -8, 2.6)
mu(strings(52, 3.4, 1.4, 1.4), 31.0, -17, 0, .6); mu(strings(59, 3.4, 1.4, 1.4), 31.0, -19, .2, .6); fx(L.breath({}), 31.9, -13, -.3, .3); fx(slide(.7), E['pull'], -8, -.1, .3)
# ---- the door opens, he brings the pot
fx(L.rain({'dur': 9.5}) if 1 else 0, 34.5, -26, -.2, .1); fx(L.squeak({}), 34.75, -13, .5, .3); young(79, 35.1, -8); young(83, 35.3, -7); warm(67, 35.3, -8); warm(71, 35.5, -8)
groove(35.5, E['slide5'] - .1, -10, .7, MEL, 0); fx(ding(620, .8), 36.25, -5, .2, .3); fx(kn(), 36.25, -5, .2, .2); fx(slide(.6), E['slide5'], -6, 0, .15); fx(ding(1100, .6), 37.2, -8, .2, .3); groove(37.0, 38.9, -12, .5, None, 2)
[fx(L.squelch({}), 37.75 + .19 * i, -14 - i, .1, .1) for i in range(4)]; [fx(ding(760 + 40 * i, .4), 38.0 + .16 * i, -9, .1, .3) for i in range(3)]
s = E['slide6']; fx(slide(1.0), s, 0, .1, .2); fx(ding(1250, .6), s + .95, -7, -.1, .3); mu(kick(), s, -4); say(s + .15, -2, 12, young); [mu(strings(m, 2.4, .4, 1.), s, -15, (k - 1) * .4, .5) for k, m in enumerate((55, 59, 62))]
fx(growl(.8), E['growl6'], -1, .2, .15); fx(L.cough({}), E['growl6'] + .55, -10, .3, .15)
# ---- he knows that lie
for i, (m, dt) in enumerate(((62, 0), (64, .28), (67, .58))): warm(m, E['know'] + .05 + dt, -9, 2.4)
fx(L.wood_scrape({'dur': .32}), E['drawer'] - .02, -6, -.2, .2); fx(ding(1700, .5), E['drawer'] + .26, -5, -.2, .3); fx(ding(2050, .5), E['drawer'] + .36, -7, -.2, .3); fx(L.wood_scrape({'dur': .28}), 42.68, -11, -.2, .15); fx(ding(2300, 1.2), E['fork'] + .1, -4, -.1, .5); warm(66, E['fork'] + .12, -7, 2.4)
young(78, E['give2'] + .25, -7, 2.0); fx(ding(2300, .6), E['give2'] + .25, -8, .1, .4); mu(L.riser({'dur': 1.1}), E['eat'] - 1.1, -14, 0, .3); fx(slide(.5), E['mid'], -5, 0, .2)
# ---- one plate, two forks: the sentence comes home, everything in the kitchen plays
e = E['eat']; [mu(piano(m, 3.4), e, -7, (m % 5 - 2) * .2, .6) for m in (43, 55, 59, 62, 67, 71, 79)]; mu(kick(), e, -2); fx(L.impact({'dur': 1.}), e, -9, 0, .4)
E8 = [71, 74, 71, 67, 71, 76, 74, 71]; groove(e, D - 2.1, -7, 1., E8, 0); [fx(ding((2300, 1950)[i % 2], .4), x, -7, (-.25, .25)[i % 2], .3) for i, x in enumerate(E['eats'])]
[mu(choir(m, 2.6, .5, .8), e + .02 + 2 * k, -15, (j - 1) * .4, .6) for k, tri in enumerate(((67, 71, 74), (67, 71, 76))) for j, m in enumerate(tri)]
q = D - 2.05
for m, dt in zip(SAY, STEP): warm(m, q - .85 + dt, -5, 2.); young(m + 12, q - .85 + dt, -9, 2.)
[mu(piano(m, 2.6), q + .2, -7, (m % 5 - 2) * .2, .7) for m in (43, 55, 59, 62, 71, 83)]; [mu(strings(m, 1.8, .2, 1.), q + .2, -14, 0, .6) for m in (55, 59, 62, 71)]; fx(ding(2300, .9), q + .2, -8, .2, .5)
for x, k in E['son']: fx(L.footsteps({'n': 1}), x, (-13, -12, -10, -10, -10)[k], .5, .1)
for x, k in E['dad']: fx(L.footsteps({'n': 1}), x, -11, 0, .12)
M.cut(E['growl1'] - .05, E['growl1'] + .85, .28); M.cut(E['growl2'] - .05, E['growl2'] + .75, .28)
M.master(H + '/out/sound_raw.wav', end=.8)
