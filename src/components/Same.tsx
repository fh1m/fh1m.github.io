"use client";
import { useEffect, useRef, useState } from "react";
import { same } from "@/data/why";
/** One sentence that stays the same while the machine in it changes. Only the words that differ roll over, so the eye goes to what grew up. */
export default function Same() {
  const [at, set] = useState(0), box = useRef<HTMLDivElement>(null), touched = useRef(false), s = same[at], n = same.length - 1;
  const go = (i: number) => { touched.current = true; set(Math.max(0, Math.min(n, i))); };
  // It plays through once, the first time it is seen, so nobody has to guess that it moves. A hand on it stops that for good.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; let t = 0;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); t = window.setInterval(() => { if (touched.current) return clearInterval(t); set((a) => { if (a >= n) { clearInterval(t); return a; } return a + 1; }); }, 3200); }, { threshold: .6 }); io.observe(box.current!); return () => { io.disconnect(); clearInterval(t); };
  }, [n]);
  const Word = ({ children }: { children: string }) => <span className="same-word"><b key={children}>{children}</b></span>;
  return (
    <div className="same" ref={box}>
      <p className="same-when">{s.when}, <Word>{s.what}</Word></p>
      <p className="same-say"><Word>{s.hears}</Word> listens. <Word>{s.picks}</Word> decides. <Word>{s.moves}</Word> {/s$/.test(s.moves) ? "move" : "moves"}.</p>
      <p className="same-taught" key={at} aria-live="polite">{s.taught} <a href={s.href}>{s.link}</a></p>
      <label className="same-run"><span className="sr">From childhood to now</span><input type="range" min={0} max={n} step={1} value={at} aria-valuetext={`${s.when}, ${s.what}`} style={{ "--v": at / n } as React.CSSProperties} onPointerDown={() => { touched.current = true; }} onChange={(e) => go(+e.target.value)} /><span aria-hidden="true"><i>A kid with a screwdriver</i><i>Nobody on the stick</i></span></label>
    </div>
  );
}
