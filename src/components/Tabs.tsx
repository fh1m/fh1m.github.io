"use client";
import { useId, useState } from "react";
import type { Tab } from "@/data/work";
/** One frame, several pictures, a key for each. The next picture is drawn in the way a rolling shutter reads one. */
export default function Tabs({ title, items, credit, size, start = 0 }: { /** Which one is showing at first. A page doesn’t open on the picture it already has at the top. */ start?: number; title: string; items: Tab[]; credit?: string; size: { width: number; height: number }[] }) {
  const [at, set] = useState(start), id = useId(), t = items[at], tall = Math.max(...size.map((s) => s.height / s.width)), wide = Math.max(...size.map((s) => s.width));
  return (
    <section className="tabs" aria-labelledby={`${id}h`}>
      <div className="tab-side">
        <h2 id={`${id}h`}>{title}</h2>
        <div className="tab-keys" role="group" aria-label={title}>{items.map((q, i) => <button key={q.src} type="button" className="key" aria-pressed={i === at} onClick={() => set(i)}>{q.name}</button>)}</div>
        <p className="tab-says" aria-live="polite">{t.says}{credit && <span className="credit">{credit}</span>}</p>
      </div>
      <figure className="plate" style={{ "--w": `${Math.min(1100, wide)}px`, "--r": (1 / tall).toFixed(3) } as React.CSSProperties}>
        <a className="glass" href={t.src} data-zoom={size[at].width} aria-label={`Enlarge: ${t.alt}`} style={{ aspectRatio: `${size[at].width} / ${size[at].height}` }}><img key={t.src} className="tab-in" src={t.src} alt={t.alt} width={size[at].width} height={size[at].height} loading="lazy" /></a>
      </figure>
    </section>
  );
}
