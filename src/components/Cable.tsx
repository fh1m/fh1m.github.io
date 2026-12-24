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
/** STEPS + 1 points, evenly spaced along the cable. Worked out here: asking the browser (getPointAtLength) took a third of a second of every page load. */
const along = (d: string) => {
  const n = d.match(/-?[\d.]+|[MCL]/g)!, all: [number, number][] = []; let i = 0, x = 0, y = 0, op = ""; const num = () => +n[i++];
  while (i < n.length) { if (/[MCL]/.test(n[i])) op = n[i++]; if (op === "C") { const [a, b, c, e, X, Y] = [num(), num(), num(), num(), num(), num()]; for (let k = 1; k <= 60; k++) { const t = k / 60, u = 1 - t; all.push([u * u * u * x + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * X, u * u * u * y + 3 * u * u * t * b + 3 * u * t * t * e + t * t * t * Y]); } x = X; y = Y; } else { x = num(); y = num(); all.push([x, y]); } }
  const far = [0]; for (let k = 1; k < all.length; k++) far.push(far[k - 1] + Math.hypot(all[k][0] - all[k - 1][0], all[k][1] - all[k - 1][1])); let k = 1;
  return Array.from({ length: STEPS + 1 }, (_, s) => { const want = far.at(-1)! * s / STEPS; while (k < all.length - 1 && far[k] < want) k++; const f = (want - far[k - 1]) / Math.max(1e-6, far[k] - far[k - 1]), [a, b] = [all[k - 1], all[k]]; return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f }; });
};
export default function Cable({ run }: { run: keyof typeof RUNS }) {
  const [d, h] = RUNS[run], box = useRef<HTMLDivElement>(null), lit = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current!, cv = lit.current!, c = cv.getContext("2d")!, pad = 12, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts = along(d); let at = 0, raf = 0, k = 1, ink = "";
    const line = (from: number, to: number) => { if (to <= from) return; c.beginPath(); c.moveTo(pts[from].x, pts[from].y); for (let i = from + 1; i <= to; i++) c.lineTo(pts[i].x, pts[i].y); c.stroke(); };
    const draw = () => { raf = 0; const r = el.getBoundingClientRect(), from = innerHeight - r.height * .45, want = still ? STEPS : Math.round(Math.max(0, Math.min(1, (from - r.top) / Math.max(1, from + r.height * .05))) * STEPS), now = getComputedStyle(cv).color; if (now !== ink) { ink = now; c.strokeStyle = now; at = -1; } if (want === at) return; if (want < at || at < 0) { c.clearRect(-pad, -pad, 1440 + pad * 2, h + pad * 2); at = 0; } line(Math.max(0, at - 1), want); at = want; };
    const size = () => { const w = el.clientWidth; if (!w) return; k = w / 1440; const q = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round((1440 + pad * 2) * k * q); cv.height = Math.round((h + pad * 2) * k * q); c.setTransform(k * q, 0, 0, k * q, pad * k * q, pad * k * q); c.lineWidth = 9; c.lineCap = c.lineJoin = "round"; ink = ""; draw(); };
    const on = () => { raf ||= requestAnimationFrame(draw); }, ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([e]) => { removeEventListener("scroll", on); if (e.isIntersecting) { addEventListener("scroll", on, { passive: true }); on(); } }, { rootMargin: "80px" }); io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [d, h]);
  return <div className="run" ref={box} aria-hidden="true" style={{ aspectRatio: `1440 / ${h}` }}><svg viewBox={`0 0 1440 ${h}`}><path d={d} /></svg><canvas ref={lit} style={{ inset: `${-12 / h * 100}% ${-12 / 14.4}%`, width: `${100 + 24 / 14.4}%`, height: `${100 + 24 / h * 100}%` }} /></div>;
}
