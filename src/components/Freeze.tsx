"use client";
import { useEffect, useRef, useState } from "react";
/** Hold to freeze the camera. The old rule counts a dead picture as "holding still"; the new one stops believing it after 0.4 s. */
const STALE = 0.4;
export default function Freeze() {
  const vid = useRef<HTMLVideoElement>(null), t0 = useRef(0), timer = useRef(0), [age, setAge] = useState(-1), [last, setLast] = useState(0);
  const freeze = () => { if (t0.current) return; vid.current?.pause(); t0.current = performance.now(); const tick = () => setAge((performance.now() - t0.current) / 1000); tick(); timer.current = window.setInterval(tick, 50); }; // a clock, not a frame counter: frames stop on a computer that is still warming up the 3D
  const thaw = () => { if (!t0.current) return; clearInterval(timer.current); setLast((performance.now() - t0.current) / 1000); t0.current = 0; setAge(-1); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) vid.current?.play().catch(() => {}); };
  useEffect(() => {
    const v = vid.current!, still = matchMedia("(prefers-reduced-motion: reduce)").matches, io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !still) v.play().catch(() => {}); else { v.pause(); thaw(); } }); io.observe(v);
    for (const n of ["pointerup", "pointercancel", "blur"]) addEventListener(n, thaw); return () => { io.disconnect(); clearInterval(timer.current); for (const n of ["pointerup", "pointercancel", "blur"]) removeEventListener(n, thaw); };
  }, []);
  const on = age >= 0, stale = age > STALE;
  return (
    <section className="freeze" data-frozen={on || undefined} data-stale={stale || undefined} aria-labelledby="freeze-h">
      <h2 id="freeze-h">A frozen picture looks exactly like holding still</h2>
      <figure className="plate"><video ref={vid} src="/media/v1/floor.mp4" poster="/media/v1/floor.webp" width={640} height={480} muted loop playsInline preload="metadata" aria-label="A pool floor drifting past a camera that points straight down" /><figcaption>Pool floor from a downward camera, 2025. The two answers are acted out here.</figcaption></figure>
      <div className="freeze-side">
        <button type="button" className="push" onPointerDown={freeze} onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); freeze(); } }} onKeyUp={thaw} onBlur={thaw} onContextMenu={(e) => e.preventDefault()}><i />{on ? "Frozen" : "Hold to freeze it"}</button>
        <dl className="freeze-says">
          <div><dt>What my code used to say</dt><dd>{on ? `Holding still, ${age.toFixed(1)} s` : last > STALE ? `Held still for ${last.toFixed(1)} s` : "Moving"}</dd></div>
          <div className="freeze-now"><dt>What it says now</dt><dd>{stale ? "I can’t see" : on ? "Holding still, maybe" : "Moving"}</dd></div>
        </dl>
        <p>I found this by reading, before the water did. <a href="https://github.com/Compasless/arati_ws/commit/e47dd3870a510db14115a53aa7c8edb60a9e5a73">The fix</a> is tested in software, not yet in a pool.</p>
      </div>
    </section>
  );
}
