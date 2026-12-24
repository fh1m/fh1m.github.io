"use client";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Card } from "@/lib/cards";
import Picto from "./Picto";
import Window from "./Window";
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** All work. The filter lives in the address (?show=vision), so it can be linked to and is still there when you come back; so is your place on the page. */
export default function Rack({ cards, kinds }: { cards: Card[]; kinds: [string, string][] }) {
  const [show, set] = useState("all"), root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const read = () => { const k = new URLSearchParams(location.search).get("show"); return k && kinds.some(([id]) => id === k) ? k : "all"; };
    const back = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "back_forward", y = sessionStorage.getItem("work-y");
    flush(() => set(read())); if (back && y) scrollTo({ top: +y, behavior: "instant" });
    const keep = () => sessionStorage.setItem("work-y", String(scrollY)), pop = () => set(read()); addEventListener("pagehide", keep); addEventListener("popstate", pop); return () => { removeEventListener("pagehide", keep); removeEventListener("popstate", pop); };
  }, [kinds]);
  const flush = (f: () => void) => queueMicrotask(() => flushSync(f));
  const pick = (k: string) => {
    const go = () => { flushSync(() => set(k)); history.replaceState(null, "", k === "all" ? location.pathname : `?show=${k}`); };
    if (calm() || !document.startViewTransition) return go();
    // Only what is on screen gets its own transition, or thirty layers would have to move at once.
    const lis = [...root.current!.querySelectorAll<HTMLElement>(".rack > li")]; const name = (on: boolean) => lis.forEach((l) => { const r = l.getBoundingClientRect(); l.style.viewTransitionName = on && !l.hidden && r.bottom > 0 && r.top < innerHeight ? `card-${l.dataset.slug}` : ""; });
    name(true); const t = document.startViewTransition(() => { name(false); go(); name(true); }); t.ready.catch(() => {}); /* a second tap cuts the first one short, which is fine */ t.finished.finally(() => name(false));
  };
  const n = cards.filter((c) => show === "all" || c.kind.includes(show)).length;
  // The last rows are dealt again so they always end at the edge, whatever the filter leaves.
  const left = Math.max(0, n - 2) % 4, spanAt = (i: number) => { const last = n - i; return i < 2 ? undefined : left === 3 && last <= 3 ? 4 : left === 2 && last <= 2 ? 6 : left === 1 && n >= 7 && last <= 5 ? (last > 3 ? 6 : 4) : undefined; };
  let seen = 0;
  return (
    <div ref={root}>
      <div className="sieve"><div role="group" aria-label="Show">{[["all", "All"], ...kinds].map(([k, t]) => <button key={k} type="button" className="key" aria-pressed={show === k} onClick={() => pick(k)}>{t}</button>)}</div><p aria-live="polite">{show === "all" ? `All ${n}` : `${n} of ${cards.length}`}</p></div>
      <ul className="rack">{cards.map((c) => { const on = show === "all" || c.kind.includes(show), big = on && seen < 2, span = on ? spanAt(seen) : undefined; if (on) seen++; return (
        <li key={c.slug} data-slug={c.slug} data-big={big || undefined} data-span={span} hidden={!on}>
          <a className="card" href={c.href} data-carry data-tone={c.slug}><Window c={c} eager={seen < 5} />
            <span className="card-words"><b>{c.title}{c.bn && <span lang="bn">{c.bn}</span>}</b><Picto name={c.slug} /><span className="card-line">{c.line}</span><span className="card-how">{c.when}. {c.how}.</span></span></a>
        </li>); })}</ul>
    </div>
  );
}
