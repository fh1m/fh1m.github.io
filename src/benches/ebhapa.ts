/**
 * Qualitative empty-room reconstruction of the original drive, corrected drive,
 * and revised policy. No model cat; the published Python study supplies the article's metrics.
 */
import { canvas, readout, buttons, C, emit } from "./ui";

import { bhapaSim, ROOM, type BhapaVersion } from "../machines/bhapa-sim";

export function mount(el: HTMLElement, bus: EventTarget) {
  el.classList.add("bench-split");
  const view = document.createElement("div"), controls = document.createElement("div");
  view.className = "bench-view"; controls.className = "bench-controls";
  el.append(view, controls);
  const cv = canvas(view, 1, "Top view of a 3 by 3 metre room with E-Bhapa driving inside it");
  cv.el.style.touchAction = "auto";
  const instructions = document.createElement("p");
  instructions.textContent = "Select a controller to restart. Scrolling away pauses the run; returning resumes it.";
  controls.append(instructions);
  const say = readout(controls);
  // Continuous metrics remain readable without interrupting screen-reader narration.
  controls.querySelector(".readout")!.setAttribute("aria-live", "off");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false, lastSecond = -1, lastPin = -1;
  const sim = bhapaSim();
  let raf = 0, last = 0;

  const draw = () => {
    const st = sim.state, version = sim.version;
    const { ctx, w, h } = cv; const s = Math.min(w, h) / ROOM * 0.94, ox = (w - ROOM * s) / 2, oy = (h - ROOM * s) / 2;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.strokeRect(ox, oy, ROOM * s, ROOM * s); ctx.lineWidth = 1;
    ctx.lineWidth = 1.6; ctx.strokeStyle = version === "v1" ? C.failure : version === "v1-drive" ? C.estimate : C.medium; ctx.beginPath();
    st.trail.forEach(([x, y], i) => (i ? ctx.lineTo(ox + x * s, oy + y * s) : ctx.moveTo(ox + x * s, oy + y * s))); ctx.stroke();
    const px = ox + st.x * s, py = oy + st.y * s;
    ctx.save(); ctx.translate(px, py); ctx.rotate(st.th);
    ctx.fillStyle = C.faint; ctx.strokeStyle = C.chalk; ctx.fillRect(-12, -9, 24, 18); ctx.strokeRect(-12, -9, 24, 18);
    ctx.fillStyle = C.estimate; ctx.beginPath(); ctx.arc(10, -4, 2.5, 0, 7); ctx.arc(10, 4, 2.5, 0, 7); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = C.failure; ctx.globalAlpha = 0.45; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(px, py);
    const d = sim.sonar() / 100; ctx.lineTo(px + Math.cos(st.th) * d * s, py + Math.sin(st.th) * d * s); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    const pin = st.t ? Math.round((st.pinned / st.t) * 100) : 0, second = Math.round(st.t);
    if (second !== lastSecond || pin !== lastPin) {
      say(`${version} · ${motion.matches ? "static snapshot" : "4× time"} · ${second} s · pinned against a wall <b class="${pin > 30 ? "failure" : "measured"}">${pin} %</b> of the time`);
      lastSecond = second; lastPin = pin;
    }
  };
  const loop = (now: number) => {
    const st = sim.state;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    for (let i = 0; i < 4; i++) sim.step(dt);
    if (st.trail.length === 0 || Math.hypot(st.trail[st.trail.length - 1][0] - st.x, st.trail[st.trail.length - 1][1] - st.y) > 0.02) st.trail.push([st.x, st.y]);
    draw();
    raf = st.t < 120 ? requestAnimationFrame(loop) : 0;
  };
  const reset = (v: BhapaVersion = sim.version) => {
    cancelAnimationFrame(raf); raf = 0; sim.reset(v); const st = sim.state; lastSecond = lastPin = -1;
    if (motion.matches) {
      for (let i = 0; i < 2400; i++) { sim.step(0.025); if (i % 6 === 0) st.trail.push([st.x, st.y]); }
    } else if (visible) { last = performance.now(); raf = requestAnimationFrame(loop); }
    draw(); emit(bus, "ebhapa", v);
  };
  buttons(controls, [
    { label: "v1 · original drive", pressed: true, on: () => reset("v1") },
    { label: "v1 · corrected drive", pressed: false, on: () => reset("v1-drive") },
    { label: "v2 · revised policy", pressed: false, on: () => reset("v2") },
  ], "Controller comparison");
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (motion.matches) return;
    if (visible && !raf && sim.state.t < 120) { last = performance.now(); raf = requestAnimationFrame(loop); }
    else if (!visible) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(cv.el);
  motion.addEventListener("change", () => reset());
  reset();
  cv.onResize(draw);
  draw();
}
