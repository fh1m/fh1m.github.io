/** Hengla #224: standing on the goal, waiting for a slow camera to agree. The rule is the board's; the clock here is slowed down eight times. */
import { canvas, slider, buttons, readout, C } from "./ui";
/** Returns [time in ms, dwell in ms, age of the newest picture in ms] every 4 ms, and when it was satisfied (or -1). */
export function wait(every: number, pause: boolean) {
  const rows: [number, number, number][] = []; let hold = 0, seen = 0, stamp = -1e9, next = 0, done = -1;
  for (let t = 0; t <= 1400; t += 4) { if (t >= next * every) { stamp = t - every / 2 - 20; next++; seen++; } const age = t - stamp, fresh = age <= 250; if (fresh) hold += 4; else if (!pause) { hold = 0; } rows.push([t, Math.min(hold, 400), age]); if (hold >= 400 && (!pause || seen >= 3) && done < 0) { done = t; break; } }
  return { rows, done };
}
export function mount(el: HTMLElement) {
  const cv = canvas(el, .3, "How long the robot has counted itself as arrived, against pictures coming in"), say = readout(el); let every = 180, pause = false, k = 1, raf = 0; const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const draw = () => { const { ctx, w, h } = cv, { rows, done } = wait(every, pause), n = Math.max(2, Math.floor(rows.length * k)), X = (t: number) => t / 1400 * w, Y = (v: number) => h - 26 - v / 400 * (h - 62); ctx.clearRect(0, 0, w, h); ctx.font = "500 13px Archivo, sans-serif"; ctx.setLineDash([4, 6]); ctx.strokeStyle = "#ffffff70"; ctx.beginPath(); ctx.moveTo(0, Y(400)); ctx.lineTo(w, Y(400)); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = "#c3d0de"; ctx.fillText("still for 0.4 s: arrived", 4, Y(400) - 8);
    for (let t = 0; t < 1400; t += every) { ctx.fillStyle = t <= rows[n - 1][0] ? "#e9eff7" : "#ffffff26"; ctx.fillRect(X(t), h - 14, 9, 9); } ctx.strokeStyle = pause ? C.medium : "#e9eff7"; ctx.lineWidth = 3; ctx.beginPath(); rows.slice(0, n).forEach(([t, v], i) => i ? ctx.lineTo(X(t), Y(v)) : ctx.moveTo(X(t), Y(v))); ctx.stroke();
    say(done < 0 ? `A picture every <b>${every} ms</b>. Each time the last one gets older than 0.25 s, it starts counting again. <b>It’s there, and it never finds out.</b>` : `A picture every <b>${every} ms</b>. Arrived after <b>${(done / 1000).toFixed(2)} s</b>.${pause && every >= 160 ? " A late picture stops the clock. It doesn’t wind it back." : ""}`); };
  const run = () => { cancelAnimationFrame(raf); if (calm) return draw(); const t0 = performance.now(), step = (t: number) => { k = Math.min(1, (t - t0) / 2400); draw(); if (k < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  buttons(el, [{ label: "Before: start again", pressed: true, on: () => { pause = false; run(); } }, { label: "After: wait for it", pressed: false, on: () => { pause = true; run(); } }], "Rule for a late picture"); slider(el, { label: "Time between pictures", min: 100, max: 240, step: 10, value: every, unit: " ms", id: "dw-e" }, (v) => { every = v; k = 1; cancelAnimationFrame(raf); draw(); }); cv.onResize(draw); run();
}
