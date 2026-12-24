"use client";
import { useRef, useState } from "react";
/** A bug, one commit at a time. The next one stays shut until you ask, because that is how it felt. Without scripts they are all open. */
export interface Shown { hash: string; href: string; says: string; day: string; time: string; gap: string | null; kind: "guess" | "gone" | "found" | "plain"; note: string }
export interface Told { id: string; tone: string; title: string; lead: string; steps: Shown[]; end: string }
const KIND = { guess: "Wrong guess", gone: "Not that", found: "Found it", plain: "" };
function One({ t }: { t: Told }) {
  const [n, setN] = useState(1), list = useRef<HTMLOListElement>(null), done = n >= t.steps.length, next = t.steps[n];
  const more = (to: number) => { setN(to); requestAnimationFrame(() => { const li = list.current?.children[to - 1] as HTMLElement | undefined; li?.querySelector("a")?.focus({ preventScroll: true }); li?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }); };
  return (
    <section className="trail" id={t.id} data-tone={t.tone} data-done={done || undefined} aria-labelledby={`${t.id}-h`}>
      <header><h3 id={`${t.id}-h`}>{t.title}</h3><p>{t.lead}</p></header>
      <ol ref={list}>{t.steps.map((s, i) => <li key={s.hash} data-kind={s.kind} data-shut={i >= n || undefined}>
        <p className="trail-when">{s.gap ? <b>{s.gap}</b> : <b>{s.day}</b>}<span>{s.gap && /day|month|year/.test(s.gap) ? `${s.day}, ` : ""}{s.time}</span></p>
        <div><blockquote><a href={s.href}>{s.says}</a></blockquote><p className="trail-note">{KIND[s.kind] && <b>{KIND[s.kind]}. </b>}{s.note}</p></div></li>)}</ol>
      {done ? <p className="trail-end">{t.end}</p> : <p className="trail-more"><button type="button" onClick={() => more(n + 1)}>{next.gap}…</button>{t.steps.length - n > 1 && <button type="button" className="trail-all" onClick={() => more(t.steps.length)}>Tell me how it ends</button>}</p>}
      <noscript><p className="trail-end">{t.end}</p></noscript>
    </section>
  );
}
export default function Trails({ all }: { all: Told[] }) { return <div className="trails">{all.map((t) => <One key={t.id} t={t} />)}</div>; }
