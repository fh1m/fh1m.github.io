"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Picto from "./Picto";
export interface Row { href: string; title: string; line: string; meta: string; tag?: string; picto?: string; bn?: string; group?: string }
/** The index for work, notes and now. Names are the interface; the pane is whatever the name you're on stands for. */
export default function Index({ rows, panes, size = "l" }: { rows: Row[]; panes?: (ReactNode | null)[]; size?: "l" | "m" }) {
  const ul = useRef<HTMLUListElement>(null), hover = useRef(false), [at, set] = useState(0);
  useEffect(() => {
    const lis = [...ul.current!.children], io = new IntersectionObserver((es) => { if (!hover.current) for (const e of es) if (e.isIntersecting) set(lis.indexOf(e.target)); }, { rootMargin: "-40% 0px -58% 0px" });
    lis.forEach((l) => io.observe(l)); const free = () => { hover.current = false; }; addEventListener("scroll", free, { passive: true }); return () => { io.disconnect(); removeEventListener("scroll", free); };
  }, []);
  const go = (i: number) => { hover.current = true; set(i); }, r = rows[at];
  return (
    <div className="index" data-size={size}>
      <ul ref={ul}>{rows.map((q, i) => (
        <li key={q.href} data-on={i === at || undefined}>{q.group && <h2>{q.group}</h2>}
          <a href={q.href} onPointerEnter={(e) => e.pointerType === "mouse" && go(i)} onFocus={() => go(i)}>{q.picto && <Picto name={q.picto} live={i === at} className="index-own" />}<b>{q.title}</b>{q.tag && <span className="index-tag">{q.tag}</span>}<span className="index-line">{q.line}</span></a></li>))}</ul>
      <div className="index-pane"><div className="rise" key={at}>
        {r.picto && <Picto name={r.picto} live />}{panes?.[at]}
        <div className="index-words">{r.bn && <p lang="bn">{r.bn}</p>}<p>{r.line}</p><p className="soft">{r.meta}</p></div>
      </div></div>
    </div>
  );
}
