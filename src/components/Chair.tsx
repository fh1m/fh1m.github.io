"use client";
import { useEffect, useRef, useState } from "react";
import { cases, type Case } from "@/data/thinking";
import Picto from "./Picto";

/* One drawing per case. `ok` is true once the visitor has found the cause, and the drawing then behaves. */
function Backwards({ ok }: { ok: boolean }) {
  const [p, set] = useState({ x: 0, a: 0, said: "Try the stick." }), sign = ok ? 1 : -1;
  const go = (word: string, x: number, a: number) => set((o) => ({ x: Math.max(-90, Math.min(90, o.x + sign * x)), a: o.a + sign * a, said: ok ? `You asked for ${word}. You got ${word}.` : `You asked for ${word}. Sorry.` }));
  return <><svg viewBox="0 0 480 300"><rect x="6" y="6" width="468" height="288" rx="14" fill="#06202c" /><path d="M240 40v220M60 150h360" stroke="#ffffff14" strokeWidth="2" /><path d="m240 24 12 18h-24Z" fill="#fff" opacity=".5" /><g style={{ transform: `translate(240px, ${150 - p.x}px) rotate(${p.a}deg)`, transition: "transform .7s var(--lift)" }}><rect x="-34" y="-46" width="68" height="92" rx="12" fill="#edf3f8" /><circle r="13" cy="-24" fill="#000" /><circle r="6" cy="-24" fill="var(--signal)" />{[[-46, -34], [46, -34], [-46, 34], [46, 34]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="15" fill="none" stroke="#edf3f8" strokeWidth="6" />)}</g></svg>
    <div className="chair-stick">{([["Forward", 45, 0], ["Back", -45, 0], ["Left", 0, -45], ["Right", 0, 45]] as const).map(([w, x, a]) => <button key={w} type="button" className="key" onClick={() => go(w.toLowerCase(), x, a)}>{w}</button>)}<span aria-live="polite">{p.said}</span></div></>;
}
const Empty = ({ ok }: { ok: boolean }) => <svg viewBox="0 0 480 300"><rect y="196" width="480" height="10" fill="#1c2b3b" />{[0, 1, 2, 3].map((i) => <g key={i} className="belt" style={{ animationDelay: `${-i * .9}s` }}><rect y="150" width="58" height="44" rx="4" fill="#edf3f8" /><path d="m8 186 14-18 10 11 8-8 12 15Z" fill="#0a68ff" /></g>)}<g className="lid" data-ok={ok || undefined}><rect x="190" y="84" width="116" height="122" rx="10" fill="#22384c" /><circle cx="216" cy="110" r="7" fill="#6cb0ff" /><circle cx="238" cy="110" r="7" fill="#6cb0ff" /><circle cx="260" cy="110" r="7" fill="#6cb0ff" /></g>{ok && <g><rect x="194" y="112" width="108" height="92" rx="8" fill="#000" stroke="#6cb0ff" strokeWidth="2" strokeDasharray="7 7" /><text x="248" y="164" textAnchor="middle" fill="#edf3f8" fontSize="16">Nobody home</text></g>}<text x="400" y="180" textAnchor="middle" fill="#a2b1c0" fontSize="17">Found: nothing</text><text x="96" y="238" textAnchor="middle" fill="#a2b1c0" fontSize="15">30 pictures a second</text></svg>;
const Blur = ({ ok }: { ok: boolean }) => <svg viewBox="0 0 480 300"><g className="wave">{Array.from({ length: 13 }, (_, n) => <g key={n} opacity={ok ? (n ? 0 : 1) : .14} style={{ transform: `translateX(${ok ? 0 : (n - 6) * 9}px)`, transition: "transform .6s var(--slide), opacity .4s" }}>{Array.from({ length: 35 }, (_, i) => i % 2 ? null : <rect key={i} x={135 + (i % 7) * 30} y={75 + Math.floor(i / 7) * 30} width="30" height="30" fill="#edf3f8" />)}</g>)}</g><text x="240" y="276" textAnchor="middle" fill="#a2b1c0" fontSize="16">{ok ? "Shutter open for 5 ms" : "Shutter: automatic"}</text></svg>;
const Late = ({ ok }: { ok: boolean }) => <svg viewBox="0 0 480 300">{Array.from({ length: 24 }, (_, i) => { const kept = ok ? i === 23 : i < 4; return <g key={i} style={{ transform: `translate(${34 + (i % 12) * 35}px, ${70 + Math.floor(i / 12) * 84}px)` }}><rect className="late" style={{ transitionDelay: `${i * 18}ms` }} width="29" height="40" rx="3" fill={kept ? "#0a68ff" : "#101a25"} stroke={kept ? "none" : "#31475c"} /><text x="14.5" y="26" textAnchor="middle" fontSize="13" fill={kept ? "#fff" : "#778a9c"}>{i + 1}</text></g>; })}<text x="34" y="46" fill="#a2b1c0" fontSize="16">Pictures taken while the robot was busy</text><text x="34" y="268" fill="#edf3f8" fontSize="16">{ok ? "Lit up is what it kept: the newest." : "Lit up is what it kept: the first four."}</text></svg>;
const Kill = ({ ok }: { ok: boolean }) => <svg viewBox="0 0 480 300"><rect x="20" y="40" width="440" height="220" rx="12" fill="#070d14" stroke="#31475c" />{([["Main battery", "1.39 V"], ["Thruster battery", "--"], ["Leak", "dry"], ["Kill switch", ok ? "unknown" : "clear"]] as const).map(([k, v], i) => <g key={k}><text x="48" y={88 + i * 48} fill="#a2b1c0" fontSize="19">{k}</text><text x="432" y={88 + i * 48} textAnchor="end" fontSize="22" fontWeight="640" fill={ok && (i === 1 || i === 3) ? "#6cb0ff" : "#edf3f8"}>{v}</text></g>)}</svg>;
const Ruler = ({ ok }: { ok: boolean }) => <svg viewBox="0 0 480 300"><rect x="40" y="170" width="400" height="44" rx="4" fill="#edf3f8" />{Array.from({ length: 33 }, (_, i) => <rect key={i} x={48 + i * 12} y="170" width="1.6" height={i % 10 ? 10 : 22} fill="#000" />)}{[0, 10, 20, 30].map((v) => <text key={v} x={48 + v * 12} y="207" textAnchor="middle" fontSize="13" fill="#000">{v}</text>)}<rect x="48" y="128" height="14" rx="7" fill="#0a68ff" style={{ width: ok ? 383 : 22, transition: "width 1s var(--lift)" }} /><g className="slide-rig"><rect x="30" y="84" width="38" height="30" rx="6" fill="#22384c" /><g className={ok ? undefined : "flip"} style={{ transformOrigin: "49px 99px" }}><path d="M40 95h12v-6l10 10-10 10v-6H40Z" fill="#6cb0ff" /></g></g><text x="48" y="256" fill="#a2b1c0" fontSize="16">{ok ? "It says 31.94 cm. The tape says 30." : "It says 2 to 10 % of what the tape says."}</text></svg>;
const DRAW: Record<string, (p: { ok: boolean }) => React.ReactNode> = { backwards: Backwards, empty: Empty, blur: Blur, late: Late, kill: Kill, ruler: Ruler };

