"""Soundtrack for the film without a voice: python3 sound.py  -> out/sound.wav. All code-made (tools/audio/sfxlib.py + the small orchestra below)."""
import json, os, sys, wave
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); import sfxlib as L
from sfxlib import SR, T, noise, norm, band, fade
E = json.load(open(H + '/out/events.json')); D = E['dur']; N = int(SR * D); rng = np.random.default_rng(3)
fx, mu, wet = np.zeros((2, N + SR * 6)), np.zeros((2, N + SR * 6)), np.zeros((2, N + SR * 6))
def put(bus, x, at, db=0, pan=0., rev=0.):
    x = np.asarray(x) * 10 ** (db / 20); i = int(SR * max(0, at)); j = min(bus.shape[1], i + len(x)); x = x[:j - i]; a = (pan + 1) * np.pi / 4; st = np.stack([x * np.cos(a), x * np.sin(a)]) * 1.2; bus[:, i:j] += st
    if rev: wet[:, i:j] += st * rev
S = lambda name, **p: getattr(L, name)(p)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def pizz(m, d=.5): t = T(d); f = hz(m); return norm(sum(np.sin(2 * np.pi * f * k * t) / k ** 1.4 * np.exp(-t * (7 + 3 * k)) for k in range(1, 6)) + .15 * band(noise(d), 800, 4000) * np.exp(-t / .006)) * np.clip((d - t) / .05, 0, 1)
def marimba(m, d=.9): t = T(d); f = hz(m); return norm(np.sin(2 * np.pi * f * t) * np.exp(-t / .28) + .32 * np.sin(2 * np.pi * 3.93 * f * t) * np.exp(-t / .06) + .1 * np.sin(2 * np.pi * 9.5 * f * t) * np.exp(-t / .02))
def piano(m, d=3.0, soft=1.0):
    t = T(d); f = hz(m); x = 0
    for k in range(1, 9): x = x + np.sin(2 * np.pi * f * k * np.sqrt(1 + .0004 * k * k) * t + k) / k ** (1.25 + .5 * soft) * np.exp(-t * (.55 + .42 * k) * (f / 262) ** .45)
    return norm(x * np.minimum(1, t / .004) + .03 * band(noise(d), 300, 2500) * np.exp(-t / .015)) * np.clip((d - t) / .25, 0, 1)
def strings(m, d, a=1.2, r=1.0):
    t = T(d); x = 0
    for c in (-.09, -.03, .04, .1):
        f = hz(m + c) * (1 + .0022 * np.sin(2 * np.pi * (4.7 + c * 6) * t + c * 30)); ph = 2 * np.pi * np.cumsum(f) / SR; x = x + sum(np.sin(k * ph + c * 50) / k ** 1.5 for k in range(1, 8))
    return norm(x) * np.minimum(1, t / a) ** 1.4 * np.clip((d - t) / r, 0, 1)
def bellp(m, d=2.2): t = T(d); f = hz(m); return norm(sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t / q) for k, a, q in ((1, 1, .9), (2.0, .5, .5), (3.01, .28, .3), (5.4, .1, .12)))) * np.minimum(1, t / .003)
# ---- act 1: a cheeky little tune while everyone laughs
beat = .33; tune = [60, None, 64, None, 67, 64, 60, None, 62, None, 65, None, 69, 65, 62, None]; bass = [48, None, None, None, 48, None, 43, None, 50, None, None, None, 50, None, 45, None]
k = 0; t = .0
while t < E['y3'] - .15:
    if tune[k % 16] and not (E['splat'] - .05 < t < E['splat'] + .55): put(mu, pizz(tune[k % 16]), t, -13, .2, .25)
    if bass[k % 16] and not (E['splat'] - .05 < t < E['splat'] + .55): put(mu, pizz(bass[k % 16], .7), t, -11, -.2, .2)
    t += beat / 2 * 1.0; k += 1
