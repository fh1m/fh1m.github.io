"""The score for "I was sure". It reads the same beat map as the picture, so every line through a sentence lands on a drum. Made of sums: no samples. python3 score.py -> public/score.wav"""
import json, sys, numpy as np, kit
from kit import *
M = json.load(open("beats.json")); kit.start(M["bpm"], M["beats"], .0001, seed=53); B, N, END, rng, mix = kit.B, kit.N, kit.END, kit.rng, kit.mix; body = np.zeros((N, 2), np.float32); q = lambda x: np.arange(len(x)) / SR / B
def ping(m, s=1.6, soft=1.): t = T(s); f = hz(m); return sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (2.6 + 2.2 * i) * soft) / (i + 1) ** 1.3 for i, k in enumerate((1, 2.0, 3.01, 4.2)))
def slash(s=.34): n = noise(s); return (n - lp(n, np.linspace(6500, 900, len(n)))) * np.exp(-T(s) * 9)
def wrong(m=38): x = saw(m, .42, .012) + .6 * saw(m + 1, .42, .012); return lp(x.astype(np.float32), 900 * np.exp(-T(.42)[: len(x)] * 7) + 120) * np.exp(-T(.42)[: len(x)] * 6)
def strike(b, g=1.): put(kick(), b, .85 * g); put(snare(), b, .4 * g); put(slash(), b, .34 * g, .25); put(wrong(), b, .34 * g, -.15)
# before anything: one low breath and a clock
put(boom(), 2, .55); put(piano(57, 5), 2, .2); put(piano(64, 5), 2.02, .12)
for b in np.arange(4, 40, 1): put(hat(.008), b, .055, .35 if b % 2 else -.35)
# tiptoe: a plucked bass that thinks it's getting away with something
walk = [45, 48, 52, 51, 50, 48, 47, 44]
for i, b in enumerate(np.arange(8, 40, 1)):
    if any(s["strike"] <= b < s["strike"] + .9 for s in M["slow"]): continue
    put(pluck(walk[i % 8] - 12, .5), b, .2, -.15); put(pluck(walk[i % 8], .3), b + .5, .055, .25)
sure, truth = [(69, 72), (67, 71), (72, 76), (69, 74), (71, 74), (72, 77), (74, 79)], [(65, 69, 72), (64, 67, 72), (62, 65, 69), (60, 64, 69), (62, 67, 71), (65, 69, 74), (64, 68, 71)]
for i, s in enumerate(M["slow"]):
    for j, (_, b) in enumerate(s["say"]): put(piano(sure[i][0] + 2 * j, 2.5), b, .13, -.25); put(piano(sure[i][1] + 2 * j, 2.5), b + .25, .11, .2)
    strike(s["strike"], .8 if i < 3 else .95)
    for j, (_, b) in enumerate(s["found"]):
        for k, m in enumerate(truth[i]): put(ping(m + 12 * (j > 0), 2.2, .9), b + k * .05, .085, (k - 1) * .4)
        put(piano(truth[i][0] - 12, 3), b, .12)
