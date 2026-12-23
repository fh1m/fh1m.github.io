"use client";
import { useEffect, useRef } from "react";
/**
 * The same blue cable that leaves the remote, running down the page between sections. Scrolling pulls it through.
 * The dark cable underneath is an SVG, painted once. The bright one is a canvas that only adds the piece that has just been pulled through: animating a long dashed SVG stroke stopped the page for a third of a second on an ordinary laptop chip.
 * Every shape starts where the last one ended, so the page reads as one length of wire. It ends at the switch in the footer.
 */
const RUNS = {
  drop: ["M1010 0 C1010 120 960 170 820 178 C640 188 600 60 700 48 C790 38 800 170 660 210 C520 250 250 180 96 250 L96 320", 320],
  cross: ["M96 0 C96 130 220 170 470 150 C760 126 930 60 1040 110 C1130 152 1060 230 990 196 C920 160 1010 70 1180 96 C1310 116 1344 170 1344 240", 240],
  back: ["M1344 0 C1344 150 1180 120 980 130 C800 138 740 210 660 180 C590 150 640 84 700 112 C770 146 660 236 440 226 C240 218 96 190 96 300", 300],
} as const;
const STEPS = 220;
export default function Cable({ run }: { run: keyof typeof RUNS }) {
  const [d, h] = RUNS[run], box = useRef<HTMLDivElement>(null), dark = useRef<SVGPathElement>(null), lit = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current!, cv = lit.current!, c = cv.getContext("2d")!, path = dark.current!, len = path.getTotalLength(), pad = 12, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts = Array.from({ length: STEPS + 1 }, (_, i) => path.getPointAtLength(len * i / STEPS)); let at = 0, raf = 0, k = 1, ink = "";
    const line = (from: number, to: number) => { if (to <= from) return; c.beginPath(); c.moveTo(pts[from].x, pts[from].y); for (let i = from + 1; i <= to; i++) c.lineTo(pts[i].x, pts[i].y); c.stroke(); };
    const draw = () => { raf = 0; const r = el.getBoundingClientRect(), from = innerHeight - r.height * .45, want = still ? STEPS : Math.round(Math.max(0, Math.min(1, (from - r.top) / Math.max(1, from + r.height * .05))) * STEPS), now = getComputedStyle(cv).color; if (now !== ink) { ink = now; c.strokeStyle = now; at = -1; } if (want === at) return; if (want < at || at < 0) { c.clearRect(-pad, -pad, 1440 + pad * 2, h + pad * 2); at = 0; } line(Math.max(0, at - 1), want); at = want; };
    const size = () => { const w = el.clientWidth; if (!w) return; k = w / 1440; const q = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round((1440 + pad * 2) * k * q); cv.height = Math.round((h + pad * 2) * k * q); c.setTransform(k * q, 0, 0, k * q, pad * k * q, pad * k * q); c.lineWidth = 9; c.lineCap = c.lineJoin = "round"; ink = ""; draw(); };
    const on = () => { raf ||= requestAnimationFrame(draw); }, ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([e]) => { removeEventListener("scroll", on); if (e.isIntersecting) { addEventListener("scroll", on, { passive: true }); on(); } }, { rootMargin: "80px" }); io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [h]);
  return <div className="run" ref={box} aria-hidden="true" style={{ aspectRatio: `1440 / ${h}` }}><svg viewBox={`0 0 1440 ${h}`}><path ref={dark} d={d} /></svg><canvas ref={lit} style={{ inset: `${-12 / h * 100}% ${-12 / 14.4}%`, width: `${100 + 24 / 14.4}%`, height: `${100 + 24 / h * 100}%` }} /></div>;
}