# the tower grows: one step up the scale for every row
sc = [0, 2, 4, 5, 7, 9, 11]
for i, at in enumerate(E['rows']): m = 60 + 12 * (i // 7) + sc[i % 7]; put(mu, marimba(m), at, -11 + i * .15, .25, .35); put(fx, S('knock') if False else L.thud({'pitch': 150 + 9 * i, 'dur': .16}), at, -15, .2)
for m in (60, 64, 67, 72): put(mu, strings(m, 2.6, .5, .8), E['top'] - .9, -22, 0, .5)
# underground: the tune is gone, one warm piano
for at, m in ((E['under'], 45), (E['under'] + .0, 52), (E['under'] + .9, 60)): put(mu, piano(m, 3.2), at, -14, -.1, .5)
for i, m in enumerate((57, 64, 69, 76)): put(mu, piano(m, 3.4), E['glow'] + .10 * i, -10 - .5 * i, .1, .6)
put(mu, bellp(88, 1.8), E['glow'] + .45, -23, .3, .7)
for i, at in enumerate(E['lay']): put(mu, piano((57, 60, 64, 67, 72)[i], 2.4), at, -11, .1, .5); put(mu, piano((45, 45, 52, 52, 48)[i], 2.4), at, -14, -.2, .4)
for m, a in ((48, -11), (64, -13), (67, -13)): put(mu, piano(m, .95), E['slab'], a, 0, .12)
# nobody claps: a question with no answer
put(mu, piano(69, 2.4), E['leave'] + .1, -19, .1, .5)
# storm: low strings, no tune
d = E['safe'] - E['storm'] + 1.0
for m, a in ((33, -12), (40, -15), (45, -18), (46, -21)): put(mu, strings(m, d, 2.4, 1.6), E['storm'], a, 0, .3)
x = T(E['fall'] - E['storm'] - .3); n = int(len(x) / SR / .42)
for i in range(n): put(mu, L.drum_hit({}), E['storm'] + .3 + i * .42, -20 + 7 * i / n, 0, .3)
for i in range(6): put(mu, strings(57 + [0, 1, 3, 1, 3, 6][i], .5, .06, .2), E['throwR'] - .75 + i * .21, -17 + i, 0, .4)
for m in (57, 60, 64): put(mu, strings(m, 2.4, .25, 1.4), E['catchR'], -17, 0, .5)
# the light climbs: every row he laid is a note; together they are the tune
walk = [45, 48, 52, 57, 60, 64, 57, 60, 64, 69, 65, 69, 72, 65, 69, 72, 77, 72, 67, 71, 74, 79, 74, 79, 76, 79, 84, 79, 84, 88]
for i, at in enumerate(E['lit']): u = i / 29; put(mu, piano(walk[i], 2.6, 1 - .6 * u), at, -15 + 7 * u, -.3 + .6 * u, .5); put(mu, bellp(walk[i] + 12, 1.4), at, -27 + 9 * u, .4 * np.sin(i), .6)
r0, r1 = E['lit'][0], E['beam']
for m, st in ((45, 0), (52, .15), (57, .3), (60, .45), (65, .6), (67, .75)): a = r0 + (r1 - r0) * st; put(mu, strings(m, r1 - a + .5, (r1 - a) * .9, .5), a, -17, 0, .4)
put(fx, L.riser({'dur': 1.6}), r1 - 1.6, -20, 0, .3)
# the beam: C major, wide open, and a slow tune over it
b = E['beam']; end = D - b
for m, a in ((36, -8), (43, -11), (48, -11), (55, -13), (60, -13), (64, -13), (67, -14), (72, -15), (76, -17)): put(mu, strings(m, end + 1.5, .07, 1.2), b, a - 2, (m % 5 - 2) * .2, .5)
for i, m in enumerate((48, 55, 60, 64, 67, 72)): put(mu, piano(m, 4), b + .015 * i, -8, 0, .5)
for dt, m, l in ((.55, 76, -8), (.95, 79, -8), (1.35, 84, -6.5), (2.1, 83, -9), (2.45, 79, -9), (2.85, 76, -8), (3.3, 77, -8), (3.6, 76, -8.5), (3.9, 72, -7)):
    if b + dt < D - .25: put(mu, piano(m, 3, .5), b + dt, l, .15, .6); put(mu, bellp(m + 12, 1.6), b + dt, l - 15, -.3, .6)
# ---- sounds of the world
for at in E['stab']: put(fx, L.earth({'dur': .5}), at, -7, -.3, .1); put(fx, L.clang({'dur': .25, 'pitch': 900}), at, -24, -.3, .1)
for at in E['scoop']: put(fx, L.whoosh({'dur': .35}), at - .05, -14, -.1); put(fx, L.earth({'dur': .4}), at + .02, -15, 0)
s = E['splat']; put(fx, L.squelch({'dur': .45}), s, -4, .25, .15); put(fx, L.thud({'pitch': 120}), s, -6, .25); put(fx, L.gasp({}), s + .1, -17, -.2)
for i in range(4): put(fx, L.gasp({'dur': .3 + .05 * i}), s + .12 + .03 * i, -20, -.6 + .3 * i, .2)
le = E['laughEnd']
for i in range(17):
    at = E['laugh'] + .08 + i * .235 + .06 * rng.random(); g = -13 - (5 if i % 3 else 0) - max(0, at - le + 1.2) * 6
    if at < le + .4: put(fx, L.chuckle({'pitch': [210, 300, 180, 340, 250][i % 5], 'n': 4 + i % 3, 'gap': .13 + .02 * (i % 3)}), at, g, -.7 + .35 * (i % 5), .25)
put(fx, L.cheer({'dur': 2.6, 'n': 9}), E['y3'] + .5, -19, .1, .3); put(fx, L.cheer({'dur': 1.3, 'n': 8}), E['drop'] + .1, -13, 0, .3)
put(fx, L.wind({'dur': 3.6}), E['y3'] + 1.0, -21); put(fx, L.whoosh({'dur': 1.25, 'lo': 150, 'hi': 2200, 'up': False}), E['drop'] - .02, -7); put(fx, L.thud({'pitch': 48, 'dur': .6}), E['under'] - .08, -8, 0, .5)
for at in E['steps']: put(fx, L.footsteps({'n': 1}), at, -17, -.1, .5)
put(fx, L.stone_doors({'dur': .5}), E['set'] - .42, -12, .2, .4); put(fx, L.thud({'pitch': 78, 'dur': .4}), E['set'], -3, .2, .5); put(fx, L.rocks({'dur': .3, 'n': 3}), E['set'], -14, .2, .4)
for i, at in enumerate(E['lay']): put(fx, L.thud({'pitch': 85 + 6 * i, 'dur': .3}), at, -7, .1, .4); put(fx, L.rocks({'dur': .25, 'n': 2}), at, -17, .1, .4)
put(fx, L.thud({'pitch': 60, 'dur': .5}), E['slab'], -4, 0, .3); put(fx, L.stone_doors({'dur': .4}), E['slab'] - .3, -14)
put(fx, L.wind({'dur': 3.2}), E['proud'] - .3, -25); put(fx, L.cough({'pitch': 170}), E['shrug'] + .25, -15, -.5, .4)
for i, at in enumerate(E['crowdSteps'][:4]): put(fx, L.footsteps({'n': 3, 'gap': .3}), at + .05, -22 - i, -.3 - .15 * i, .2)
w = E['sit'] + 1.2 - E['storm']; w -= .9; put(fx, L.wind({'dur': w}), E['storm'] - .2, -7, -.3); put(fx, L.wind({'dur': w - 1}), E['storm'] + .5, -9, .4); put(fx, L.rain({'dur': w - .4, 'a': 1.0, 'r': 1.6}), E['storm'] + .3, -17)
for i, at in enumerate(E['thunder']): put(fx, L.thunder({'dur': 2.8}), at + .05, -4 + i, .3 * (i - 1), .3)
for at, l in ((E['storm'] + .5, -13), (E['fall'] - 1.7, -11), (E['hang'] + .1, -9)): put(fx, L.wave({'rise': .9, 'dur': 2.6}), at - .5, l, .5)
put(fx, L.footsteps({'n': 12, 'gap': .11}), E['storm'] + .05, -17, -.5)
for q, l in ((1.6, -17), (1.0, -14), (.45, -11)): put(fx, L.creak({'dur': .55, }), E['fall'] - q, l, .3, .2); put(fx, L.stone_doors({'dur': .5}), E['fall'] - q, l + 2, .3)
f = E['fall']; put(fx, L.rock_crack({}), f, -2, .2, .2); put(fx, L.impact({'dur': 1.4}), f + .05, -5, .2, .3); put(fx, L.grind({'dur': 1.5}), f + .1, -6, .3); put(fx, L.rocks({'dur': 1.6, 'n': 26}), f + .2, -7, .4, .2); put(fx, L.yell({'pitch': 230}), f + .18, -13, .3, .2)
for i, at in enumerate(E['splash'][::3]): put(fx, L.splash({'dur': .9}), at, -8, .3 + .1 * i, .2)
put(fx, L.boom({}), E['splash'][len(E['splash']) // 2] - .05, -7, .5, .3)
put(fx, L.whoosh({'dur': .55, 'lo': 400, 'hi': 5000}), E['throwR'] - .02, -7, 0); put(fx, L.rustle({'dur': .5}), E['throwR'] + .1, -15); c = E['catchR']; put(fx, L.drum_hit({}), c, -9, .2, .2); put(fx, L.twang({}), c, -17, .1, .2)
for i in range(3): put(fx, L.wood_scrape({'dur': .32}), E['pull'] + .32 * i, -14 - i, .3 - .2 * i)
put(fx, L.breath({}), E['safe'] + .25, -17, 0, .1)
put(fx, L.heartbeat({'dur': max(.5, E['rise'] - E['sit'] + .5), 'rate': 1.1, 't0': 0}), E['sit'] - .1, -13)
put(fx, L.impact({'dur': 1.6}), b, -7, 0, .4); put(fx, L.whoosh({'dur': 1.1, 'lo': 500, 'hi': 9000, 'up': False}), b - .06, -11, 0, .4); put(fx, L.sea({'dur': end + 1}), b + .2, -25, .4)
put(fx, L.cheer({'dur': D - E['storm2'] + 1, 'n': 9}), E['storm2'] - .3, -20, -.6, .4); put(fx, L.clang({'dur': 1.0, 'pitch': 1180}), E['clink'], -12, .1, .5)
# room, balance, master
ir = np.stack([band(noise(2.2), 200, 5200) * np.exp(-T(2.2) / .5) for _ in 'LR']); n = N + SR * 6; m = n + ir.shape[1]
rv = np.stack([np.fft.irfft(np.fft.rfft(wet[c], m) * np.fft.rfft(ir[c] / np.sqrt((ir[c] ** 2).sum()), m), m)[:n] for c in (0, 1)])
# the storm goes quiet before the light starts
x = (fx + mu * 1.15 + rv * .55)[:, :N]; t = np.arange(N) / SR; x *= np.clip((D - t) / .5, 0, 1) ** .7
g = np.maximum.reduceat(np.abs(x).max(0), np.arange(0, N, 480)); g = np.convolve(np.pad(g, 12, 'edge'), np.ones(25) / 25, 'valid'); th = np.percentile(g, 90) * .8; c = np.where(g > th, (th / np.maximum(g, 1e-9)) ** .4, 1); x *= np.interp(np.arange(N), np.arange(len(c)) * 480, c)
x = np.tanh(x / np.abs(x).max() * 1.5) / np.tanh(1.5) * .9
w = wave.open(H + '/out/sound_raw.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T * 32767).astype('<i2').tobytes()); w.close()
for a in np.arange(14.5, 28, .75) if '-q' in sys.argv else np.arange(0, D, 2.): s_ = x[:, int(a * SR):int(min(D, a + (.75 if '-q' in sys.argv else 2)) * SR)]; hp = band(s_[0], 180, 9000); print(f'{a:4.0f}s  rms {20 * np.log10(np.sqrt((s_ ** 2).mean()) + 1e-9):6.1f}  above 180 Hz {20 * np.log10(np.sqrt((hp ** 2).mean()) + 1e-9):6.1f}  peak {np.abs(s_).max():.2f}')