function One({ c, next, link, top }: { c: Case; next?: () => void; link?: boolean; top?: boolean }) {
  const H = top ? "h2" : "h3";
  const [tried, set] = useState<number[]>([]), right = c.checks.findIndex((x) => x.right), ok = tried.includes(right), last = tried[tried.length - 1], Draw = DRAW[c.id];
  return (
    <div className="chair-case">
      <div className="chair-draw" role="group" aria-label={`Drawing: ${c.title}`}><Draw ok={ok} /></div>
      <div className="chair-talk">
        <H className="chair-title">{c.title}</H><p>{c.scene}</p>
        <p className="chair-ask">{c.ask}</p>
        <div className="chair-checks">{c.checks.map((k, i) => <button key={k.ask} type="button" data-state={tried.includes(i) ? (k.right ? "right" : "wrong") : undefined} disabled={ok && !tried.includes(i)} aria-pressed={last === i} onClick={() => set((t) => [...t.filter((x) => x !== i), i])}><i aria-hidden="true" />{k.ask}</button>)}</div>
        <div className="chair-finds" aria-live="polite">{last !== undefined && <p key={last}>{c.checks[last].finds}</p>}
          {ok && <><p>{c.cause}</p><p className="chair-rule">{c.rule}</p><p className="go"><a href={c.commit}>The commit</a><a href={`/lessons/${c.lesson}/`}>The write-up</a>{link && <a href="/thinking/">Five more like this</a>}{next && <button type="button" onClick={next}>Next one</button>}</p></>}</div>
      </div>
    </div>
  );
}
/** Sit in the chair: the visitor gets what I had, in the order I had it, and chooses what to check. `only` shows a single case (the home page). */
/** `top` when nothing above it on the page is a second-level heading. */
export default function Chair({ only, top }: { only?: string; top?: boolean }) {
  const [at, set] = useState(only ?? cases[0].id), box = useRef<HTMLDivElement>(null), i = cases.findIndex((c) => c.id === at);
  useEffect(() => { if (only) return; const on = () => { const h = location.hash.slice(1); if (cases.some((c) => c.id === h)) { set(h); box.current?.scrollIntoView(); } }; on(); addEventListener("hashchange", on); return () => removeEventListener("hashchange", on); }, [only]);
  const go = (id: string) => { set(id); history.replaceState(null, "", `#${id}`); };
  return (
    <div className="chair" ref={box}>
      {!only && <div className="chair-tabs" role="group" aria-label="Choose a fault">{cases.map((c) => <button key={c.id} type="button" aria-pressed={c.id === at} onClick={() => go(c.id)}><Picto name={c.picto} live={c.id === at} />{c.tab}</button>)}</div>}
      <One key={at} c={cases[i]} link={!!only} top={top} next={!only && i < cases.length - 1 ? () => { go(cases[i + 1].id); box.current?.querySelector<HTMLElement>(".chair-title")?.scrollIntoView({ block: "center" }); } : undefined} />
      <noscript><ul>{cases.map((c) => <li key={c.id}><a href={`/lessons/${c.lesson}/`}>{c.title}</a> {c.cause}</li>)}</ul></noscript>
    </div>
  );
}
