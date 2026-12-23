"use client";
import { useEffect, useRef, useState } from "react";
import Picto from "./Picto";
/**
 * E-Bhapa on the floor of every page, running the rules of its own firmware (fh1m/E-Bhapa, e_bhapa_v2.ino): keep a distance from what's ahead,
 * back off when crowded, get bored and leave. The 2024 rules only know forwards. It sees ahead of itself and nowhere else.
 */
const CM = 4.2, HOLD = 30 * CM, BAND = 4 * CM, CLOSE = 12 * CM, NOTICE = 60 * CM, SAME = 3 * CM, BORED = 2.5;
const SAY = {
  look: "Nothing ahead. Off it goes.", think: "Having a look round.", hold: "It’s seen the ball. Thirty centimetres is close enough.", chase: "It’s seen the ball.", back: "Too close! Backing off.", bored: "A cat would have moved. This must be a wall. Bored.", wall: "Walls are boring.",
  push: "2024 code. It thinks following means arriving.", stuck: "2024 code. It can’t turn, so this is it now.", off: "Asleep.", still: "E-Bhapa, parked.",
};
export default function Patrol() {
  const floor = useRef<HTMLDivElement>(null), bot = useRef<HTMLSpanElement>(null), ball = useRef<HTMLButtonElement>(null), old = useRef(false), at = useRef({ b: .62, held: false, spin: 0, v: 0 });
  const [year, setYear] = useState<2024 | 2026>(2026), [say, setSay] = useState<keyof typeof SAY>("still");
  useEffect(() => { old.current = year === 2024; }, [year]);
  useEffect(() => {
    const f = floor.current!, el = bot.current!, bl = ball.current!; if (matchMedia("(prefers-reduced-motion: reduce)").matches) { f.dataset.still = ""; return; }
    let raf = 0, last = 0, x = 40, dir = 1, v = 0, turn = 0, pause = 0, next = 3, seen = 0, seenAt = 0, ignore = 0, now = "" as string, since = 0, W = f.clientWidth; const bw = () => el.offsetWidth, R = () => bl.offsetWidth;
    const tell = (k: keyof typeof SAY) => { if (k !== now && performance.now() - since > 700) { now = k; since = performance.now(); setSay(k); } };
    const about = (k: keyof typeof SAY) => { turn = .55; v = 0; ignore = 2.5; seenAt = 0; tell(k); };
    const step = (t: number) => {
      raf = requestAnimationFrame(step); const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; const a = at.current, w = bw(), r = R(); let b = a.b * (W - r);
      if (!a.held && a.v) { b += a.v * dt; a.v *= Math.exp(-1.4 * dt); if (b < 0 || b > W - r) { a.v *= -.6; b = Math.max(0, Math.min(W - r, b)); } if (Math.abs(a.v) < 6) a.v = 0; }
      const wall = dir > 0 ? W - x - w : x, ahead = dir > 0 ? b - (x + w) : x - (b + r), sees = ahead > -r && ahead < NOTICE, d = Math.max(0, ahead); let want = 0;
      if (document.documentElement.hasAttribute("data-off")) tell("off");
      else if (turn > 0) { turn -= dt; if (turn <= .28 && turn + dt > .28) { dir = -dir; el.style.setProperty("--face", String(dir)); } }
      else if (old.current) { want = 62; if (wall <= 1) { want = 0; tell("stuck"); } else if (sees && ahead <= 1 && !a.held) { b += dir * 62 * dt; const end = b <= 0 || b >= W - r; b = Math.max(0, Math.min(W - r, b)); if (end) want = 0; tell(end ? "stuck" : "push"); } else tell(sees ? "chase" : "look"); }
      else if (wall < 14) about("wall");
      else if ((ignore -= dt) <= 0 && sees && d < wall) {
        if (Math.abs(d - seen) > SAME) { seen = d; seenAt = 0; } else seenAt += dt;
        if (d < CLOSE) { want = -90; tell("back"); if (dir > 0 ? x <= 2 : x >= W - w - 2) about("bored"); } else if (seenAt > BORED) about("bored"); else { const e = d - HOLD; want = Math.abs(e) <= BAND ? 0 : Math.max(-90, Math.min(90, e * 1.6)); tell(want ? "chase" : "hold"); }
      } else if (pause > 0) { pause -= dt; tell("think"); }
      else { want = 70; tell("look"); if ((next -= dt) < 0) { next = 3 + Math.random() * 4; pause = .7 + Math.random() * .8; } }
      v += (want - v) * Math.min(1, dt * 7); x = Math.max(0, Math.min(W - w, x + v * dir * dt)); if (old.current && !a.held && ahead > -r / 2) x = dir > 0 ? Math.max(0, Math.min(x, b - w)) : Math.min(W - w, Math.max(x, b + r)); const spin = old.current && now === "stuck" ? 62 : v;
      a.spin += (b - a.b * (W - r)) / (r / 2); a.b = b / Math.max(1, W - r); el.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`; el.toggleAttribute("data-idle", Math.abs(spin) < 5); el.toggleAttribute("data-stuck", now === "stuck"); bl.style.transform = `translate3d(${b.toFixed(1)}px,0,0) rotate(${a.spin.toFixed(2)}rad)`;
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); el.toggleAttribute("data-idle", !e.isIntersecting); if (e.isIntersecting) { last = performance.now(); W = f.clientWidth; raf = requestAnimationFrame(step); } }), ro = new ResizeObserver(() => { W = f.clientWidth; }); io.observe(f); ro.observe(f);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const roll = (e: React.PointerEvent<HTMLButtonElement>) => {
    const a = at.current, f = floor.current!.getBoundingClientRect(), r = e.currentTarget.offsetWidth, grab = e.clientX - e.currentTarget.getBoundingClientRect().left; let px = e.clientX, pt = e.timeStamp; a.held = true; a.v = 0; e.currentTarget.setPointerCapture(e.pointerId);
    const move = (m: PointerEvent) => { const nb = Math.max(0, Math.min(f.width - r, m.clientX - f.left - grab)); a.spin += (nb - a.b * (f.width - r)) / (r / 2); a.b = nb / (f.width - r); const g = m.timeStamp - pt; if (g > 8) { a.v = (m.clientX - px) / g * 1000; px = m.clientX; pt = m.timeStamp; } }, el = e.currentTarget;
    const up = (m: PointerEvent) => { a.held = false; if (m.timeStamp - pt > 90) a.v = 0; a.v = Math.max(-1400, Math.min(1400, a.v)); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  };
  return (
    <div className="patrol" data-tone="e-bhapa">
      <div className="patrol-floor" ref={floor}>
        <span className="patrol-bot" ref={bot} aria-hidden="true"><span><Picto name="e-bhapa" live /></span></span>
        <button type="button" className="patrol-ball" ref={ball} aria-label="A red ball. Arrow keys roll it." onPointerDown={roll} onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); at.current.v = d * 420; } }} />
      </div>
      <p className="patrol-say"><span>{SAY[say]}</span><span className="patrol-code" role="group" aria-label="Which year’s code E-Bhapa runs">{([2024, 2026] as const).map((y) => <button key={y} type="button" className="key" aria-pressed={year === y} onClick={() => setYear(y)}>{y} code</button>)}</span></p>
    </div>
  );
}
