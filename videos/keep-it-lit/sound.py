"""Soundtrack of Keep It Lit: python3 sound.py -> out/sound_raw.wav. All code-made."""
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

def kick(v=1.): t = T(.42); return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(46 + 120 * np.exp(-t / .028)) / SR) * np.exp(-t / .13)) * .9 + .25 * band(noise(.42), 1500, 7000) * np.exp(-t / .006)
def snare(): t = T(.3); return norm(.7 * band(noise(.3), 900, 8000) * np.exp(-t / .07) + .6 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / .045) + .5 * band(noise(.3), 1200, 5000) * (np.exp(-np.abs(t - .012) / .004) + np.exp(-np.abs(t - .024) / .004)))
def hat(d=.06): t = T(d); return norm(band(noise(d), 7000, 15000) * np.exp(-t / (d * .3)))
def bass(m, d): t = T(d); f = hz(m); return np.tanh(2.4 * (np.sin(2 * np.pi * f * t) + .45 * np.sin(4 * np.pi * f * t) + .22 * np.sin(6 * np.pi * f * t))) * np.minimum(1, t / .008) * np.clip((d - t) / .06, 0, 1) * np.exp(-t / (d * 1.4))
def lead(m, d=.42):
    t = T(d); f = hz(m); x = sum(np.sin(2 * np.pi * f * (1 + c) * k * t + k) / k for k in range(1, 9) for c in (-.004, .004)); return norm(lowpass_(x, 1200 + 3800, t)) * np.exp(-t / (d * .55)) * np.minimum(1, t / .004)
