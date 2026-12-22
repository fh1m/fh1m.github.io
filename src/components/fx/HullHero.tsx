"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

const HullScene = dynamic(() => import("./HullScene"), { ssr: false });

const CALLOUTS: [string, string, string][] = [
  ["Envelope", "702 × 176 × 172 mm", "40 bodies in the CAD"],
  ["Dry volume", "3.310 L", "the pressure can is all the buoyancy"],
  ["Thrusters", "⌀ 84 mm", "4 tunnels + 1 axial in this design"],
  ["Board", "500 Hz", "Hengla on SROT · Rakibul Islam"],
  ["Compute", "Pi + Hailo-8", "Kutum · the autonomy I write"],
];

export function HullHero() {
  const explode = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const onReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    try { if (!document.createElement("canvas").getContext("webgl2")) setWebgl(false); } catch { setWebgl(false); }
    const on = () => { const r = box.current?.getBoundingClientRect(); if (!r) return; explode.current = Math.max(0, Math.min(1, (-r.top + 80) / (r.height * 0.9))); };
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <figure className="hull">
      <div className="hull-stage fig-frame" ref={box}>
        <span className="mk" aria-hidden="true" />
        <p className="hull-hud hull-hud-l lbl">Arati · CAD · hidden-line</p>
        <p className="hull-hud hull-hud-r lbl lbl-sig">drag · scroll</p>
        {webgl ? <div className="hull-canvas" data-ready={ready}><HullScene explode={explode} onReady={onReady} /></div> : null}
        <img className="hull-still" src="/media/arati-docs/arati-iso.webp" width={2000} height={953} alt="Arati's hull CAD, isometric view" data-hide={webgl && ready} />
      </div>
      <ul className="hull-callouts" aria-label="From the CAD and the stack">
        {CALLOUTS.map(([k, v, d]) => (
          <li key={k}><span className="lbl">{k}</span><b>{v}</b><span>{d}</span></li>
        ))}
      </ul>
      <figcaption><span className="fig-id">Fig 00</span><span>Arati&apos;s hull from its own CAD, packed by <a href="https://github.com/Compasless/arati_ws">arati_ws</a>. This is the earlier five-thruster design; the hull that swam in December has seven. Drag to turn it, scroll to take it apart.</span></figcaption>
    </figure>
  );
}
