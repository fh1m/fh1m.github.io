import { canvas, slider, readout } from "./ui";

/** Controlled arithmetic, not a camera replay or a run of the archived pipeline. */
export function mount(el: HTMLElement) {
  let intervalMs = 100, extraDelayMs = 170, speed = 0.5;
  const firstDelayMs = 30;
  let say: ReturnType<typeof readout>;
  const tall = el.clientWidth < 560, still = matchMedia("(prefers-reduced-motion: reduce)").matches, cv = canvas(el, tall ? .82 : .3, "A robot driving past two cameras, and the speed worked out three ways"), c = cv.ctx; let ph = 0, raf = 0, last = 0, seen = false;
  /** The robot really drives at the chosen speed, slowed so a 100 ms gap can be seen; the two pictures stay behind where they were taken. */
  const draw = () => {
    const w = cv.w, h = cv.h, INK = "#edf3f8", BLUE = "#0a68ff", DIM = "#8fa3b5", EDGE = "#22364a", T = intervalMs / 1000, d = speed * T, x0 = tall ? 34 : 64, road = (tall ? w : w * .56) - (tall ? 34 : 64), span = Math.max(.1, d * 1.35), k = (road - x0) / span, y = h * (tall ? .24 : .52), z = tall ? 1 : Math.min(1.9, w / 520); c.clearRect(0, 0, w, h); c.font = "600 13px Archivo, sans-serif"; c.textBaseline = "middle"; c.strokeStyle = EDGE; c.lineWidth = 2; c.beginPath(); c.moveTo(12, y + 17 * z); c.lineTo(road + 22 * z, y + 17 * z); c.stroke();
    const bot = (x: number, a: number) => { c.globalAlpha = a; c.fillStyle = INK; c.beginPath(); c.roundRect(x - 17 * z, y - 9 * z, 34 * z, 16 * z, 5 * z); c.fill(); c.fillStyle = BLUE; for (const o of [-9, 9]) { c.beginPath(); c.arc(x + o * z, y + 10 * z, 6 * z, 0, 7); c.fill(); } c.globalAlpha = 1; }, shot = (x: number, n: string, lit: boolean) => { c.strokeStyle = lit ? INK : EDGE; c.lineWidth = lit ? 2.5 : 1.5; c.strokeRect(x - 24 * z, y - 25 * z, 48 * z, 48 * z); c.fillStyle = DIM; c.textAlign = "center"; c.fillText(n, x, y - 25 * z - 14); };
    const u = Math.min(1, ph), x1 = x0 + d * k; bot(x0, .32); if (u >= 1) bot(x1, .32); shot(x0, "1st", ph < .12); if (u >= 1 || still) shot(x1, "2nd", ph < 1.12); bot(x0 + (still ? 1 : u) * d * k, 1); c.fillStyle = INK; c.textAlign = "center"; c.fillText(`${(d * 100).toFixed(d < .1 ? 1 : 0)} cm`, (x0 + x1) / 2, y + 17 * z + 20);
    const bx = tall ? 12 : w * .62, bw = w - bx - 12, by = tall ? h * .52 : h * .17, gap = h * (tall ? .165 : .29), top = Math.max(.5, speed, d), rows: [string, number, string][] = [["My old code", d, DIM], ["When they were taken", speed, BLUE], ["When it finished", d / ((intervalMs + extraDelayMs) / 1000), DIM]];
    rows.forEach(([n, v, col], i) => { const Y = by + i * gap; c.textAlign = "left"; c.fillStyle = INK; c.fillText(n, bx, Y); c.textAlign = "right"; c.fillText(v.toFixed(3), bx + bw, Y); c.fillStyle = EDGE; c.fillRect(bx, Y + 12, bw, 5); c.fillStyle = col; c.fillRect(bx, Y + 12, Math.max(2, (v / top) * bw), 5); });
  };
  const loop = (n: number) => { raf = 0; const dt = last ? Math.min(.05, (n - last) / 1000) : .016; last = n; ph += dt / 1.5; if (ph > 1.9) ph = 0; draw(); if (seen) raf = requestAnimationFrame(loop); };
  const lanes = document.createElement("div");
  lanes.className = "timing-lanes";
  lanes.innerHTML = `<div class="timing-capture"><p class="timing-label">Taken <span></span></p><div class="timing-track" aria-hidden="true"><i></i><i></i></div></div><div class="timing-completion"><p class="timing-label">Finished <span></span></p><div class="timing-track" aria-hidden="true"><i></i><i></i></div></div>`;
  const labels = lanes.querySelectorAll<HTMLElement>(".timing-label span");
  const markers = lanes.querySelectorAll<HTMLElement>(".timing-track i");
  const update = () => {
    draw();
    const captureSeconds = intervalMs / 1000;
    const displacement = speed * captureSeconds;
    const captureVelocity = displacement / captureSeconds;
    const completionVelocity = displacement / ((intervalMs + extraDelayMs) / 1000);
    const secondCompletion = intervalMs + firstDelayMs + extraDelayMs;
    const percentPerMs = 100 / (secondCompletion + 50);
    labels[0].textContent = `0 → ${intervalMs} ms`;
    labels[1].textContent = `${firstDelayMs} → ${secondCompletion} ms`;
    markers[0].style.left = "0%";
    markers[1].style.left = `${intervalMs * percentPerMs}%`;
    markers[2].style.left = `${firstDelayMs * percentPerMs}%`;
    markers[3].style.left = `${secondCompletion * percentPerMs}%`;
    say(`My old code says <b>${displacement.toFixed(3)}</b> and calls it speed. Divide by when the pictures were taken: <b>${captureVelocity.toFixed(3)} m/s</b>, which is right. Divide by when the computer finished: <b>${completionVelocity.toFixed(3)} m/s</b>. ${extraDelayMs === 0 ? "Both pictures were equally late, so it cancels." : "The only difference is that the second picture took longer to process."}`);
  };
  slider(el, { id:"dhara-interval-ms", label:"Time between pictures", min:10, max:1000, step:1, value:intervalMs, fmt:v => `${v} ms` }, value => { intervalMs = value; update(); });
  slider(el, { id:"dhara-delay-ms", label:"How much longer the second one takes", min:0, max:500, step:10, value:extraDelayMs, fmt:v => `${v} ms` }, value => { extraDelayMs = value; update(); });
  slider(el, { id:"dhara-speed", label:"Real speed", min:0, max:1.2, step:0.05, value:speed, fmt:v => `${v.toFixed(2)} m/s` }, value => { speed = value; update(); });
  el.append(lanes);
  say = readout(el);
  update(); cv.onResize(draw);
  if (!still) new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; if (seen && !raf) raf = requestAnimationFrame(loop); }).observe(cv.el);
}