# the build: he's getting nervous
for b in np.arange(40, 56, 1): put(kick(.8), b, .42 + .35 * (b - 40) / 16)
for b in np.arange(40, 56, .5): put(hat(.022), b + .25, .05 + .09 * (b - 40) / 16, .3)
for b in np.arange(48, 55.5, .5): put(snare(), b, .05 + .16 * (b - 48) / 8)
for b in np.arange(54, 55.75, .125): put(snare(), b, .08 + .2 * (b - 54) / 2)
d = saw(33, 16 * B, .006) + saw(45, 16 * B, .009); put(lp(d.astype(np.float32), 70 * 2 ** np.linspace(0, 5.2, len(d))) * np.linspace(.12, .9, len(d)) ** 1.5 * env(len(d), .3, .04), 40, .24)
n = noise(8 * B); put((n - lp(n, np.linspace(600, 11000, len(n)))) * np.linspace(0, 1, len(n)) ** 2.8, 47.75, .3)
# the drop: one wrong idea every two beats, struck on the snare
put(boom(), 56, 1.); s = noise(2.4); put((s - lp(s, 1600.)) * np.exp(-T(2.4) * 2.4), 56, .32)
roots, chords = [33, 29, 36, 31], [(57, 60, 64, 71), (57, 60, 65, 69), (55, 60, 64, 71), (55, 59, 62, 69)]; tune = [76, 72, 69, 72, 74, 76, 79, 76, 77, 72, 69, 72, 76, 74, 71, 67]
for i in range(8):
    b0, R, lvl = 56 + 4 * i, roots[i % 4], int(i >= 4)
    for k in range(4): put(kick(), b0 + k, .92); a = at(b0 + k); m = int(.23 * SR); e = min(N, a + m); kit.duck[a:e] = np.minimum(kit.duck[a:e], np.linspace(.25, 1, e - a))
    for k in (1, 3): put(snare(), b0 + k, .5); put(slash(), b0 + k, .3, .3 * (-1) ** (i + (k > 1))); put(wrong(R + 5), b0 + k, .16)
    for k in np.arange(.5, 4, 1): put(hat(.05), b0 + k, .16, .3)
    if lvl: [put(hat(.016), b0 + k, .085, -.4) for k in np.arange(0, 4, .25)]
    for k in np.arange(0, 4, .25): x = saw(R + (12 if int(k * 4) % 4 == 2 else 0), .25 * B); put(lp(x.astype(np.float32), 280 + 1200 * np.exp(-T(.25 * B)[: len(x)] * 14)) * env(len(x), .004, .02), b0 + k, .42, 0, body)
    m = 4 * B; pad = sum(saw(c, m, .009) for c in chords[i % 4]) / 4; put(lp(pad.astype(np.float32), 1000. + 1100 * lvl) * env(len(pad), .02, .08), b0, .46, -.35, body); put(lp(np.roll(pad, 311).astype(np.float32), 1000. + 1100 * lvl) * env(len(pad), .02, .08), b0, .46, .35, body)
    for j in range(8): put(pluck(tune[(i * 8 + j) % 16] + (12 if lvl and j % 2 else 0), .4), b0 + j * .5, .12 + .03 * lvl, .5 * (-1) ** j)
# every other line on the wall, all at once, falling
strike(88, 1.); put(boom(), 88, .8)
for k in range(30): b = 88 + 3 * k / 30; put(pluck([88, 86, 84, 81, 79, 76, 74, 72, 69, 67][k % 10] - 12 * (k // 10) + 12, .3), b, .12, .7 * np.sin(k)); put(slash(.12), b, .07 + .05 * k / 30, -.7 * np.sin(k))
put(boom(), 89, .7); [put(ping(m, 3, .5), 89, .1, p) for m, p in ((57, -.4), (64, .1), (69, .4))]
# and it keeps climbing until somebody pulls the plug
for m, p in ((45, 0), (57, -.5), (60, .5), (64, -.25), (69, .25), (76, 0)): x = saw(m, 4 * B, .011); put(lp(x.astype(np.float32), 300 * 2 ** np.linspace(0, 4.6, len(x))) * np.linspace(.25, 1, len(x)) ** 1.6 * env(len(x), .05, .004), 88, .17, p)
n = noise(4 * B); put((n - lp(n, np.linspace(900, 12000, len(n)))) * np.linspace(0, 1, len(n)) ** 2.2 * env(len(n), .05, .004), 88, .34)
for b in np.arange(89, 90.9, .5): put(kick(), b, .6)
for b in np.arange(90, 91.95, .125): put(snare(), b, .1 + .3 * (b - 90) / 2, .2 * np.sin(b * 40)); put(kick(.6), b, .16 + .3 * (b - 90) / 2)
body *= kit.duck[:, None]; mix += body; c = at(M["wall"]["out"]); f = int(.03 * SR); mix[c - f:c] *= np.linspace(1, 0, f)[:, None]; mix[c:] = 0  # and stop
# nobody says anything
put(piano(69, 4), 93, .2); put(piano(72, 4), 93.25, .13); put(kick(.7), 95.5, .55); put(slash(.4), 95.5, .3)
for k, (m, g) in enumerate(((48, .2), (55, .16), (60, .16), (64, .16), (67, .13), (74, .12))): put(piano(m, 6.5), 96.5 + .035 * k, g, (k - 2.5) * .16)
put(boom(), 96.5, .3); put(ping(84, 2.5, .8), 100, .11, -.3); put(ping(88, 2.5, .8), 100.5, .09, .3); put(ping(91, 1.2, 2), 102, .05); put(ping(91, 1.2, 2), 102.2, .035)
save(room(mix), "public/score.wav", .8)
