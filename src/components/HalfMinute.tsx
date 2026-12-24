"use client";
import { useEffect, useRef, useState } from "react";
/** Twenty-eight seconds of things working, for somebody who has twenty-eight seconds. Each line says what you're looking at, takes you to it in the film, and links to the rest. [second, name, what, page] */
const CUTS: [number, string, string, string][] = [
  [0, "Arati, swimming", "Nobody’s steering. December 2026.", "/work/arati/"],
  [5, "A rover arm, typing", "Each letter turns up on the laptop. BRACU Mongol-Tori, February 2025.", "/work/mongol-tori/"],
  [10, "What a robot saw at RoboSub", "It knows where the shark is. It never learnt to draw an arrow, so it says ???.", "/work/duburi/"],
  [15, "Looking for a box", "One of BRACU Duburi’s robots, looking straight down. July 2026.", "/work/duburi/"],
  [19, "Arati, coming apart", "Our own drawings. It goes back together as well.", "/work/arati/#arati-reel"],
  [24, "A rocket engine, lit", "The team’s engine, not mine. I worked on where the rocket goes.", "/work/aerd/"],
];
export default function HalfMinute() {
  const v = useRef<HTMLVideoElement>(null), [at, setAt] = useState(0), [loud, setLoud] = useState(false), mine = useRef(false);
  useEffect(() => { // Plays by itself, silently (there is a score, for whoever asks for it), only while it's on the screen, and never again once somebody has pressed pause.
    const el = v.current!; if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const io = new IntersectionObserver(([e]) => { if (mine.current) return; if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: .4 }); io.observe(el); return () => io.disconnect();
  }, []);
  const go = (s: number) => { const el = v.current!; el.currentTime = s + .02; mine.current = true; void el.play().catch(() => {}); };
  const sound = () => { const el = v.current!; mine.current = true; if (loud) { el.muted = true; return; } el.muted = false; el.volume = 1; el.currentTime = 0; void el.play().catch(() => {}); }; // from the top: the music's cut to the picture
  return (
    <section className="half" aria-labelledby="half-h">
      <div className="media film plate"><span className="glass"><video ref={v} muted loop playsInline controls preload="metadata" poster="/media/archive/half-minute.webp" width={1280} height={720} aria-label="Twenty-eight seconds of robots working. Music, no talking." onVolumeChange={(e) => setLoud(!e.currentTarget.muted && e.currentTarget.volume > 0)} onTimeUpdate={(e) => { const t = e.currentTarget.currentTime, i = CUTS.findLastIndex((c) => t >= c[0]); if (i !== at) setAt(Math.max(0, i)); }} onPointerDown={() => { mine.current = true; }}><source src="/media/archive/half-minute.mp4" type="video/mp4" /></video></span></div>
      <div><h2 id="half-h">Half a minute of it working</h2><p className="half-sound"><button type="button" className="key" aria-pressed={loud} onClick={sound}>{loud ? "Sound off" : "From the top, with sound"}</button></p><ol>{CUTS.map(([s, n, what, h], i) => <li key={s} data-on={i === at || undefined}><button type="button" onClick={() => go(s)} aria-label={`Play from: ${n}`}>{`0:${String(s).padStart(2, "0")}`}</button><p><a href={h}>{n}</a><span>{what}</span></p></li>)}</ol></div>
    </section>
  );
}
