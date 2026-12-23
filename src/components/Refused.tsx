"use client";
import { useState } from "react";
import { refused } from "@/data/thinking";
/** Switches that don't stay on. Pressing one tries it, it clicks back off, and the reason appears. */
export default function Refused() {
  const [open, set] = useState<number[]>([]), [on, flip] = useState(-1);
  const press = (i: number) => { flip(i); setTimeout(() => flip(-1), 420); set((o) => o.includes(i) ? o : [...o, i]); };
  return <ul className="refused">{refused.map((r, i) => <li key={r.want} data-open={open.includes(i) || undefined}><button type="button" aria-expanded={open.includes(i)} onClick={() => press(i)}><i aria-hidden="true" data-on={on === i || undefined} />{r.want}</button><div className="refused-why"><p>{r.why}</p><p className="small">{r.proof}. <a href={r.href}>Why</a></p></div></li>)}</ul>;
}
