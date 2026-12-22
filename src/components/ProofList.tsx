"use client";
import { useState, type ReactNode } from "react";
import type { Proof } from "@/data/home";
import Picto from "./Picto";
/** Claims on the left; on the right, the evidence for whichever one you're on. */
export default function ProofList({ items, plates }: { items: Proof[]; plates: ReactNode[] }) {
  const [at, set] = useState(0);
  return (
    <div className="proof-list">
      <ol>{items.map((p, i) => <li key={p.href} data-on={i === at || undefined}><a href={p.href} onPointerEnter={(e) => e.pointerType === "mouse" && set(i)} onFocus={() => set(i)}><Picto name={p.picto} live={i === at} /><span className="proof-claim">{p.claim}</span><span className="proof-kind">{p.kind}</span></a>{p.img && <div className="proof-inline">{plates[i]}</div>}</li>)}</ol>
      <div className="proof-pane"><div key={at} className="rise">{plates[at]}</div></div>
    </div>
  );
}
