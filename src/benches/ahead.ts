/** Half a second: guess where a thing will be from how it is moving now, then wait and see. You are the thing. */
import { canvas, slider, readout, C } from "./ui";
export function mount(el: HTMLElement) {
  const cv = canvas(el, .44, "A dot you can move, and the place a constant-velocity guess says it will be"), say = readout(el);
  let ahead = 500, px = .5, py = .5, mine = false, seen = false, raf = 0, mean = 0, count = 0;
  const past: [number, number, number][] = [], bets: [number, number, number][] = [], calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const at = (e: PointerEvent) => { const r = cv.el.getBoundingClientRect(); px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)); if (!mine) { mine = true; past.length = bets.length = 0; mean = count = 0; } };
  cv.el.style.touchAction = "none"; /* you are the bottle here, so it follows your finger every way */ cv.el.addEventListener("pointermove", at); cv.el.addEventListener("pointerdown", at); cv.el.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { mine = false; past.length = bets.length = 0; mean = count = 0; } });
  slider(el, { label: "How far ahead it guesses", min: 33, max: 800, step: 1, value: ahead, fmt: (v) => `${v} ms`, id: "ah-ms" }, (v) => { ahead = v; bets.length = 0; mean = count = 0; if (calm) frame(performance.now()); });
  const frame = (t: number) => {
    const { ctx, w, h } = cv; if (!mine) { const s = calm ? 2.1 : t / 1000; px = .5 + .33 * Math.sin(s * 1.5) + .06 * Math.sin(s * 3.7); py = .5 + .32 * Math.sin(s * 2.3 + .6); }
    past.push([t, px * w, py * h]); while (past[0][0] < t - 1400) past.shift();
    const now = past[past.length - 1], was = past.find((p) => p[0] >= t - 90)!, dt = Math.max(1, now[0] - was[0]); let gx = now[1] + (now[1] - was[1]) / dt * ahead, gy = now[2] + (now[2] - was[2]) / dt * ahead;
    if (calm && !mine) { const s = 2.1; gx = now[1] + w * (.495 * Math.cos(s * 1.5) + .222 * Math.cos(s * 3.7)) * ahead / 1000; gy = now[2] + h * .736 * Math.cos(s * 2.3 + .6) * ahead / 1000; }
    bets.push([t + ahead, gx, gy]); while (bets.length && bets[0][0] <= t) { const b = bets.shift()!; const d = Math.hypot(b[1] - now[1], b[2] - now[2]); mean += (d - mean) / Math.min(++count, 90); }
    ctx.clearRect(0, 0, w, h); ctx.lineWidth = 2; ctx.lineCap = "round";
    past.forEach((p, i) => { if (!i) return; ctx.strokeStyle = `rgba(190,206,226,${(i / past.length) ** 2 * .6})`; ctx.beginPath(); ctx.moveTo(past[i - 1][1], past[i - 1][2]); ctx.lineTo(p[1], p[2]); ctx.stroke(); });
    ctx.setLineDash([3, 6]); ctx.strokeStyle = C.medium; ctx.beginPath(); ctx.moveTo(now[1], now[2]); ctx.lineTo(gx, gy); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(gx, gy, 13, 0, 7); ctx.stroke(); ctx.fillStyle = "#f2f6fb"; ctx.beginPath(); ctx.arc(now[1], now[2], 9, 0, 7); ctx.fill();
    ctx.font = "500 13px Archivo, sans-serif"; ctx.fillStyle = C.medium; ctx.fillText("the guess", gx + 85 > w ? Math.max(6, gx - 80) : Math.max(6, gx + 19), Math.max(16, Math.min(h - 6, gy + 5)));
  };
  let last = 0; const loop = (t: number) => { frame(t); if (t - last > 220) { last = t; say(`${mine ? "You’re the bottle." : "Move your pointer or finger in here and you’re the bottle."} The guess has been off by <b>${mean.toFixed(0)} px</b> on average.`); } raf = seen ? requestAnimationFrame(loop) : 0; };
  if (calm) { frame(performance.now()); say("The white dot is moving. The ring is where a straight-line guess puts it."); cv.el.addEventListener("pointermove", () => frame(performance.now())); }
  else new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(loop); }).observe(cv.el);
  cv.onResize(() => { past.length = bets.length = 0; if (calm) frame(performance.now()); });
}
