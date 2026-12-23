"use client";
import { useEffect, useRef, useState } from "react";
/** The 404: a cable that has come out of its socket. Drag the plug back in, or press the button, and you're home. */
export default function Loose() {
  const svg = useRef<SVGSVGElement>(null), [at, set] = useState({ x: 700, y: 250 }), [held, hold] = useState(false), home = { x: 1010, y: 130 }, near = Math.hypot(at.x - home.x, at.y - home.y) < 70;
  const go = () => { set(home); hold(false); setTimeout(() => { location.href = "/"; }, 420); };
  useEffect(() => {
    if (!held) return; const move = (e: PointerEvent) => { const r = svg.current!.getBoundingClientRect(); set({ x: (e.clientX - r.left) / r.width * 1200, y: (e.clientY - r.top) / r.height * 380 }); }, up = () => { hold(false); if (near) go(); else set({ x: 700, y: 250 }); };
    addEventListener("pointermove", move); addEventListener("pointerup", up); return () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
  });
  return (
    <div className="loose">
      <svg ref={svg} viewBox="0 0 1200 380" role="img" aria-label="A blue cable that has come out of its socket">
        <circle cx={home.x} cy={home.y} r="62" fill="#16222e" /><circle cx={home.x} cy={home.y} r="44" fill="#000" stroke={near ? "#0a68ff" : "#5b7690"} strokeWidth="8" /><circle cx={home.x} cy={home.y} r="12" fill="#22384c" />
        <path d={`M-20 90C260 90 ${at.x - 420} ${at.y + 160} ${at.x - 60} ${at.y}`} fill="none" stroke="#0a68ff" strokeWidth="16" strokeLinecap="round" style={{ transition: held ? undefined : "d .4s var(--lift)" }} />
        <g onPointerDown={(e) => { e.preventDefault(); hold(true); }} style={{ transform: `translate(${at.x}px, ${at.y}px)`, transition: held ? undefined : "transform .4s var(--lift)", cursor: held ? "grabbing" : "grab", touchAction: "none" }}><g className={held || near ? undefined : "spark"}><rect x="-70" y="-26" width="66" height="52" rx="12" fill="#edf3f8" /><rect x="-6" y="-11" width="42" height="22" rx="6" fill="#8fa6ba" /></g><rect x="-110" y="-60" width="190" height="120" fill="transparent" /></g>
      </svg>
      <p className="go"><a href="/" onClick={(e) => { e.preventDefault(); go(); }}>Plug it back in</a><a href="/work/">All the work</a><a href="/notes/">Notes</a></p>
    </div>
  );
}
