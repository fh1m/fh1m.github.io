"use client";
import { useEffect, useState } from "react";
/** Whether somebody in another time zone and Fahim are up at the same time. The bars are his public commits by hour in Dhaka (lib/commits.ts), so it isn't a promise, it's a record. */
const H = (h: number) => `${((h + 11) % 12) + 1} ${h < 12 ? "am" : "pm"}`;
export default function Awake({ hours, total }: { hours: number[]; total: string }) {
  const [at, setAt] = useState<{ h: number; clock: string; off: number } | null>(null), top = Math.max(...hours);
  useEffect(() => { const go = () => { const n = new Date(), clock = n.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" }); setAt({ h: +clock.slice(0, 2), clock, off: 6 + n.getTimezoneOffset() / 60 }); }; go(); const t = setInterval(go, 20_000); return () => clearInterval(t); }, []);
  const off = at?.off ?? 0, desk = (h: number) => { const l = (h - off + 48) % 24; return at !== null && l >= 9 && l < 17; }, both = hours.reduce((s, v, h) => s + (desk(h) ? v : 0), 0), gap = Math.abs(off), say = `${gap % 1 ? gap.toFixed(1) : gap} hour${gap === 1 ? "" : "s"}`;
  return (
    <div className="awake">
      <div><p className="awake-now">{at ? <>It’s <b>{at.clock}</b> where I am.</> : <>I’m in Dhaka, UTC+6.</>}</p>
        <p>{at ? (off === 0 ? "The same as where you are. That’s handy." : `That’s ${say} ${off > 0 ? "ahead of" : "behind"} you.`) : "The bars are my public commits, by the hour."} {at && <>I’ve made <b>{hours[at.h]}</b> of my {total} public changes between {H(at.h)} and {H((at.h + 1) % 24)}, so {hours[at.h] > 150 ? "I’m probably up." : "I might be up."}</>}</p>
        <p className="soft">{at && off !== 0 ? <>Your nine to five’s the lit part. {both} of them happened in there.</> : "There isn’t an hour I haven’t worked in. I’m not recommending it."}</p></div>
      <ol aria-hidden="true">{hours.map((v, h) => <li key={h} data-desk={desk(h) || undefined} data-now={at?.h === h || undefined}><i style={{ "--k": v / top } as React.CSSProperties} />{h % 6 === 0 && <span>{h}:00</span>}</li>)}</ol>
    </div>
  );
}
