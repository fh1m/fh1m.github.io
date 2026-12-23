/** A decision tree grown in this tab on two moons, 10 % of them mislabelled. Depth is the only knob, and it is enough to go wrong. */
import { canvas, slider, readout, C } from "./ui";
type P = [number, number, number]; type T = { c: number } | { f: 0 | 1; t: number; l: T; r: T };
const gini = (a: number, n: number) => n ? 1 - (a / n) ** 2 - (1 - a / n) ** 2 : 0;
function grow(ps: P[], d: number): T {
  const ones = ps.reduce((s, p) => s + p[2], 0), leaf = { c: +(ones * 2 >= ps.length) }; if (!d || !ones || ones === ps.length || ps.length < 2) return leaf; let best = 1e9, f: 0 | 1 = 0, t = 0;
  for (const k of [0, 1] as const) { const s = [...ps].sort((a, b) => a[k] - b[k]); let a = 0; for (let i = 1; i < s.length; i++) { a += s[i - 1][2]; if (s[i][k] === s[i - 1][k]) continue; const g = i * gini(a, i) + (s.length - i) * gini(ones - a, s.length - i); if (g < best) { best = g; f = k; t = (s[i][k] + s[i - 1][k]) / 2; } } }
  if (best === 1e9) return leaf; return { f, t, l: grow(ps.filter((p) => p[f] < t), d - 1), r: grow(ps.filter((p) => p[f] >= t), d - 1) };
}
const ask = (t: T, x: number, y: number): number => { while ("f" in t) t = (t.f ? y : x) < t.t ? t.l : t.r; return t.c; }, leaves = (t: T): number => "f" in t ? leaves(t.l) + leaves(t.r) : 1;
export function mount(el: HTMLElement) {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, g = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.283 * rnd());
  const all: P[] = Array.from({ length: 480 }, (_, i) => { const a = rnd() * Math.PI, k = i % 2; return [(k ? 1 - Math.cos(a) : Math.cos(a)) + g() * .17, (k ? .5 - Math.sin(a) : Math.sin(a)) + g() * .17, rnd() < .1 ? 1 - k : k]; }), train = all.slice(0, 240), test = all.slice(240);
  const cv = canvas(el, .5, "Points of two kinds and the boxes a decision tree draws round them"), say = readout(el); let depth = 2;
  const draw = () => {
    const { ctx, w, h } = cv, t = grow(train, depth), X = (x: number) => (x + 1.45) / 3.9 * w, Y = (y: number) => h - (y + 1.05) / 2.6 * h, n = 5; ctx.clearRect(0, 0, w, h);
    for (let x = 0; x < w; x += n) for (let y = 0; y < h; y += n) { const mine = ask(t, (x + n / 2) / w * 3.9 - 1.45, (h - y - n / 2) / h * 2.6 - 1.05) ; ctx.fillStyle = mine ? C.medium : "#131b26"; ctx.globalAlpha = mine ? .3 : 1; ctx.fillRect(x, y, n, n); } ctx.globalAlpha = 1;
    for (const [x, y, k] of train) { ctx.fillStyle = k ? C.medium : "#e9eff7"; ctx.beginPath(); ctx.arc(X(x), Y(y), 3.2, 0, 7); ctx.fill(); }
    const score = (ps: P[]) => ps.filter((p) => ask(t, p[0], p[1]) === p[2]).length / ps.length * 100, a = score(train), b = score(test);
    say(`Points it learned from: <b>${a.toFixed(0)}% right</b>. Points it has never seen: <b>${b.toFixed(0)}%</b>. ${leaves(t)} boxes.${a - b > 9 ? " It’s memorising now. One in ten of these labels is wrong, and it learned those too." : ""}`);
  };
  slider(el, { label: "How many questions it may ask in a row", min: 1, max: 14, step: 1, value: depth, id: "tr-d" }, (v) => { depth = v; draw(); }); cv.onResize(draw); draw();
}
