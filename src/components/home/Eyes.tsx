"use client";
import { useEffect, useRef, useState } from "react";
/** Two eyes, one blink: how a late right shutter moves a thing that never changed distance. Geometry, not a recording. */
const B = 0.06, V = 1, Z = 2;
export default function Eyes() {
  const [late, setLate] = useState(6);
  const ref = useRef<SVGSVGElement>(null), lateRef = useRef(late); lateRef.current = late;
  const far = (Z * B) / (B - V * late / 1000);
  useEffect(() => {
    const el = ref.current!, q = (s: string) => el.querySelector<SVGElement>(s)!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const L = 420, R = 780, Y = 560, H = 250; let raf = 0, seen = false, shown = 0;
    const put = (n: number) => {
      shown += (lateRef.current - shown) * (still ? 1 : .14);
      const x = still ? 560 : 600 + Math.sin(n / 1500) * 250, dir = still ? 1 : Math.sign(Math.cos(n / 1500)) || 1, xr = x + dir * shown * 9 * (still ? 1 : Math.abs(Math.cos(n / 1500)));
      const a = (x - L), b = (xr - R), t = (R - L) / (a - b), gx = L + a * t, gy = Y - (Y - H) * t;
      q(".e-true").setAttribute("transform", `translate(${x} ${H})`);
      q(".e-ghost").setAttribute("transform", `translate(${gx} ${gy}) scale(${Math.max(.4, 1 / t)})`);
      const ln = (s: string, x1: number, x2: number, y2: number) => { const e = q(s); e.setAttribute("x1", String(x1)); e.setAttribute("x2", String(x2)); e.setAttribute("y2", String(y2)); };
      const m = Math.max(t, 1); ln(".e-l", L, L + a * m, Y - (Y - H) * m); ln(".e-r", R, R + b * m, Y - (Y - H) * m);
      if (seen && !still) raf = requestAnimationFrame(put);
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(put); }); io.observe(el);
    const on = () => still && put(0); el.addEventListener("redraw", on); put(0);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => { ref.current?.dispatchEvent(new Event("redraw")); }, [late]);
  return (
    <div className="eyes-fig">
      <svg ref={ref} viewBox="190 40 820 590" role="img" aria-label="Two cameras look at a moving ball. When the right one fires late, their sight lines cross at the wrong distance.">
        <line className="e-l" x1="420" y1="560" /><line className="e-r" x1="780" y1="560" />
        <g className="e-ghost"><circle r="34" /></g><g className="e-true"><circle r="34" /></g>
        {[420, 780].map((x) => <g key={x} transform={`translate(${x} 560)`}><circle r="46" className="e-body" /><circle r="25" className="e-glass" /><circle r="7" cx="-8" cy="-9" className="e-shine" /></g>)}
      </svg>
      <label className="eyes-ctl">
        <span>{late === 0 ? "Both eyes blink together. The ball is where the ball is." : `The right eye blinks ${late} ms late. A ball 2\u00a0m away now looks ${far.toFixed(2)}\u00a0m away.`}</span>
        <input type="range" min="0" max="12" step="1" value={late} onChange={(e) => setLate(+e.target.value)} aria-label="How late the right eye blinks, in milliseconds" />
      </label>
    </div>
  );
}
