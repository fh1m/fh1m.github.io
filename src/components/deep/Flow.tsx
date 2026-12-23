"use client";
import { useEffect, useRef, useState } from "react";
/** How a thing is put together: boxes on a wire, in the order the data goes. A bead runs along it; press a box to read what happens there. `mine` marks the parts I wrote. */
export interface Stop { name: string; does: string; mine?: boolean; rate?: string }
export default function Flow({ stops, title, note, legend = "The parts I wrote" }: { stops: Stop[]; title: string; note?: string; legend?: string }) {
  const [on, setOn] = useState(0), [mine, setMine] = useState(false), ref = useRef<HTMLElement>(null), some = stops.some((s) => s.mine) && stops.some((s) => !s.mine);
  useEffect(() => {
    if (mine || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setInterval> | undefined; const io = new IntersectionObserver(([e]) => { clearInterval(t); if (e.isIntersecting) t = setInterval(() => setOn((v) => (v + 1) % stops.length), 3000); }, { threshold: .5 });
    io.observe(ref.current!); return () => { io.disconnect(); clearInterval(t); };
  }, [mine, stops.length]);
  const go = (i: number, focus?: boolean) => { const n = (i + stops.length) % stops.length; setMine(true); setOn(n); if (focus) ref.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[n]?.focus(); };
  const s = stops[on];
  return (
    <figure className="flow wide" ref={ref} style={{ "--at": on, "--n": stops.length } as React.CSSProperties}>
      <figcaption>{title}{some && <span className="flow-key"><i />{legend}</span>}</figcaption>
      <div className="flow-row" role="tablist" aria-label={title}><span className="flow-wire" aria-hidden="true"><i /></span>
        {stops.map((q, i) => <button key={q.name} role="tab" aria-selected={i === on} tabIndex={i === on ? 0 : -1} data-mine={q.mine || undefined} data-past={i < on || undefined} onClick={() => go(i)} onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); go(i + d, true); } }}><b>{q.name}</b>{q.rate && <> <small>{q.rate}</small></>}</button>)}
      </div>
      <div className="flow-say" role="tabpanel" key={on}><b>{s.name}</b><p dangerouslySetInnerHTML={{ __html: s.does }} /></div>
      {note && <p className="flow-note">{note}</p>}
    </figure>
  );
}
