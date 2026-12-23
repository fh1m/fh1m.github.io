"use client";
import { useState } from "react";
/** A decision, before you know how it went. The visitor picks one; then they see which one I took and what it cost. `took` is 0 or 1. */
const plain = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
export interface Choice { ask: string; options: [string, string]; took: 0 | 1; why: string; cost?: string }
export default function Choices({ items, title = "What would you have done?" }: { items: Choice[]; title?: string }) {
  const [pick, setPick] = useState<Record<number, 0 | 1>>({}), done = Object.keys(pick).length, same = items.filter((c, i) => pick[i] === c.took).length;
  return (
    <section className="choices wide" aria-label={title}>
      <header><h3>{title}</h3><p aria-live="polite">{done === 0 ? "Pick one. Then see what I did." : done < items.length ? `${same} of ${done} the same as me.` : same === items.length ? "All the same. We should talk." : same === 0 ? "Not one the same. We should definitely talk." : `${same} of ${items.length} the same as me. One of us is wrong about the rest.`}</p></header>
      <ol>{items.map((c, i) => { const p = pick[i], shown = p !== undefined; return (
        <li key={c.ask} data-shown={shown || undefined}><p className="choice-ask" dangerouslySetInnerHTML={{ __html: c.ask }} />
          <div className="choice-two" role="group" aria-label={plain(c.ask)}>{c.options.map((o, k) => <button key={o} type="button" aria-pressed={p === k} data-took={(shown && k === c.took) || undefined} onClick={() => setPick((q) => ({ ...q, [i]: k as 0 | 1 }))}>{o}</button>)}</div>
          <div className="choice-why" hidden={!shown}><p><b>I took “{c.options[c.took]}”.</b> <span dangerouslySetInnerHTML={{ __html: c.why }} /></p>{c.cost && <p className="choice-cost"><b>What it cost.</b> <span dangerouslySetInnerHTML={{ __html: c.cost }} /></p>}</div>
        </li>); })}</ol>
      <noscript><ul>{items.map((c) => <li key={c.ask}>{plain(c.ask)} I took “{c.options[c.took]}”. <span dangerouslySetInnerHTML={{ __html: c.why }} /></li>)}</ul></noscript>
    </section>
  );
}
