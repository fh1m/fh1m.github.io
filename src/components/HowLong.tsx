"use client";
import { useMemo, useState, type CSSProperties } from "react";
export interface Read { slug: string; title: string; minutes: number; chapter: string; colour: string; ink: string }
const WAIT: [number, string][] = [[2, "The kettle’s on."], [5, "The bus is late."], [10, "This meeting could’ve been an email."], [20, "Lunch, and nobody’s about."], [30, "A train, then."]];
/** Try a few shuffles and keep the one that leaves the least time over. The same time and turn always give the same answer, so the server and the browser agree. */
function pick(all: Read[], time: number, turn: number) {
  let x = time * 7919 + turn * 104729 + 1; const next = () => (x = (x * 48271) % 2147483647) / 2147483647; let best: Read[] = [], used = 0;
  for (let go = 0; go < 24; go++) {
    const pool = [...all]; for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const got: Read[] = []; let sum = 0; for (const n of pool) if (got.length < 8 && sum + n.minutes <= time && got.filter((g) => g.chapter === n.chapter).length < (time > 18 ? 2 : 1)) { got.push(n); sum += n.minutes; }
    if (sum > used) { best = got; used = sum; }
  }
  return { best, left: time - used };
}
/** How long have you got? A bar of time, filled with things to read. */
export default function HowLong({ reads }: { reads: Read[] }) {
  const [time, setTime] = useState(10), [turn, setTurn] = useState(0), { best, left } = useMemo(() => pick(reads, time, turn), [reads, time, turn]), m = (n: number) => `${n} minute${n === 1 ? "" : "s"}`;
  return (
    <section className="x howlong" aria-labelledby="howlong-h">
      <div className="howlong-ask">
        <h2 id="howlong-h">How long have you got?</h2>
        <div className="ctl"><label htmlFor="howlong-t">{WAIT.find(([n]) => time <= n)![1]}</label><output htmlFor="howlong-t">{m(time)}</output><input id="howlong-t" type="range" min={1} max={30} step={1} value={time} aria-valuetext={m(time)} onChange={(e) => setTime(+e.target.value)} /></div>
        <button type="button" className="key" onClick={() => setTurn(turn + 1)} disabled={!best.length}>Something else</button>
      </div>
      <div className="howlong-get" aria-live="polite">
        <div className="howlong-bar" aria-hidden="true">{best.map((n) => <i key={n.slug} style={{ flexGrow: n.minutes, "--c": n.colour, "--k": n.ink } as CSSProperties}>{n.minutes}</i>)}{left > 0 && <i data-left style={{ flexGrow: left }}>{left}</i>}</div>
        <ul>
          {best.map((n) => <li key={n.slug} style={{ "--c": n.colour } as CSSProperties}><a href={`/notes/${n.slug}/`} data-carry>{n.title}</a><span>{n.chapter}, {m(n.minutes)}</span></li>)}
          {!best.length && <li style={{ "--c": "#8fa3b5" } as CSSProperties}><a href="/lessons/">One thing I was wrong about</a><span>They’re all shorter than a kettle.</span></li>}
          {left > 0 && <li data-left><span>{best.length ? `${left === 1 ? "A minute" : m(left)} over, for looking out of the window.` : "The notes start at " + m(Math.min(...reads.map((r) => r.minutes))) + "."}</span></li>}
        </ul>
      </div>
    </section>
  );
}
