/** Which way did I go? The dots are made up. "As I wrote it" adds each step the wrong way round, as Ekchokh's visual odometry did until December 2026, and "Fixed" doesn't. */
import { canvas, buttons, readout, tone } from "./ui";
type P = [number, number, number];
export function mount(el: HTMLElement) {
  const tall = el.clientWidth < 560, cv = canvas(el, tall ? .9 : .52, "A camera walking among dots, seen from above, with the path it took and the path it believes it took"), c = cv.ctx, say = readout(el), dots = Array.from({ length: 260 }, (_, i) => { const a = Math.sin(i * 127.1) * 43758.5, b = Math.sin(i * 311.7) * 24634.6; return [(a - Math.floor(a) - .5) * 44, (b - Math.floor(b) - .5) * 30]; });
  let fixed = false, me: P = [0, 0, 0], it: P = [0, 0, 0], path: P[] = [me], idea: P[] = [it], raf = 0; const want: ["f" | "l" | "r", number][] = [];
  const add = ([x, y, a]: P, [d, t]: number[]): P => [x + Math.sin(a) * d, y + Math.cos(a) * d, a + t], back = ([x, y, a]: P, [d, t]: number[]): P => { const b = a - t; return [x - Math.sin(b) * d, y - Math.cos(b) * d, b]; };
  const step = (k: "f" | "l" | "r", q: number) => { const m = k === "f" ? [q * 1.5, 0] : [0, (k === "l" ? -1 : 1) * q * .5]; me = add(me, m); it = fixed ? add(it, [m[0] * 1.1, m[1]]) : back(it, [m[0] * 1.1, m[1]]); };
  const draw = () => {
    const { w, h } = cv, pts = [...path, me, ...idea, it], span = Math.max(9, ...pts.map((p) => Math.max(Math.abs(p[0]) * (h / w) , Math.abs(p[1]))) ) * 1.18, k = h / 2 / span, X = (p: number[]) => w / 2 + p[0] * k, Y = (p: number[]) => h / 2 - p[1] * k; c.clearRect(0, 0, w, h);
    const cone = (p: P, col: string, a: number) => { c.save(); c.translate(X(p), Y(p)); c.rotate(p[2]); c.fillStyle = col; c.globalAlpha = a; c.beginPath(); c.moveTo(0, 0); c.lineTo(-h * .16, -h * .3); c.lineTo(h * .16, -h * .3); c.fill(); c.globalAlpha = 1; c.beginPath(); c.moveTo(0, -13); c.lineTo(9, 9); c.lineTo(-9, 9); c.fill(); c.restore(); };
    c.fillStyle = "#4b6074"; for (const d of dots) { c.beginPath(); c.arc(X(d), Y(d), 2.2, 0, 7); c.fill(); }
    const line = (p: P[], e: P, col: string, lw: number) => { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = "round"; c.beginPath(); [...p, e].forEach((q) => c.lineTo(X(q), Y(q))); c.stroke(); }, col = fixed ? tone.ink : "#ff7485";
    line(path, me, "#fff", 5); line(idea, it, col, 3); cone(it, col, .13); cone(me, "#fff", .12); const fs = Math.max(13, Math.min(16, w / 46)); c.font = `600 ${fs}px Archivo, sans-serif`; c.textBaseline = "middle"; c.textAlign = "left"; c.fillStyle = "#fff"; c.fillText("where it is", 14, h - fs * 2.6); c.fillStyle = col; c.fillText("where it thinks it is", 14, h - fs * 1.1);
  };
  const tell = () => { const far = Math.hypot(me[0] - it[0], me[1] - it[1]); say(path.length < 2 ? `<b>${fixed ? "Fixed." : "As I wrote it."}</b> Take a step forwards.` : fixed ? `<b>${far.toFixed(1)} m out.</b> Right direction, a bit too keen. It drifts, because it only ever adds up its own steps.` : `<b>${far.toFixed(1)} m out, and going the other way.</b> It measured every step perfectly, and wrote down what the <i>world</i> did.`); };
  const loop = () => { raf = 0; const w0 = want[0]; if (!w0) { path.push(me); idea.push(it); tell(); return; } const q = Math.min(w0[1], .07); step(w0[0], q); w0[1] -= q; if (w0[1] <= 1e-6) { want.shift(); path.push(me); idea.push(it); tell(); } draw(); if (want.length) raf = requestAnimationFrame(loop); };
  const press = (k: "f" | "l" | "r") => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) { step(k, 1); path.push(me); idea.push(it); tell(); draw(); return; } if (want.length > 5) return; want.push([k, 1]); if (!raf) raf = requestAnimationFrame(loop); };
  const reset = () => { want.length = 0; me = it = [0, 0, 0]; path = [me]; idea = [it]; tell(); draw(); };
  buttons(el, [{ label: "Turn left", on: () => press("l") }, { label: "Forwards", on: () => press("f") }, { label: "Turn right", on: () => press("r") }, { label: "Start again", on: reset }], "Walk");
  buttons(el, [{ label: "As I wrote it", pressed: true, on: () => { fixed = false; reset(); } }, { label: "Fixed", pressed: false, on: () => { fixed = true; reset(); } }], "Which version");
  tell(); draw(); cv.onResize(draw);
}
