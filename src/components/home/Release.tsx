"use client";
import { useEffect, useRef, useState } from "react";
/**
 * The opening. Hands hold a robot; the film waits on that frame; you let go; it leaves.
 * The film pauses itself at HOLD so the visitor is the one who releases it.
 */
const HOLD = 3.1, IDLE = 5000;
export default function Release({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const gone = useRef(false);
  const [state, set] = useState<"held" | "gone" | "done">("held");
  const release = () => {
    const v = ref.current; if (!v) return;
    clearTimeout(timer.current);
    if (state === "done") { gone.current = false; v.currentTime = 0; set("held"); v.play().catch(() => {}); arm(); return; }
    gone.current = true; set("gone");
    if (v.currentTime < HOLD) v.currentTime = HOLD;
    v.play().catch(() => {});
  };
  const arm = () => { timer.current = setTimeout(() => { gone.current = true; set("gone"); ref.current?.play().catch(() => {}); }, IDLE + HOLD * 1000); };
  useEffect(() => {
    const v = ref.current; if (!v) return;
    const tick = () => { if (!gone.current && v.currentTime >= HOLD) v.pause(); };
    const end = () => set("done");
    v.addEventListener("timeupdate", tick); v.addEventListener("ended", end);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { v.play().catch(() => {}); arm(); }
    return () => { clearTimeout(timer.current); v.removeEventListener("timeupdate", tick); v.removeEventListener("ended", end); };
  }, []);
  return (
    <section className="release" data-ground="#12211a" data-state={state}>
      <video ref={ref} muted playsInline preload="auto" aria-label="Seen from directly above: a pair of hands holds a small yellow and black underwater robot at the surface, then lets it go and it drives away.">
        <source media="(max-aspect-ratio: 4/5)" src="/media/v1/release-tall.mp4" type="video/mp4" />
        <source src="/media/v1/release-wide.mp4" type="video/mp4" />
      </video>
      <picture className="release-still" aria-hidden="true">
        <source media="(max-aspect-ratio: 4/5)" srcSet="/media/v1/release-tall.webp" />
        <img src="/media/v1/release-wide.webp" alt="" fetchPriority="high" />
      </picture>
      <div className="release-words">
        {children}
        <div className="release-act">
          <button className="grip" onClick={release} disabled={state === "gone"}>{state === "held" ? "Let go" : state === "gone" ? "It’s on its own" : "Hold it again"}</button>
          <a href="#proof">See the proof</a>
          <a href="/cv/">Résumé</a>
        </div>
      </div>
    </section>
  );
}
