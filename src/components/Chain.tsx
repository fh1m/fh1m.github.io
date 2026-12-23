"use client";
import { useEffect, useRef, useState } from "react";
import { chain } from "@/data/chain";
import Picto from "./Picto";
/** The whole robot as one length of cable. A pulse walks it until someone takes over. */
export default function Chain() {
  const [on, setOn] = useState(0), [mine, setMine] = useState(false), ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (mine || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setInterval> | undefined; const io = new IntersectionObserver(([e]) => { clearInterval(t); if (e.isIntersecting) t = setInterval(() => setOn((v) => (v + 1) % chain.length), 3200); }, { threshold: .45 });
    io.observe(ref.current!); return () => { io.disconnect(); clearInterval(t); };
  }, [mine]);
  const go = (i: number, focus?: boolean) => { const n = (i + chain.length) % chain.length; setMine(true); setOn(n); if (focus) ref.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[n]?.focus(); };
  const c = chain[on], out = c.href.startsWith("http");
  return (
    <section className="chain" ref={ref} aria-labelledby="chain-h" style={{ "--at": on, "--n": chain.length } as React.CSSProperties}>
      <h2 id="chain-h">Ours from light to push</h2>
      <p className="chain-lede">We buy sensors, chips and motors. What they do next is our own work, or open source we can open. When the robot is wrong there’s no supplier to blame. Annoying, and the whole point.</p>
      <div className="chain-row" role="tablist" aria-label="From the camera to the propeller">
        <span className="chain-wire" aria-hidden="true" />
        {chain.map((l, i) => <button key={l.id} role="tab" id={`chain-${l.id}`} aria-selected={i === on} aria-controls="chain-panel" tabIndex={i === on ? 0 : -1} data-past={i < on || undefined} onClick={() => go(i)} onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); go(i + d, true); } }}><Picto name={l.picto} live={i === on} /><b>{l.name}</b></button>)}
      </div>
      <div className="chain-say" role="tabpanel" id="chain-panel" aria-labelledby={`chain-${c.id}`} key={c.id}>
        <p>{c.line}</p><p className="soft">{c.who}</p><p className="go"><a href={c.href} rel={out ? "noopener" : undefined}>{c.at}</a></p>
      </div>
      <p className="small chain-more">The code in every layer is public and licensed. <a href="/notes/compasless-photon-to-thrust/">Why we went that far down</a></p>
    </section>
  );
}
