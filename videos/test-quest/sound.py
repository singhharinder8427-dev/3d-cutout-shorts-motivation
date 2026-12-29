"""Sound of the quest test: python3 sound.py -> out/sound_raw.wav. All made by code. A wide, bright theme in D; everything stops for the leap."""
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../tools/audio')); from orchestra import *
js = f"import('{H}/motion.js').then(M=>{{const e={{dur:M.DUR,steps:[]}};for(const[k,t]of Object.entries(M.E))e[k]=M.film(t);let w=[null,null];for(let i=0;i<3.4*120;i++)for(const o of[0,1]){{const t=i/120,c=Math.floor((M.X(t)/.8+.35-o)/2);if(w[o]!==null&&c!==w[o])e.steps.push(M.film(t));w[o]=c}}console.log(JSON.stringify(e))}})"
E = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout); D = E['dur']; M = Mix(D); fx, mu = M.fx, M.mu; rng = np.random.default_rng(4)
def horn(m, d, a=.09):                                    # a soft brass-like voice that carries the tune
    t = T(d); f = hz(m) * (1 + .003 * np.sin(2 * np.pi * 5.1 * t) * np.clip(t / .5, 0, 1)); ph = 2 * np.pi * np.cumsum(f) / SR; x = sum(np.sin(k * ph) / k ** 1.15 * np.minimum(1, t / (a * (1 + .25 * k))) for k in range(1, 10)); return norm(x) * np.minimum(1, t / a) * np.clip((d - t) / .22, 0, 1)
def tom(p=70): t = T(.7); return norm(np.sin(2 * np.pi * np.cumsum(p + 60 * np.exp(-t / .03)) / SR) * np.exp(-t / .22) + .25 * band(noise(.7), 200, 2500) * np.exp(-t / .02))
lp, ld = E['leap'], E['land']; Q = .24
# the chase: drums and a string figure that climbs, the storm grows over it
t = 0.; n = 0; seq = [62, 69, 74, 69, 62, 70, 74, 70, 60, 69, 72, 69, 60, 67, 72, 67]
while t < lp - .1:
    k = t / lp; mu(strings(seq[n % 16], .3, .02, .1), t, -12 + 5 * k, .3 * (-1) ** n, .35); mu(pizz(seq[n % 16] + 12, .35), t, -16 + 4 * k, -.3 * (-1) ** n, .4)
    if n % 4 == 0: mu(tom(62), t, -7 + 4 * k, 0, .3)
    if n % 8 in (3, 6) or (k > .55 and n % 2): mu(tom(88), t, -12 + 5 * k, .2, .3)
    if n % 16 == 0 or n % 16 == 8: mu(bass(50 if n % 16 == 0 else 48, 1.6), t, -13)
    t += Q; n += 1
for m in (50, 57, 62, 65): mu(choir(m, lp, 2.6, .12), .1, -17, (m % 5 - 2) * .2, .5)
mu(L.riser({'dur': 1.6}), lp - 1.6, -12, 0, .2); fx(L.wind({'dur': lp + .3}), 0, -11, -.5, .2); fx(L.wind({'dur': lp - .5}), .7, -4, .1, .2); fx(L.rumble({'dur': lp - .4}), .5, -11, -.3); fx(L.gasp({}), E['look'] + .1, -15)
for i in range(16): fx(L.rustle({'dur': .3}), 1.3 + .13 * i, -17 + 3 * np.sin(i), .7 * np.sin(i * 2.1), .1)
for i in range(5): mu(bellp(93 - 2 * i, 1.0), 1.75 + .28 * i, -19, .4, .7)
# the leap: nothing but air
fx(L.whoosh({'dur': .7, 'lo': 250, 'hi': 5000}), lp - .03, -6, 0, .3); mu(bellp(86, 2.), lp + .06, -14, 0, 1.)
# the slide: the tune opens up
fx(L.thud({'pitch': 72}), ld, -2, 0, .2); fx(L.impact({'dur': 1.4}), ld, -4, 0, .4); fx(L.boom({}), ld, -6, 0, .3)
n_ = int(SR * (E['stop'] - ld + .5)); x = band(noise(n_ / SR), 700, 9000)[:n_]; tt = np.arange(len(x)) / SR; env_ = np.clip(tt / .15, 0, 1) * np.clip((n_ / SR - tt) / 1.6, 0, 1) * (.75 + .25 * np.sin(2 * np.pi * 1.7 * tt)); fx(norm(x * env_), ld, -9, -.1, .15)
B = .56; ch = [(50, 57, 62, 66, 69), (46, 53, 62, 65, 70), (43, 55, 62, 67, 71), (45, 57, 61, 64, 69), (50, 57, 62, 66, 69)]
for i, c in enumerate(ch):
    a = ld + i * 2 * B; last = i == len(ch) - 1; d = (D - a + .2) if last else 2 * B + .15
    if a > D - .3: break
    soft = 0 if i < 3 else -4 if i == 3 else -8
    for j, m in enumerate(c): mu(strings(m, d, .05 if i == 0 else .12, .3), a, -11 + soft, (j - 2) * .25, .5); mu(choir(m + 12, d, .1, .4), a, -16 + soft, (2 - j) * .25, .6)
    mu(bass(c[0] - 12 if c[0] > 45 else c[0], d), a, -11 + soft); mu(piano(c[0], 3), a, -9 + soft, 0, .5)
    for k in range(8):
        if a + k * B / 4 < D - .5: mu(piano([c[1], c[2], c[3], c[4], c[2] + 12, c[4], c[3], c[2]][k] + 12, 1.8), a + k * B / 4, -15 + soft, .4 * np.sin(k), .6)
    if i < 3:
        for k, v in ((0, 0), (1.5, -4), (2, -2), (3, -5), (3.5, -4)): mu(tom(64 if k in (0, 2) else 90), a + k * B / 2, -5 + v, .15 * (-1) ** int(k), .3)
for k, (m, l) in enumerate(((74, 1), (81, 1.5), (79, .5), (78, 1), (74, 1), (77, 1), (82, 1), (81, .5), (79, 1.5), (83, 1), (81, 2.4))):
    s = sum(q for _, q in ((74, 1), (81, 1.5), (79, .5), (78, 1), (74, 1), (77, 1), (82, 1), (81, .5), (79, 1.5), (83, 1), (81, 2.4))[:k]) * B / 1.6 * .8
    if ld + s < D - .5: mu(horn(m - 12 if m > 90 else m, min(l * B / 1.6 * .8 + .12, D - ld - s)), ld + s, -8 if s < 3 else -13, .05, .55)
fx(L.wind({'dur': D - E['out'] + .3}), E['out'] - .3, -21, .3, .2)
for i in range(4): mu(bellp((86, 90, 93, 98)[i], 2.2), E['stop'] + .3 + .22 * i, -17, .5 * np.sin(i * 2), .9)
fx(L.breath({}), E['stop'] + .35, -14)
for a in E['steps']: fx(L.snow_steps({'n': 1}), a, -13, 0, .1)
M.cut(lp + .02, ld - .01, .12)
M.master(H + '/out/sound_raw.wav', end=.8)
