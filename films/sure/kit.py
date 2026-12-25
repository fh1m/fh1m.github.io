"""Sounds made from sums, shared by the scores. No samples."""
import numpy as np, wave
SR = 48000
def start(bpm, beats, tail=1.5, seed=18):
    global BPM, B, END, N, rng, mix, duck
    BPM = bpm; B = 60 / BPM; END = beats * B + tail; N = int(END * SR); rng = np.random.default_rng(seed); mix = np.zeros((N, 2), np.float32); duck = np.ones(N, np.float32)
at = lambda b: int(b * B * SR); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def lp(x, fc):  # one-pole, twice, with a moving cutoff
    fc = np.broadcast_to(fc, x.shape); a = 1 - np.exp(-2 * np.pi * np.clip(fc, 5, 20000) / SR); y = np.empty_like(x)
    for _ in range(2):
        s = 0.0; xs, al, out = x.tolist(), a.tolist(), []
        for v, k in zip(xs, al): s += k * (v - s); out.append(s)
        y = np.array(out, np.float32); x = y
    return y
def put(x, b, g=1., pan=0., bus=None):
    i = at(b); x = x[: max(0, N - i)]; L, R = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414; t = mix if bus is None else bus; t[i:i + len(x), 0] += x * g * L; t[i:i + len(x), 1] += x * g * R
T = lambda s: np.arange(int(s * SR), dtype=np.float32) / SR
def kick(deep=1.): t = T(.55); return (np.sin(2 * np.pi * (46 * t + 26 * (1 - np.exp(-t * 28)) / 5.2)) * np.exp(-t * 7.5) * deep + .25 * np.exp(-t * 260) * rng.standard_normal(len(t)).astype(np.float32))
def boom(): t = T(4.2); return np.sin(2 * np.pi * (33 * t + 30 * (1 - np.exp(-t * 5)) / 5)) * np.exp(-t * 1.05)
def noise(s): return rng.standard_normal(int(s * SR)).astype(np.float32)
def snare(): t = T(.4); n = noise(.4); return (n - lp(n, 1500.)) * np.exp(-t * 15) * .5 + np.sin(2 * np.pi * 185 * t) * np.exp(-t * 26) * .5
def hat(s=.05): t = T(s * 4); n = noise(s * 4); return (n - lp(n, 7000.)) * np.exp(-t / s * 1.3)
def pluck(m, s=.5, br=2600): t = T(s); f = hz(m); x = sum(np.sin(2 * np.pi * f * k * t) / k * np.exp(-t * (5 + 3.2 * k)) for k in (1, 2, 3, 4, 5)); return x
def saw(m, s, det=.007): t = T(s); f = hz(m); return sum((((f * d * t + p) % 1) * 2 - 1) for d, p in ((1, .0), (1 + det, .31), (1 - det, .67))) / 3
def env(n, a=.01, r=.05): e = np.ones(n, np.float32); i, j = int(a * SR), int(r * SR); e[:i] = np.linspace(0, 1, i); e[-j:] *= np.linspace(1, 0, j); return e
def piano(m, s=5.): t = T(s); f = hz(m); return sum(np.sin(2 * np.pi * f * k * (1 + .0004 * k * k) * t) * np.exp(-t * (.75 + .55 * k)) / k ** 1.5 for k in range(1, 8)) * env(len(t), .004, .4)

def room(x, wetness=1.0):
    wet = np.zeros_like(x)
    for ms, g, sw in ((31, .20, 0), (47, .17, 1), (73, .14, 0), (109, .11, 1), (163, .085, 0), (241, .06, 1), (353, .042, 0)): q = int(ms * SR / 1000); wet[q:] += x[:-q, ::-1 if sw else 1] * g * wetness
    return x + wet
def save(x, path, fade=1.2):
    x = np.tanh(x / np.percentile(np.abs(x), 99.7) * .92); f = np.ones(len(x)); f[-int(fade * SR):] = np.linspace(1, 0, int(fade * SR)); x = x * f[:, None] * .92
    with wave.open(path, "wb") as o: o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((x * 32767).astype("<i2").tobytes())
