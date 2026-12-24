/**
 * Two ways to dive to 20 cm. A simplified floating hull, not the firmware: it needs a push to break the surface and much less once it is under.
 * The old loop turns that push into a plunge. The new one asks for a speed, and the speed has a limit.
 */
import { canvas, slider, buttons, readout, C } from "./ui";
export function dive(kind: "one" | "two", limit: number, goal = .2) {
  let z = 0, v = 0, i = 0, u = 0; const out: number[] = [], dt = .004; let under = false;
  for (let t = 0; t < 14; t += dt) {
    const ramp = Math.min(goal, t * .16), float = z < .12 ? .34 - .28 * z / .12 : .06, e = ramp - z; // push needed to stay down
    if (kind === "one") { i = Math.max(-.4, Math.min(.4, i + e * .75 * dt)); u = 2 * e + i - .22 * v; }
    else { if (!under && z > .1) { under = true; i = .06; } const want = Math.max(-limit, Math.min(limit, 1.6 * e)); i = Math.max(-.4, Math.min(.4, i + (want - v) * 1.1 * dt)); u = 2 * (want - v) + i; }
    u = Math.max(-1, Math.min(1, u)); v += ((u - float) * 1.5 - 1.1 * v * Math.abs(v) - .25 * v) * dt; z = Math.max(0, z + v * dt); if (z === 0 && v < 0) v = 0; out.push(z);
  }
  return out;
}
export function mount(el: HTMLElement) {
  const cv = canvas(el, .42, "Depth over fourteen seconds for the old and the new depth controller"), say = readout(el); let kind: "one" | "two" = "one", limit = .12, k = 1, raf = 0; const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const draw = () => { const { ctx, w, h } = cv, d = dive(kind, limit), y = (z: number) => 34 + z / .42 * (h - 50), n = Math.floor(d.length * k), hx = 70; ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#0a1a30"; ctx.fillRect(0, y(0), w, h); ctx.strokeStyle = "#6cb0ff80"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, y(0)); ctx.lineTo(w, y(0)); ctx.stroke(); ctx.setLineDash([4, 6]); ctx.strokeStyle = "#ffffff70"; ctx.beginPath(); ctx.moveTo(0, y(.2)); ctx.lineTo(w, y(.2)); ctx.stroke(); ctx.setLineDash([]); ctx.font = "500 13px Archivo, sans-serif"; ctx.fillStyle = "#c3d0de"; ctx.textAlign = "right"; ctx.fillText(w < 480 ? "dashed: 20 cm" : "dashed line: 20 cm, where it was told to stop", w - 12, h - 12); ctx.textAlign = "left"; ctx.fillText("surface", w - 54, y(0) - 7);
    ctx.lineWidth = 3; ctx.strokeStyle = kind === "one" ? "#e9eff7" : C.medium; ctx.beginPath(); for (let j = 0; j < n; j += 8) { const px = hx + j / d.length * (w - hx), py = y(d[j]); j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); const z = y(d[Math.max(0, n - 1)]); ctx.fillStyle = "#e9eff7"; ctx.beginPath(); ctx.roundRect(12, z - 8, 46, 16, 8); ctx.fill(); ctx.fillStyle = "#0a68ff"; ctx.fillRect(8, z - 7, 4, 14);
    const over = (Math.max(...d) - .2) * 100; say(`${kind === "one" ? "One loop, no speed limit" : "Asks for a speed, and the speed has a limit"}: it goes <b>${Math.max(0, over).toFixed(1)} cm too deep</b>.`); };
  const run = () => { cancelAnimationFrame(raf); if (calm) { k = 1; draw(); return; } const t0 = performance.now(), step = (t: number) => { k = Math.min(1, (t - t0) / 2600); draw(); if (k < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  buttons(el, [{ label: "Dive the old way", pressed: true, on: () => { kind = "one"; run(); } }, { label: "Dive the new way", pressed: false, on: () => { kind = "two"; run(); } }], "Depth controller");
  slider(el, { label: "Speed limit, new way only", min: .05, max: .4, step: .01, value: limit, fmt: (v) => `${(v * 100).toFixed(0)} cm/s`, id: "dv-l" }, (v) => { limit = v; k = 1; draw(); }); cv.onResize(draw); run();
}
