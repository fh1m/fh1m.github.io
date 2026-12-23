"use client";
import { useEffect, useId, useRef, useState } from "react";
import type { Robot } from "@/data/pair";
/** One run of pictures: a full turn, or the taking apart. Packed coarse turns first, so it can be spun while the rest arrives. */
interface Run { n: number; pic: (Blob | undefined)[]; pins: Record<string, [number, number, number][]>; full: boolean }
type Kind = "shut" | "mid" | "open";
const MID = 14, calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
async function fetchRun(url: string, on: (r: Run) => void, stop: AbortSignal) {
  const res = await fetch(url, { signal: stop }); if (!res.ok || !res.body) throw new Error(url); const read = res.body.getReader(); let buf = new Uint8Array(0), head: { n: number; order: number[]; lens: number[]; pins: Run["pins"] } | null = null, run: Run | null = null, k = 0;
  for (;;) {
    const { done, value } = await read.read(); if (value) { const b = new Uint8Array(buf.length + value.length); b.set(buf); b.set(value, buf.length); buf = b; }
    if (!head && buf.length > 4) { const l = new DataView(buf.buffer).getUint32(0, true); if (buf.length >= 4 + l) { head = JSON.parse(new TextDecoder().decode(buf.subarray(4, 4 + l))); run = { n: head!.n, pic: Array(head!.n), pins: head!.pins, full: false }; buf = buf.slice(4 + l); } }
    if (head && run) { let o = 0; while (k < head.lens.length && buf.length - o >= head.lens[k]) { run.pic[head.order[k]] = new Blob([buf.slice(o, o + head.lens[k])], { type: "image/avif" }); o += head.lens[k++]; } if (o) { buf = buf.slice(o); on(run); } }
    if (done) break;
  }
  if (run) { run.full = true; on(run); }
}
/** One robot or more on a turntable. Drag to turn, slide to take apart, press a part and it turns round to show you. */
export default function Pair({ robots: pair, title, lead, credit }: { robots: Robot[]; title: string; lead: string; credit: string }) {
  const id = useId(), [who, setWho] = useState(0), [part, setPart] = useState<string | null>(null), [apart, setApart] = useState(0), [state, setState] = useState<"wait" | "ready" | "none">("wait"), me = pair[who], at = me.parts.find((p) => p.pin === part);
  const cv = useRef<HTMLCanvasElement>(null), dot = useRef<HTMLSpanElement>(null), box = useRef<HTMLDivElement>(null), io = useRef({ who: 0, want: 0, part: null as string | null, goTo: null as string | null, wake: () => {}, turn: (_: number) => {}, swap: (_: number) => {} });
  useEffect(() => {
    const c = cv.current!, x = c.getContext("2d")!, still = calm(), need = Math.min(1200, c.clientWidth || innerWidth) * Math.min(devicePixelRatio || 1, 2), W = need <= 800 ? 720 : need <= 1400 ? 1200 : 1920; /* how many real pixels it covers on this screen, and never fewer */ c.width = W; c.height = W * 2 / 3;
    const runs: Record<string, Run> = {}, asked = new Set<string>(), ctl = new AbortController(), ready = new Map<string, ImageBitmap>(), making = new Set<string>(); let pos = still ? 0 : -13, v = 0, goal: number | null = still ? null : 0, open = 0, owed = 0, raf = 0, last = 0, seen = false, shown = "", dead = false;
    const key = (k: Kind) => `${pair[io.current.who].id}-${k}`, ask = (k: Kind) => { const q = key(k); if (asked.has(q)) return; asked.add(q); fetchRun(`/media/turn/${q}-${W}.bin`, (r) => { runs[q] = r; wake(); }, ctl.signal).catch(() => { if (dead) return; if (k === "shut") setState("none"); else { io.current.want = open = 0; setApart(0); } }); };
    const picture = (k: Kind, i: number) => {
      const q = key(k), r = runs[q]; if (!r) return null; let j = i; for (let d = 0; d < r.n && !r.pic[j]; d++) j = ((i + (d % 2 ? -1 : 1) * ((d >> 1) + 1)) % r.n + r.n) % r.n; if (!r.pic[j]) return null; const n = `${q}/${j}`, hit = ready.get(n);
      if (hit) { ready.delete(n); ready.set(n, hit); return { b: hit, n, j, r }; }
      if (!making.has(n)) { making.add(n); createImageBitmap(r.pic[j]!).then((b) => { making.delete(n); if (dead) return b.close(); ready.set(n, b); while (ready.size > 14) { const [o, ob] = ready.entries().next().value!; ready.delete(o); ob.close(); } wake(); }, () => { making.delete(n); if (!shown && !dead) setState("none"); }); } return null;
    };
    const mod = (a: number, n: number) => ((a % n) + n) % n, near = (to: number) => { const d = mod(to - pos + 36, 72) - 36; return pos + d; };
    const best = (r: Run, p: string) => { let b = 0, s = -9; r.pins[p]?.forEach(([u, w, see], i) => { const q = see * 1.5 - Math.abs(Math.abs(u - .5) - .14) * 1.6 + w * .4; /* seen, in front, and from three quarters rather than end on */ if (q > s) { s = q; b = i; } }); return b; };
    const loop = (t: number) => {
      raf = 0; if (!seen || dead) return; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; const me = io.current, want = me.want; let busy = false; ask("shut"); if (want > 0 || open > 0) { ask("mid"); ask("open"); }
      const end = open <= 0 ? 0 : open >= 1 ? 1 : -1, can = runs[key("mid")]?.full && runs[key("open")];
      if (open !== want && can) { // The taking apart was shot from one side only, so the robot turns to that side first.
        busy = true; if (end >= 0 && Math.abs(near(0) - pos) > .6) { const to = near(0); pos = still ? to : pos + Math.sign(to - pos) * Math.min(Math.abs(to - pos), Math.max(26, Math.abs(to - pos) * 7) * dt); v = 0; goal = null; } else { pos = Math.round(near(0)); goal = null; open = still ? want : open + Math.sign(want - open) * Math.min(Math.abs(want - open), 1.5 * dt); } }
      else if (open !== want) busy = true;
      else if (owed) { goal = Math.round(goal ?? pos) + owed; owed = 0; busy = true; } // A turn asked for while it was opening or closing.
      else if (me.goTo && end >= 0 && runs[key(open >= 1 ? "open" : "shut")]) { goal = near(best(runs[key(open >= 1 ? "open" : "shut")], me.goTo)); me.goTo = null; busy = true; }
      if (end >= 0 && (open === want || !can)) { // Half apart there is only one side to see, so it holds still.
        if (goal !== null) { const d = goal - pos; if (Math.abs(d) < .05 || still) { pos = goal; goal = null; v = 0; } else { pos += d * (1 - Math.exp(-4.2 * dt)); busy = true; } } else if (Math.abs(v) > .4) { if (!held) { pos += v * dt; v *= Math.exp(-3.4 * dt); } busy = true; } }
      const k: Kind = open <= 0 ? "shut" : open >= 1 ? "open" : "mid", i = k === "mid" ? Math.max(0, Math.min(MID - 1, Math.round(open * (MID + 1)) - 1)) : mod(Math.round(pos), 72), p = picture(k, i);
      if (p && p.n !== shown) { x.drawImage(p.b, 0, 0, c.width, c.height); if (!shown) setState("ready"); shown = p.n; const e = dot.current!, q = me.part && p.r.pins[me.part]?.[p.j]; e.toggleAttribute("data-on", !!q); if (q) { e.style.left = `${q[0] * 100}%`; e.style.top = `${q[1] * 100}%`; e.toggleAttribute("data-behind", !q[2]); } box.current!.setAttribute("aria-valuenow", String(k === "mid" ? 0 : i * 5)); }
      if (k !== "mid") { const s = Math.sign(goal !== null ? goal - pos : v) || 1; if (busy) for (const o of [1, 2, 3]) picture(k, mod(Math.round(pos) + s * o, 72)); } if (busy) wake();
    };
    const wake = () => { if (!raf && seen && !dead) { raf = requestAnimationFrame(loop); } };
    let held = false, px = 0, pt = 0; const el = box.current!;
    const down = (e: PointerEvent) => { if (e.button) return; held = true; px = e.clientX; pt = e.timeStamp; v = 0; goal = null; owed = 0; io.current.goTo = null; el.setPointerCapture(e.pointerId); el.dataset.held = ""; }, up = () => { held = false; delete el.dataset.held; if (still) v = 0; wake(); };
    const move = (e: PointerEvent) => { if (!held || open !== io.current.want) return; const d = (e.clientX - px) / el.clientWidth * 62, dt = Math.max(8, e.timeStamp - pt) / 1000; px = e.clientX; pt = e.timeStamp; pos += d; v = v * .6 + d / dt * .4; wake(); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    io.current.wake = () => { shown = shown && shown + "?"; wake(); }; io.current.turn = (d) => { io.current.goTo = null; if (open !== io.current.want) owed += d; else goal = Math.round((goal ?? pos) + d); wake(); }; io.current.swap = (w) => { io.current.who = w; open = io.current.want = 0; goal = 0; owed = 0; pos = still ? 0 : -9; v = 0; wake(); };
    const watch = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; wake(); }, { rootMargin: "120px" }); watch.observe(el);
    return () => { dead = true; ctl.abort(); watch.disconnect(); cancelAnimationFrame(raf); ready.forEach((b) => b.close()); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
  }, [pair]);
  const slide = (o: number) => { setApart(o); io.current.want = o; io.current.wake(); };
  /** Half apart was only shot from one side, so asking it to turn finishes the job first, whichever way is nearer. */
  const settle = () => { const w = io.current.want; if (w > 0 && w < 1) slide(w >= .5 ? 1 : 0); };
  const show = (p: string) => { const on = part === p ? null : p; setPart(on); io.current.part = on; if (on) { io.current.goTo = on; if (apart < 1) slide(1); } io.current.wake(); };
  const swap = (w: number) => { if (w === who) return; setWho(w); setPart(null); setApart(0); io.current.part = null; io.current.swap(w); };
  return (
    <section className="pair" aria-labelledby={`${id}h`} data-state={state} data-low={me.low || undefined}>
      <header><h2 id={`${id}h`}>{title}</h2><p>{lead}</p></header>
      <div className="pair-stage" ref={box} role="slider" tabIndex={0} aria-label={`${me.name}, seen from all round. Arrow keys turn it.`} aria-valuemin={0} aria-valuemax={360} aria-valuenow={0} aria-valuetext={`${me.name} on a turntable`} onPointerDown={(e) => { if (!e.button) settle(); }} onKeyDown={(e) => { const d = { ArrowLeft: -3, ArrowDown: -3, ArrowRight: 3, ArrowUp: 3, PageUp: 9, PageDown: -9 }[e.key]; if (d) { e.preventDefault(); settle(); io.current.turn(d); } }}>
        <img src={`/media/turn/${me.id}.webp`} alt={me.alt} width={1200} height={800} loading="lazy" draggable={false} /><canvas ref={cv} aria-hidden="true" /><span className="pair-dot" ref={dot} aria-hidden="true" />
      </div>
      <div className="pair-side">
        {pair.length > 1 && <div className="tab-keys" role="group" aria-label="Which robot">{pair.map((q, i) => <button key={q.id} type="button" className="key" aria-pressed={i === who} onClick={() => swap(i)}>{q.name}</button>)}</div>}
        <p className="pair-line">{me.line}</p>
        {state !== "none" && <>
          <label className="fader"><span>{apart > .5 ? "Put it back together" : "Take it apart"}</span><input type="range" min={0} max={100} value={apart * 100} aria-label={`Take ${me.name} apart`} style={{ "--v": apart } as React.CSSProperties} onChange={(e) => { io.current.goTo = null; slide(+e.target.value / 100); }} /></label>
          <ul className="pair-parts">{me.parts.map((p) => <li key={me.id + p.pin}><button type="button" aria-pressed={p.pin === part} onClick={() => show(p.pin)}>{p.name}</button></li>)}</ul>
          <p className="pair-says" aria-live="polite">{at ? at.says : "Press a part, and it’ll turn round and show you."}</p>
        </>}
        <p className="credit">{credit}</p>
      </div>
    </section>
  );
}
