"use client";
import { useEffect, useRef, useState } from "react";
import { bhapaSim, ROOM, type BhapaVersion } from "@/machines/bhapa-sim";
/** Pick the robot up, put it down, let go. Same simulation as the note, drawn as a floor you can reach into. */
export default function Bhapa() {
  const ref = useRef<HTMLCanvasElement>(null);
  const sim = useRef(bhapaSim("v1"));
  const [v, setV] = useState<BhapaVersion>("v1");
  const [say, setSay] = useState("");
  const api = useRef<{ draw: () => void; settle: () => void; nudge: (dx: number, dy: number) => void }>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!, s = sim.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = 0, held = false, seen = false, W = 0, k = 1, lift = 0, shown = -1;
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; c.width = c.height = Math.round(W * d); g.setTransform(d, 0, 0, d, 0, 0); k = W / ROOM; draw(); };
    const draw = () => {
      const st = s.state;
      g.clearRect(0, 0, W, W);
      // Floorboards: each plank takes its tone from its own index, so the floor is the same floor every time.
      const b = W / 8; for (let i = 0; i < 8; i++) for (let j = -1; j < 3; j++) { const n = Math.abs(Math.sin(i * 12.99 + j * 78.23) * 43758.5) % 1, x = (j + (i * .37) % 1) / 2 * W; g.fillStyle = `hsl(${26 + n * 5} ${38 + n * 6}% ${27 + n * 6}%)`; g.fillRect(x + 1, i * b + 1, W / 2 - 2, b - 2); g.strokeStyle = "#00000014"; g.lineWidth = 1; for (let q = 1; q < 5; q++) { const y = (i + q / 5 + n * .05) * b; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + W * .15, y + n * 6, x + W * .3, y - n * 6, x + W / 2, y); g.stroke(); } }
      const lit = g.createRadialGradient(W * .3, W * .15, 0, W * .3, W * .15, W * 1.15); lit.addColorStop(0, "#ffdca638"); lit.addColorStop(.5, "#0000"); lit.addColorStop(1, "#0000009c"); g.fillStyle = lit; g.fillRect(0, 0, W, W);
      g.strokeStyle = "#f3dcb4b0"; g.lineWidth = 2; g.lineJoin = "round"; g.beginPath();
      st.trail.forEach(([x, y], i) => i ? g.lineTo(x * k, y * k) : g.moveTo(x * k, y * k)); g.stroke();
      const px = st.x * k, py = st.y * k, u = 0.155 * k * (1 + lift * 0.18), d = s.sonar() / 100 * k;
      if (!held) { g.strokeStyle = "#f3dcb455"; g.lineWidth = 1.5; g.setLineDash([3, 7]); g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(st.th) * d, py + Math.sin(st.th) * d); g.stroke(); g.setLineDash([]); }
      g.save(); g.translate(px, py); g.save(); g.translate(lift * 14, lift * 20); g.rotate(st.th); g.fillStyle = "#0000004d"; g.beginPath(); g.roundRect(-u, -u * .8, u * 2, u * 1.6, u * .3); g.fill(); g.restore();
      g.rotate(st.th);
      g.fillStyle = "#e9b913"; for (const [a, e] of [[-.62, -.86], [.5, -.86], [-.62, .86], [.5, .86]]) { g.beginPath(); g.roundRect((a - .26) * u, (e - .17) * u, u * .58, u * .34, 3); g.fill(); g.fillStyle = "#1c1712"; g.fillRect((a - .3) * u, (e - .05) * u, u * .66, u * .1); g.fillStyle = "#e9b913"; }
      g.fillStyle = "#b06a35"; g.beginPath(); g.moveTo(-u, -u * .62); g.lineTo(u * .55, -u * .62); g.quadraticCurveTo(u * 1.25, 0, u * .55, u * .62); g.lineTo(-u, u * .62); g.closePath(); g.fill();
      g.fillStyle = "#1f6f73"; g.fillRect(-u * .7, -u * .36, u * .82, u * .72); g.strokeStyle = "#d7342a"; g.lineWidth = 2; g.beginPath(); g.moveTo(-u * .4, -u * .3); g.bezierCurveTo(0, -u * .7, u * .2, u * .1, u * .5, -u * .22); g.stroke();
      for (const e of [-.3, .3]) { g.fillStyle = "#e6e4de"; g.beginPath(); g.arc(u * .68, e * u, u * .24, 0, 7); g.fill(); g.fillStyle = "#23262a"; g.beginPath(); g.arc(u * .72, e * u, u * .15, 0, 7); g.fill(); }
      g.restore();
      const p = st.t > 3 ? Math.round(st.pinned / st.t * 100) : -1;
      if (p !== shown) { shown = p; setSay(p < 0 ? "" : p > 25 ? `It has spent ${p}% of this run pushing a wall.` : p > 0 ? `Against a wall ${p}% of the time.` : "Hasn’t hit a thing yet."); }
    };
    const run = (n: number) => {
      const dt = Math.min(.04, (n - last) / 1000 || .016); last = n;
      if (!held) { lift += (0 - lift) * .2; for (let i = 0; i < 2; i++) s.step(dt); const st = s.state, t = st.trail[st.trail.length - 1]; if (!t || Math.hypot(t[0] - st.x, t[1] - st.y) > .02) st.trail.push([st.x, st.y]); if (st.trail.length > 900) st.trail.shift(); } else lift += (1 - lift) * .25;
      draw(); raf = seen ? requestAnimationFrame(run) : 0;
    };
    const settle = () => { if (still) { const st = s.state; for (let i = 0; i < 1200; i++) { s.step(.025); if (i % 5 === 0) st.trail.push([st.x, st.y]); } draw(); } };
    const at = (e: PointerEvent) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
    const down = (e: PointerEvent) => { const [x, y] = at(e), st = s.state; if (Math.hypot(x - st.x, y - st.y) > .42) return; held = true; c.setPointerCapture(e.pointerId); c.dataset.held = ""; s.place(x, y); e.preventDefault(); };
    const move = (e: PointerEvent) => { if (!held) return; const [x, y] = at(e), st = s.state, dx = x - st.x, dy = y - st.y; s.place(x, y, Math.hypot(dx, dy) > .012 ? Math.atan2(dy, dx) : st.th); if (still) draw(); };
    const up = () => { if (!held) return; held = false; delete c.dataset.held; settle(); };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    const touch = (e: TouchEvent) => { if (held) e.preventDefault(); }; c.addEventListener("touchmove", touch, { passive: false });
    const ro = new ResizeObserver(size); ro.observe(c);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf && !still) { last = performance.now(); raf = requestAnimationFrame(run); } }); io.observe(c);
    settle();
    api.current = { draw, settle, nudge: (dx, dy) => { const st = s.state; s.place(st.x + dx, st.y + dy, Math.atan2(dy, dx)); settle(); draw(); } };
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); c.removeEventListener("touchmove", touch); };
  }, []);
  const pick = (n: BhapaVersion) => { setV(n); sim.current.reset(n); api.current?.settle(); api.current?.draw(); };
  const key = (e: React.KeyboardEvent) => { const m: Record<string, [number, number]> = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, -.25], ArrowDown: [0, .25] }; if (m[e.key]) { e.preventDefault(); api.current?.nudge(...m[e.key]); } };
  return (
    <div className="bhapa-floor">
      <canvas ref={ref} tabIndex={0} role="application" aria-label="A three metre room seen from above with a small robot driving in it. Drag the robot, or use the arrow keys, to put it down somewhere else." onKeyDown={key} />
      <div className="bhapa-ctl">
        <div className="choice" role="group" aria-label="Which code is it running?">
          <button aria-pressed={v === "v1"} onClick={() => pick("v1")}>As I flashed it, 2024</button>
          <button aria-pressed={v === "v2"} onClick={() => pick("v2")}>After I read it, 2026</button>
        </div>
        <p className="small" aria-live="off">{say || "Pick it up. Put it down anywhere."}</p>
      </div>
    </div>
  );
}
