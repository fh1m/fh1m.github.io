/**
 * Thirteen versions of one steering program, 9 to 11 November 2025. The line counts are the files' own. The three numbers are too, and they're
 * the same in every one: kp 0.1, ki 0.01, kd 0.05, on an error in pixels. The boat is made up, and it's the one in github.com/fh1m/thirteen-ways.
 */
import { canvas, slider, buttons, readout, tone } from "./ui";
const LINES = [578, 681, 1397, 1029, 1167, 1172, 1803, 1316, 1952, 1821, 2247, 2319, 2550];
const NEW = ["Finds the thing, turns towards it.", "Remembers what it looks like.", "Remembers what it looked like <i>over time</i>.", "The same, but quick enough to use.", "Works out how far away it is.", "Neater graphs.", "More graphs.", "A better idea of distance.", "A second camera, looking down.", "Tidier with two cameras.", "A way of seeing with no neural network. A bigger panel for the graphs.", "Smoother graphs.", "Blends both cameras’ opinions with quaternions."];
const PX = 11, TURN = 60, DRAG = 1.2, FPS = 30, N = 360;
/** The controller as written in all thirteen files, on a boat that sees a tenth of a second late. */
function run([kp, ki, kd]: number[], scale: number) {
  let at = 0, sp = 0, i = 0, was = 0; const seen = [0, 0, 0, 0], a: number[] = [], p: number[] = [];
  for (let n = 0; n < N; n++) { seen.shift(); seen.push(at); const e = (20 - seen[0]) * PX * scale; i = Math.max(-20, Math.min(20, i + e / FPS)); const u = Math.max(-1, Math.min(1, kp * e + ki * i + kd * (e - was) * FPS)); was = e; for (let k = 0; k < 10; k++) { sp += (u * TURN - DRAG * sp) / FPS / 10; at += sp / FPS / 10; } a.push(at); p.push(u); }
  return { a, p, flat: p.filter((x) => Math.abs(x) > .99).length / N, flips: p.map((x) => (Math.abs(x) < .05 ? 0 : Math.sign(x))).filter((x, k, s) => k && x !== s[k - 1]).length };
}
export function mount(el: HTMLElement) {
  const OLD = run([.1, .01, .05], 1), FIX = run([2.2, .02, 1.5], 1 / 320), tall = el.clientWidth < 560, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = canvas(el, tall ? 1.1 : .56, "A boat turning to face a buoy, with a graph of what its thruster was told, and thirteen bars showing how long each version of the program was"), c = cv.ctx, say = readout(el);
  let v = 0, fixed = false, n = still ? N - 1 : 0, raf = 0, last = 0, seen = false;
  const draw = () => {
    const { w, h } = cv, R = fixed ? FIX : OLD, k = Math.min(N - 1, Math.floor(n)), fs = Math.max(12.5, Math.min(15, w / 50)), col = fixed ? tone.ink : "#ff7485", bw = tall ? w : w * .44, bh = tall ? h * .46 : h * .72; c.clearRect(0, 0, w, h); c.textBaseline = "middle"; c.font = `500 ${fs}px Archivo, sans-serif`;
    const cx = bw * .5, cy = bh * (tall ? .84 : .93), r = bh * (tall ? .66 : .74), dir = (d: number) => ((d - 90 - 10) * Math.PI) / 180, b = dir(20); c.strokeStyle = "#35495c"; c.lineWidth = 2; c.setLineDash([4, 8]); c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(b) * r, cy + Math.sin(b) * r); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#ffd166"; c.beginPath(); c.arc(cx + Math.cos(b) * r, cy + Math.sin(b) * r, 11, 0, 7); c.fill();
    const a = dir(R.a[k]), u = R.p[k]; c.fillStyle = col; c.globalAlpha = .13; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, a - .5, a + .5); c.fill(); c.globalAlpha = 1; c.save(); c.translate(cx, cy); c.rotate(a + Math.PI / 2); const L = Math.min(62, bh * .3); c.fillStyle = "#dcecfb"; c.beginPath(); c.moveTo(0, -L); c.quadraticCurveTo(L * .42, -L * .2, L * .3, L * .32); c.lineTo(-L * .3, L * .32); c.quadraticCurveTo(-L * .42, -L * .2, 0, -L); c.fill(); c.fillStyle = col; const push = u * L * .95; c.fillRect(Math.min(0, -push), L * .36, Math.abs(push), 9); c.restore();
    const gx = tall ? 12 : bw + 10, gw = w - gx - 12, gy = tall ? bh + 30 : 34, gh = tall ? h * .2 : h * .46; c.fillStyle = "#9db4c9"; c.textAlign = "left"; c.fillText("What the thruster’s told", gx, gy - 18); c.strokeStyle = "#2b3d4e"; c.lineWidth = 1.5; for (const f of [0, .5, 1]) { c.beginPath(); c.moveTo(gx, gy + gh * f); c.lineTo(gx + gw, gy + gh * f); c.stroke(); }
    c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath(); for (let i = 0; i <= k; i++) c.lineTo(gx + (i / (N - 1)) * gw, gy + gh * (.5 - R.p[i] * .5)); c.stroke();
    const y0 = h - 24, mh = tall ? h * .15 : h * .2, st = (w - 16) / 13; LINES.forEach((l, i) => { const x = 8 + i * st, z = (l / 2550) * mh; c.fillStyle = i === v ? tone.main : "#2a3b4c"; c.beginPath(); c.roundRect(x + 2, y0 - z, st - 4, z, 4); c.fill(); c.fillStyle = i === v ? "#fff" : "#8fa5b9"; c.textAlign = "center"; c.fillText(String(i + 1), x + st / 2, h - 9); });
  };
  const tell = () => say(fixed ? `<b>Same program, three new numbers.</b> Flat out ${(FIX.flat * 100).toFixed(1)} % of the time, and it changes its mind ${FIX.flips} times.` : `<b>Version ${v + 1}, ${LINES[v].toLocaleString("en-GB")} lines.</b> ${NEW[v]} Flat out ${Math.round(OLD.flat * 100)} % of the time. It changes its mind ${OLD.flips} times in 12 seconds.`);
  const loop = (t: number) => { raf = 0; n += (last ? Math.min(.05, (t - last) / 1000) : .016) * FPS * 1.8; last = t; draw(); if (n < N - 1 && seen) raf = requestAnimationFrame(loop); };
  const again = () => { tell(); if (still) { n = N - 1; draw(); return; } n = 0; last = 0; if (!raf) raf = requestAnimationFrame(loop); };
  slider(el, { label: "Version", min: 1, max: 13, step: 1, value: 1, id: `steer-${Math.random().toString(36).slice(2, 7)}`, fmt: (x) => `${x} of 13` }, (x) => { v = x - 1; again(); });
  buttons(el, [{ label: "My three numbers", pressed: true, on: () => { fixed = false; again(); } }, { label: "Three new ones", pressed: false, on: () => { fixed = true; again(); } }], "Which numbers");
  tell(); draw(); cv.onResize(draw); new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && n < N - 1 && !raf && !still) { last = 0; raf = requestAnimationFrame(loop); } }, { threshold: .3 }).observe(cv.el);
}
