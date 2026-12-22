"use client";
import { useEffect, useRef, useState } from "react";
/** Hold to freeze the camera. The old rule keeps counting a dead picture as "holding still"; the new one stops believing it. */
const STALE = 0.4;
export default function Frozen() {
  const vid = useRef<HTMLVideoElement>(null), cv = useRef<HTMLCanvasElement>(null), t0 = useRef(0), raf = useRef(0);
  const [age, setAge] = useState(-1);
  const [last, setLast] = useState(0);
  const freeze = () => {
    const v = vid.current, c = cv.current; if (!v || !c || t0.current) return;
    c.width = v.videoWidth || 1280; c.height = v.videoHeight || 720;
    if (v.readyState >= 2) c.getContext("2d")!.drawImage(v, 0, 0, c.width, c.height);
    t0.current = performance.now();
    const tick = () => { setAge((performance.now() - t0.current) / 1000); raf.current = requestAnimationFrame(tick); }; tick();
  };
  const thaw = () => { if (!t0.current) return; cancelAnimationFrame(raf.current); setLast((performance.now() - t0.current) / 1000); t0.current = 0; setAge(-1); };
  useEffect(() => {
    const v = vid.current!; const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !still) v.play().catch(() => {}); else { v.pause(); thaw(); } }); io.observe(v);
    addEventListener("pointerup", thaw); addEventListener("pointercancel", thaw); addEventListener("blur", thaw);
    return () => { io.disconnect(); cancelAnimationFrame(raf.current); removeEventListener("pointerup", thaw); removeEventListener("pointercancel", thaw); removeEventListener("blur", thaw); };
  }, []);
  const on = age >= 0, stale = age > STALE;
  return (
    <section className="frozen" data-ground="#0d2023" data-frozen={on || undefined} aria-labelledby="frozen-h">
      <video ref={vid} src="/media/v1/floor.mp4" poster="/media/v1/floor.webp" muted loop playsInline preload="none" aria-label="Pool floor drifting past a downward camera, 2025" />
      <canvas ref={cv} aria-hidden="true" />
      <div className="frozen-words">
        <h2 id="frozen-h">A frozen picture looks exactly like holding still.</h2>
        <div className="frozen-rules">
          <p><span>What my code used to say</span><b>{on ? `Holding still. ${age.toFixed(1)} s and counting.` : last > STALE ? `Held still for ${last.toFixed(1)} s. Well done.` : "Moving."}</b></p>
          <p data-no={stale || undefined}><span>What it says now</span><b>{stale ? "I can’t see. I won’t claim a hold." : on ? "Holding still, maybe." : "Moving."}</b></p>
        </div>
        <div className="frozen-act">
          <button className="grip" onPointerDown={freeze} onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); freeze(); } }} onKeyUp={thaw} onBlur={thaw} onContextMenu={(e) => e.preventDefault()}>{on ? "Now let go" : "Hold to freeze the camera"}</button>
          <p className="small">I found this one by reading, before the water did. <a href="https://github.com/Compasless/arati_ws/commit/e47dd3870a510db14115a53aa7c8edb60a9e5a73">The fix</a> is tested in software, not yet in a pool. The footage is from 2025 and the two answers are acted out here.</p>
        </div>
      </div>
    </section>
  );
}
