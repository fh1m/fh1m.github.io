"use client";
import { useState } from "react";
import type { Card } from "@/lib/cards";
import Picto from "./Picto";
import Window from "./Window";
/** Every project as a key, and one window. Point at a key to look, press it to go. */
export default function Shelf({ cards }: { cards: Card[] }) {
  const [at, set] = useState(1), c = cards[at];
  return (
    <div className="shelf-in">
      <ul>{cards.map((q, i) => <li key={q.slug}><a href={q.href} data-on={i === at || undefined} onPointerEnter={(e) => e.pointerType === "mouse" && set(i)} onFocus={() => set(i)}><Picto name={q.slug} live={i === at} /><b>{q.title}</b></a></li>)}<li className="shelf-all" style={{ "--rest": 8 - cards.length % 8 } as React.CSSProperties}><a href="/work/"><b>See them all</b></a></li></ul>
      <a className="card shelf-window" href={c.href} data-carry tabIndex={-1} aria-hidden="true"><span key={c.slug} className="shelf-pane"><Window c={{ ...c, img2: undefined }} eager /></span><span className="card-words"><b>{c.title}{c.bn && <span lang="bn">{c.bn}</span>}</b><span className="card-line">{c.line}</span><span className="card-how">{c.when}. {c.how}.</span></span></a>
    </div>
  );
}
