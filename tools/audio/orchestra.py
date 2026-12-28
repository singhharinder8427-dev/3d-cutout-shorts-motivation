"""The small orchestra and the mixing desk for films without a voice (first made for Keep It Lit). All sound is made by code.
    from orchestra import *; M = Mix(seconds); M.fx(sound, at, db, pan, reverb); M.mu(...); M.duck(at); M.master('out/sound_raw.wav', quiet=[[from, to]])"""
import os, sys, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import sfxlib as L
from sfxlib import SR, T, noise, norm, band, fade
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
def choir(m, d, a=.6, r=.5):
    t = T(d); x = 0
    for c in (-.12, -.05, .03, .11): x = x + sum(np.sin(2 * np.pi * hz(m + c + .12 * np.sin(2 * np.pi * (4.3 + c) * t[::1])) * k * t + k * c * 40) * w for k, w in ((1, 1), (2, .55), (3, .5), (4, .22), (5, .10)))
    return norm(x + .25 * band(noise(d), 700, 3200) * .15) * np.minimum(1, t / a) ** 1.3 * np.clip((d - t) / r, 0, 1)
class Mix:
    def __init__(s, D): s.D = D; s.N = int(SR * D); s.a, s.b, s.w = (np.zeros((2, s.N + SR * 6)) for _ in 'xyz'); s.d = []
    def _put(s, bus, x, at, db, pan, rev):
        x = np.asarray(x) * 10 ** (db / 20); i = int(SR * max(0, at)); j = min(bus.shape[1], i + len(x)); x = x[:j - i]; a = (pan + 1) * np.pi / 4; st = np.stack([x * np.cos(a), x * np.sin(a)]) * 1.2; bus[:, i:j] += st
        if rev: s.w[:, i:j] += st * rev
    def fx(s, x, at, db=0, pan=0., rev=0.): s._put(s.a, x, at, db, pan, rev)
    def mu(s, x, at, db=0, pan=0., rev=0.): s._put(s.b, x, at, db, pan, rev)
    def duck(s, at): s.d.append(at)
    def cut(s, a, b, k=0.):                                   # the music is cut (k = what stays) between a and b, with a very short fade
        t = np.arange(s.b.shape[1]) / SR; g = 1 - (1 - k) * np.clip((t - a) / .03, 0, 1) * np.clip((b - t) / .03, 0, 1); s.b *= g
    def master(s, path, quiet=(), end=.5, show=2.):
        ir = np.stack([band(noise(2.2), 200, 5200) * np.exp(-T(2.2) / .5) for _ in 'LR']); n = s.b.shape[1]; m = n + ir.shape[1]; N, D = s.N, s.D
        rv = np.stack([np.fft.irfft(np.fft.rfft(s.w[c], m) * np.fft.rfft(ir[c] / np.sqrt((ir[c] ** 2).sum()), m), m)[:n] for c in (0, 1)]); d = np.ones(n)
        for a in s.d: i = int(a * SR); q = np.arange(int(.22 * SR)) / SR; d[i:i + len(q)] = np.minimum(d[i:i + len(q)], .62 + .38 * q / .22)
        x = (s.a + s.b * d * .95 + rv * .5)[:, :N]; t = np.arange(N) / SR
        for a, b in quiet: x *= 1 - np.clip((t - a + .3) / .3, 0, 1) * (t < b)
        x = np.stack([x[c] - .75 * band(x[c], 1, 95) for c in (0, 1)]); x *= np.clip((D - t) / end, 0, 1) ** .7
        g = np.maximum.reduceat(np.abs(x).max(0), np.arange(0, N, 480)); g = np.convolve(np.pad(g, 12, 'edge'), np.ones(25) / 25, 'valid'); th = np.percentile(g, 90) * .8; c = np.where(g > th, (th / np.maximum(g, 1e-9)) ** .4, 1); x *= np.interp(np.arange(N), np.arange(len(c)) * 480, c)
        x = np.tanh(x / np.abs(x).max() * 1.5) / np.tanh(1.5) * .9
        w = wave.open(path, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T * 32767).astype('<i2').tobytes()); w.close()
        for a in np.arange(0, D, show):
            q = x[:, int(a * SR):int(min(D, a + show) * SR)]; h = band(q[0], 180, 9000); print(f'{a:5.1f}s  rms {20 * np.log10(np.sqrt((q ** 2).mean()) + 1e-9):6.1f}  above 180 Hz {20 * np.log10(np.sqrt((h ** 2).mean()) + 1e-9):6.1f}  peak {np.abs(q).max():.2f}')
