"use client";
/*
 * The page background: a sparse grid of soundings. Every few seconds a ping
 * leaves the pointer (or the top right, untouched) and the dots it passes
 * brighten for a moment, the way a sonar return does. Canvas 2D, capped at
 * 30 fps, paused off-tab, absent for reduced motion.
 */
import { useEffect, useRef } from "react";

export function SonarField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const g = c.getContext("2d")!;
    let W = 0, H = 0, dpr = 1, raf = 0, last = 0, ink = "#9aa0a8", sig = "#1650d0";
    const pings: { x: number; y: number; t: number }[] = [];
    let px = -1, py = -1, lastPing = 0;
    const colours = () => { const s = getComputedStyle(document.documentElement); ink = s.getPropertyValue("--ink-4").trim() || ink; sig = s.getPropertyValue("--sig").trim() || sig; };
    const size = () => { dpr = Math.min(2, devicePixelRatio); W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; c.style.width = W + "px"; c.style.height = H + "px"; };
    size(); colours();
    const STEP = 34;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || now - last < 33) return; last = now;
      if (now - lastPing > 4200) { pings.push({ x: px >= 0 ? px : W * 0.82, y: py >= 0 ? py : H * 0.25, t: now }); lastPing = now; }
      while (pings.length && now - pings[0].t > 5000) pings.shift();
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      const off = (scrollY * 0.15) % STEP;
      for (let y = -off; y < H + STEP; y += STEP) {
        for (let x = STEP / 2; x < W; x += STEP) {
          let b = 0;
          for (const p of pings) { const r = (now - p.t) * 0.32, d = Math.hypot(x - p.x, y - p.y); const k = 1 - Math.abs(d - r) / 46; if (k > 0) b = Math.max(b, k * (1 - (now - p.t) / 5000)); }
          g.globalAlpha = 0.22 + b * 0.75;
          g.fillStyle = b > 0.15 ? sig : ink;
          g.fillRect(x - 0.75 - b, y - 0.75 - b, 1.5 + b * 2, 1.5 + b * 2);
        }
      }
      g.globalAlpha = 1;
    };
    raf = requestAnimationFrame(loop);
    const mv = (e: PointerEvent) => { px = e.clientX; py = e.clientY; };
    const click = (e: PointerEvent) => { pings.push({ x: e.clientX, y: e.clientY, t: performance.now() }); };
    addEventListener("resize", size); addEventListener("pointermove", mv, { passive: true }); addEventListener("pointerdown", click, { passive: true }); addEventListener("themechange", colours);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("pointermove", mv); removeEventListener("pointerdown", click); removeEventListener("themechange", colours); };
  }, []);
  return <canvas ref={ref} className="sonar" aria-hidden="true" />;
}