def lowpass_(x, f, t): return band(x, 60, f)
Q = .30                                                   # half a beat, 100 a minute
CH = [(45, (69, 72, 76)), (41, (65, 69, 72)), (48, (67, 72, 76)), (43, (67, 71, 74))]; MEL = [76, None, 74, 76, 72, None, 69, None, 72, None, 71, 72, 69, None, 65, None, 67, None, 69, 72, 76, None, 74, None, 74, None, 71, None, 67, 71, 74, None]
def groove(a, b, full=1., mel=1., drums=1.):
    n = 0; t = a
    while t < b - .05:
        c, tri = CH[(n // 8) % 4]; h = n % 8
        if drums:
            if h in (0, 3, 6): put(mu, kick(), t, -9 + 2 * (drums - 1)); duck.append(t)
            if h == 4: put(mu, snare(), t, -5, 0, .25)
            put(mu, hat(), t, -19, .3); put(mu, hat(), t + Q / 2, -22, -.3)
        if h in (0, 3, 6): put(mu, bass(c - 12, Q * (2.6 if h != 6 else 1.8)), t, -15 + 3 * (full - 1)); put(mu, bass(c, Q * 1.1), t, -16 + 3 * (full - 1))
        if h == 0:
            for m in tri: put(mu, strings(m - 12, min(Q * 8.3, b - t + .3), .08, .2), t, -12 + 5 * (full - 1), (m % 5 - 2) * .25, .3)
            for m in tri: put(mu, pizz(m, .5), t, -13, .3, .4)
        m = MEL[n % 32]
        if mel and m: put(mu, lead(m), t, -5 + 5 * (mel - 1), .1, .45); put(mu, bellp(m + 12, .9), t, -20, -.3, .5)
        n += 1; t += Q
    return t
duck = []
# 0: he is already running. A low heart of a beat, nothing else
t = 0.; n = 0
while t < E['throw'] - .15:
    k_ = 1 if t < 2.2 else 1.6 - .25 * min(1, (t - 2.2) / 2)
    put(mu, kick(), t, -12); put(mu, bass(45 if (n // 4) % 2 == 0 else 41, .5), t, -15); put(mu, hat(), t + Q, -23); n += 1; t += Q * 2 * (1 if t < 2.2 else 1.12)
for m, a in ((45, -20), (52, -22), (57, -24)): put(mu, strings(m, E['burst'], 3.5, .3), .2, a, 0, .3)
for i in range(10): put(mu, strings(57 + i // 2, .32, .02, .1), E['burst'] - 3.0 + i * .30, -27 + i * .9, .3 * (-1) ** i, .4)
put(mu, L.riser({'dur': 1.5}), E['burst'] - 1.5, -17, 0, .2)
# the drop
groove(E['burst'], E['scroll'] - .25)
# the phone: the music is under water, a sweet empty loop
s0, s1 = E['scroll'] - .25, E['punch']
for i in range(int((s1 - s0) / .3)): put(mu, bellp((84, 88, 91, 88, 86, 88, 79, 83)[i % 8], .8), s0 + i * .3, -25 - 2.5 * i / 8, .5 * np.sin(i), .8)
for m in (57, 64, 71): put(mu, strings(m, s1 - s0, .9, .15), s0, -23, 0, .5)
groove(E['smash'], E['grab'] - .02, 1.1)
# they pull: only drums and a tightening string
t = E['grab']; n = 0
while t < E['yank'] - .12: put(mu, kick(), t, -10); put(mu, bass(45 + (n // 3), .4), t, -14); put(mu, snare(), t + Q * .75, -15); t += Q * 1.5; n += 1
for i in range(9): put(mu, strings(57 + i, .5, .05, .1), E['grab'] + i * (E['yank'] - E['grab'] - .1) / 9, -13 + i * .7, 0, .3)
groove(E['yank'], E['seated'] - .5, 1.05)
# the armchair: a lullaby that goes slowly out of tune
c0 = E['seated'] - .35; i = 0; t = c0
while t < E['rip'] - .25: d_ = i * .10; put(mu, bellp((84, 83, 79, 76, 79, 83, 84, 79, 76, 72)[i % 10] - d_, 1.6), t, -15 - .4 * i, .2 * (-1) ** i, .7); t += .27 + .025 * i; i += 1
put(mu, L.riser({'dur': .7}), E['rip'] - .7, -17)
groove(E['rip'], E['brake'] + .1, 1.1)
# failure: everything is cut. Nothing. Then one note
for at, m, l in ((E['spark'] + .1, 69, -15), (E['breath'] - .1, 72, -14), (E['breath'] + .45, 76, -13)): put(mu, piano(m, 3.2), at, l, 0, .8)
for i in range(8): put(mu, piano((57, 60, 64, 69, 72, 76, 81, 84)[i], 2.4), E['catch'] - .42 + i * .055, -13 + i * .6, -.4 + .1 * i, .6)
for m in (45, 52, 57, 60, 64): put(mu, strings(m, E['run4'] - E['catch'] + .5, .1, .3), E['catch'], -18, 0, .5)
for i in range(8): put(mu, snare(), E['run4'] - 8 * Q / 4 * (1 - i / 8) - .02, -22 + i * 1.3, 0, .2)
e4 = groove(E['run4'], E['wall'], 1.35, 1.25, 1.2)
groove(E['wall'], E['kneel'] - .5, 1.5, 1.4, 1.3)
# the gift: the same tune, very soft
k0 = E['kneel'] - .25; soft = [(0, 76), (.45, 74), (.75, 76), (1.2, 72), (1.9, 69), (2.5, 72), (3.0, 71), (3.3, 72), (3.75, 76), (4.4, 84)]
for dt, m in soft:
    if k0 + dt < D - .4: put(mu, piano(m, 3.4), k0 + dt, -10, .1, .7)
for i, (m, a) in enumerate(((45, 0), (52, .02), (57, .04), (41, 1.2), (48, 1.22), (53, 1.24), (48, 2.5), (55, 2.52), (60, 2.54), (64, 2.56))): put(mu, piano(m, 4), k0 + a, -13, -.2, .6)
for m in (60, 64, 67, 72): put(mu, strings(m, D - E['give'] + .6, 1.4, 1.0), E['give'], -21, (m % 3 - 1) * .3, .6)
put(mu, bellp(88, 2.4), E['give'] + .05, -17, .3, .8)
# ---- the world
for i, at in enumerate(E['steps']): put(fx, L.footsteps({'n': 1}), at, -17 + rng.random() * 2, -.05, .15)
w0 = E['throw'] - 2.75; put(fx, L.wind({'dur': E['burst'] - w0 + .4}), w0, -7, .3); put(fx, L.wind({'dur': E['burst'] - w0}), w0 + .2, -9, -.4); put(fx, L.fan({'dur': E['hit'] - w0}), w0, -13, .5)
put(fx, L.clang({'dur': .5, 'pitch': 520}), E['grabBar'] + .15, -13); put(fx, L.whoosh({'dur': .3, 'hi': 6000}), E['throw'] - .02, -8)
h = E['hit']; put(fx, L.slam({}), h, -3, .4, .3); put(fx, L.clang({'dur': 1.2, 'pitch': 410}), h, -7, .5, .3); put(fx, L.steelgroan({'dur': E['burst'] - h}), h + .1, -9, .4, .2); put(fx, L.ratchet({'n': 8, 'gap': .07}), h + .1, -15, .4)
b = E['burst']; put(fx, L.impact({'dur': 1.5}), b, -2, .2, .3); put(fx, L.crash({}), b, -6, .3, .2); put(fx, L.boom({}), b, -6)
for i in range(7): put(fx, L.clang({'dur': .7, 'pitch': 380 + 90 * i}), b + .55 + .19 * i + .07 * rng.random(), -16 - i * .6, -.5 + .17 * i, .3)
put(fx, L.whoosh({'dur': .6}), E['vault'], -12); put(fx, L.thud({'pitch': 85}), E['land'], -9)
put(fx, L.hum({'dur': s1 - s0 + .4}), s0, -23)
for i in range(9): put(fx, L.pop({}), s0 + .35 + i * .24, -20 - .4 * i, .5 - .08 * i, .3)
p = E['punch']; put(fx, L.thud({'pitch': 95}), p, -2, .1, .2); put(fx, L.glass({}), p, -9, .2, .2); put(fx, L.ice_ping({}), p + .25, -14, .3, .3)
q = E['smash']; put(fx, L.glass({}), q, -2, .2, .3); put(fx, L.glass({}), q + .09, -5, -.3, .3); put(fx, L.crash({}), q, -9, .2, .2); put(fx, L.impact({}), q, -7); put(fx, L.tinkle({}), q + .4, -13, .4, .3); put(fx, L.tinkle({}), q + .8, -17, -.3, .3)
for i in range(3): put(fx, L.whisper({'dur': 1.5}), E['grab'] - .3 + .75 * i, -17, -.6 + .3 * i, .3)
for i in range(4): put(fx, L.squeeze({}), E['grab'] + .1 + i * .5, -15 + i, -.2); put(fx, L.grind({'dur': .4}), E['grab'] + .3 + i * .5, -20)
y = E['yank']; put(fx, L.twang({}), y, -8, 0, .2); put(fx, L.whoosh({'dur': .4}), y, -9); put(fx, L.impact({'dur': .8}), y, -9)
for i in range(3): put(fx, L.thud({'pitch': 70 + 10 * i}), y + .34 + .1 * i, -8 - i, -.5 + .1 * i, .1)
put(fx, L.creak({'dur': .5}), E['seated'] - .2, -19); put(fx, L.breath({}), E['seated'] + .1, -15); put(fx, L.squeeze({'dur': 1.}), E['close'] + .3, -15); put(fx, L.creak({'dur': .9}), E['close'] + .6, -16)
r_ = E['rip']; put(fx, L.rip({'dur': .55}), r_ - .03, -4, .1, .2); put(fx, L.impact({'dur': 1.}), r_, -4); put(fx, L.timber({'dur': .7}), r_ + .05, -11, .3)
for i in range(5): put(fx, L.boing({}), r_ + .10 + .13 * i, -13 - i, -.5 + .25 * i, .2); put(fx, L.rustle({'dur': 1.6}), r_ + .2, -20)
put(fx, L.whoosh({'dur': .75, 'lo': 120, 'hi': 1500}), E['slam'] - .75, -7, .2); put(fx, L.gasp({}), E['brake'] + .15, -16)
g_ = E['slam']; put(fx, L.slam({'dur': 1.8}), g_, 0, .2, .5); put(fx, L.boom({}), g_, -2); put(fx, L.rock_crack({}), g_ + .1, -4); put(fx, L.rocks({'dur': 1.6, 'n': 26}), g_ + .15, -7, .1, .2); put(fx, L.whoosh({'dur': 1.2, 'lo': 150, 'hi': 1800, 'up': True}), E['fall'], -9)
o = E['bottom']; put(fx, L.impact({'dur': 1.3}), o, -1, 0, .5); put(fx, L.thud({'pitch': 55, 'dur': .5}), o, -3)
put(fx, L.tick({}), E['spark'], -14, 0, .8); put(fx, L.breath({}), E['breath'], -9); put(fx, L.breath({}), E['breath'] + .5, -8)
c = E['catch']; put(fx, L.ignite({}), c - .05, -5, 0, .3); put(fx, L.whoosh({'dur': .9, 'hi': 7000, 'up': False}), c, -9, 0, .3); put(fx, L.fire({'dur': 1.2}), c, -20)
u = E['wall']; put(fx, L.impact({'dur': 1.6}), u, 0, 0, .4); put(fx, L.crash({}), u, -6, .1, .2); put(fx, L.rocks({'dur': 1.4, 'n': 30}), u + .05, -5, .3, .2); put(fx, L.boom({}), u, -5)
put(fx, L.rustle({'dur': .4}), E['kneel'], -21); put(fx, L.chime({}), E['give'], -15, .3, .7)
# room, balance, master
ir = np.stack([band(noise(2.2), 200, 5200) * np.exp(-T(2.2) / .5) for _ in 'LR']); n = N + SR * 6; m = n + ir.shape[1]
rv = np.stack([np.fft.irfft(np.fft.rfft(wet[c], m) * np.fft.rfft(ir[c] / np.sqrt((ir[c] ** 2).sum()), m), m)[:n] for c in (0, 1)])
d_ = np.ones(N + SR * 6)
for a in duck: i = int(a * SR); q_ = np.arange(int(.22 * SR)) / SR; d_[i:i + len(q_)] = np.minimum(d_[i:i + len(q_)], .62 + .38 * q_ / .22)
x = (fx + mu * .95 + rv * .5)[:, :N]; t = np.arange(N) / SR; x *= 1 - np.clip((t - E['bottom'] - .15) / .35, 0, 1) * (t < E['spark'] - .02); x = np.stack([x[c] - .75 * band(x[c], 1, 95) for c in (0, 1)]); x *= np.clip((D - t) / .5, 0, 1) ** .7
g = np.maximum.reduceat(np.abs(x).max(0), np.arange(0, N, 480)); g = np.convolve(np.pad(g, 12, 'edge'), np.ones(25) / 25, 'valid'); th = np.percentile(g, 90) * .8; c = np.where(g > th, (th / np.maximum(g, 1e-9)) ** .4, 1); x *= np.interp(np.arange(N), np.arange(len(c)) * 480, c)
x = np.tanh(x / np.abs(x).max() * 1.5) / np.tanh(1.5) * .9
w = wave.open(H + '/out/sound_raw.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T * 32767).astype('<i2').tobytes()); w.close()
for a in np.arange(0, 40, 1.5) if '-q' in sys.argv else np.arange(0, D, 2.): s_ = x[:, int(a * SR):int(min(D, a + (1.5 if '-q' in sys.argv else 2)) * SR)]; hp = band(s_[0], 180, 9000); print(f'{a:4.0f}s  rms {20 * np.log10(np.sqrt((s_ ** 2).mean()) + 1e-9):6.1f}  above 180 Hz {20 * np.log10(np.sqrt((hp ** 2).mean()) + 1e-9):6.1f}  peak {np.abs(s_).max():.2f}')
