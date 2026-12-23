"use client";
import { useEffect, useRef } from "react";
/** The mark: E-Bhapa's face. Two round sensors that watch the pointer and blink now and then. */
export default function Mark({ shut, className }: { shut?: boolean; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // A blink is two small changes every few seconds, not an animation that runs for ever: the page stays idle in between.
    let t = 0; const wait = () => { t = window.setTimeout(() => { const s = ref.current; if (!s || document.hidden || s.closest("[data-rest]")) { wait(); return; } s.dataset.blink = ""; t = window.setTimeout(() => { delete s.dataset.blink; wait(); }, 190); }, 4200 + Math.random() * 3600); }; wait();
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return;
    let raf = 0; const on = (e: PointerEvent) => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const s = ref.current; if (!s) return; const r = s.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, d = Math.hypot(x, y) || 1, k = Math.min(1, d / 160) * 6; s.style.setProperty("--lx", `${x / d * k}px`); s.style.setProperty("--ly", `${y / d * k}px`); }); };
    addEventListener("pointermove", on, { passive: true }); return () => { removeEventListener("pointermove", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <svg ref={ref} className={`mark ${className ?? ""}`} viewBox="0 0 100 56" aria-hidden="true" data-shut={shut || undefined}>
      <rect width="100" height="56" rx="9" fill="currentColor" />
      {[27, 73].map((x) => <g key={x}><circle cx={x} cy="28" r="20" className="mark-well" /><circle cx={x} cy="28" r="8.5" className="mark-eye" /><g className="mark-lid"><rect x={x - 21} y="7" width="42" height="42" /><path d={`M${x - 14} 40q14 7 28 0`} className="mark-lash" /></g></g>)}
    </svg>
  );
}
