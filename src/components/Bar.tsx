"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Mark from "./Mark";
const JACKS = [["/work/", "Work", "31 things, most of them moving"], ["/thinking/", "How I think", "Six faults for you to solve"], ["/story/", "Story", "From toy cars to now"], ["/notes/", "Notes", "What broke, at length"], ["/lessons/", "What I got wrong", "With the commits"], ["/now/", "Now", "This week’s problem"], ["/cv/", "Résumé", "Two pages, printable"]] as const;
type P = { x: number; y: number; px: number; py: number };
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/**
 * The way around the site is the site's own wire. Closed, it runs along the top: it fills as you read, and its joints are this page's sections.
 * Open, it's a patch panel: carry the plug to a socket with the pointer, a finger, Tab or the arrow keys. Every socket is an ordinary link.
 * The panel is a native popover, so Escape, focus return and working without JavaScript come from the browser.
 */
export default function Bar({ email }: { email: string }) {
  const path = usePathname() ?? "/", here = JACKS.find(([h]) => path.startsWith(h)), [joints, setJoints] = useState<{ id: string; name: string; at: number }[]>([]), panel = useRef<HTMLDivElement>(null), rope = useRef<SVGPathElement>(null), plug = useRef<SVGGElement>(null);
  useEffect(() => {
    const look = () => { const room = document.documentElement.scrollHeight - innerHeight; if (room < innerHeight) return setJoints([]); let last = -1;
      setJoints([...document.querySelectorAll<HTMLElement>("main h2")].flatMap((h) => { const name = h.textContent?.trim() ?? "", at = Math.min(1, Math.max(0, (h.getBoundingClientRect().top + scrollY - 90) / room)); if (!name || !h.offsetHeight || at - last < .035) return []; last = at; if (!h.id) h.id = name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 48); return [{ id: h.id, name, at }]; })); };
    let wait = 0; const later = () => { clearTimeout(wait); wait = window.setTimeout(look, 250); }, see = new ResizeObserver(later); see.observe(document.body); later(); return () => { see.disconnect(); clearTimeout(wait); };
  }, [path]);
  useEffect(() => {
    const el = panel.current!; let raf = 0, pts: P[] = [], aim = { x: 0, y: 0 }, still = 0;
    const jack = (a: Element) => { const r = a.querySelector(".jack")!.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    const links = () => [...el.querySelectorAll<HTMLAnchorElement>("a")];
    const seat = (a: Element | null) => { links().forEach((l) => l.toggleAttribute("data-near", l === a)); if (a) aim = jack(a); wake(); };
    const draw = () => { const e = pts[pts.length - 1], b = pts[pts.length - 3]; rope.current!.setAttribute("d", pts.reduce((d, p, i) => !i ? `M${p.x} ${p.y}` : i === pts.length - 1 ? `${d}L${p.x} ${p.y}` : `${d}Q${p.x} ${p.y} ${(p.x + pts[i + 1].x) / 2} ${(p.y + pts[i + 1].y) / 2}`, "")); plug.current!.setAttribute("transform", `translate(${e.x} ${e.y}) rotate(${Math.atan2(e.y - b.y, e.x - b.x) * 57.3})`); };
    const step = () => { const n = pts.length - 1, a = pts[0], e = pts[n], len = Math.max(Math.hypot(aim.x - a.x, aim.y - a.y) * 1.14, innerHeight * .3) / n; let moved = Math.hypot(aim.x - e.x, aim.y - e.y); e.x += (aim.x - e.x) * .24; e.y += (aim.y - e.y) * .24;
      for (let i = 1; i < n; i++) { const p = pts[i], vx = (p.x - p.px) * .9, vy = (p.y - p.py) * .9; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + .9; moved += Math.abs(vx) + Math.abs(vy); }
      for (let k = 0; k < 14; k++) for (let i = 0; i < n; i++) { const p = pts[i], q = pts[i + 1], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, f = (d - len) / d / 2; if (i) { p.x += dx * f; p.y += dy * f; } if (i + 1 < n) { q.x -= dx * f; q.y -= dy * f; } }
      draw(); still = moved < 2.5 ? still + 1 : 0; raf = still < 30 ? requestAnimationFrame(step) : 0; };
    const wake = () => { still = 0; if (!pts.length) return; if (calm()) { const a = pts[0]; pts.forEach((p, i) => { const t = i / (pts.length - 1); p.x = p.px = a.x + (aim.x - a.x) * t; p.y = p.py = a.y + (aim.y - a.y) * t + Math.sin(t * Math.PI) * 60; }); return draw(); } if (!raf) raf = requestAnimationFrame(step); };
    const start = () => { const r = document.querySelector(".bar-go")!.getBoundingClientRect(), x = r.right - 22, y = r.top + r.height / 2; pts = Array.from({ length: 20 }, (_, i) => ({ x: x - i, y: y + i * 3, px: x - i, py: y + i * 3 })); seat(el.querySelector("[aria-current]") ?? links()[0]); };
    const toggle = (e: Event) => { const open = (e as ToggleEvent).newState === "open"; document.documentElement.toggleAttribute("data-patch", open); if (open) start(); else { cancelAnimationFrame(raf); raf = 0; pts = []; } };
    const move = (e: PointerEvent) => { if (e.pointerType === "touch" && !e.pressure) return; let best: Element | null = null, near = 130; for (const l of links()) { const r = l.getBoundingClientRect(), j = jack(l), d = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom ? 0 : Math.hypot(e.clientX - j.x, e.clientY - j.y); if (d < near) { near = d; best = l; } } if (!best) aim = { x: e.clientX, y: e.clientY }; seat(best); };
    const focus = (e: FocusEvent) => { const a = (e.target as Element).closest("a"); if (a && el.contains(a)) seat(a); };
    const key = (e: KeyboardEvent) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = links(), i = l.indexOf(document.activeElement as HTMLAnchorElement); l[(i < 0 ? 0 : i + d + l.length) % l.length].focus(); };
    const click = (e: MouseEvent) => { const a = (e.target as Element).closest("a"); if (a) { seat(a); a.dataset.in = ""; } }, size = () => { if (pts.length) start(); };
    el.addEventListener("toggle", toggle); el.addEventListener("pointermove", move); el.addEventListener("focusin", focus); el.addEventListener("keydown", key); el.addEventListener("click", click); addEventListener("resize", size);
    const back = () => { if (el.matches(":popover-open")) el.hidePopover(); links().forEach((l) => delete l.dataset.in); }; addEventListener("pageshow", back);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("pageshow", back); };
  }, []);
  return (
    <>
      <nav className="bar" aria-label="Main">
        <a className="bar-me" href="/" aria-label="Fahim Faisal, home"><Mark /></a>
        <div className="wire"><i aria-hidden="true" />{joints.map((j) => <a key={j.id} href={`#${j.id}`} style={{ left: `min(${j.at * 100}%, 100% - 1.6rem)` }} data-end={j.at > .8 || undefined}><span>{j.name}</span></a>)}</div>
        <button type="button" className="bar-go" popoverTarget="patch"><span>{here?.[1] ?? "Where to?"}</span><i aria-hidden="true" /></button>
      </nav>
      <div className="patch" id="patch" popover="auto" ref={panel} aria-label="Where to?">
        <p className="patch-ask">Where to? <span>Plug it in.</span></p>
        <ul>{JACKS.map(([h, name, line]) => <li key={h}><a href={h} aria-current={path.startsWith(h) ? "page" : undefined}><i className="jack" aria-hidden="true" /><b>{name}</b><span>{line}</span></a></li>)}<li><a href={`mailto:${email}`}><i className="jack" aria-hidden="true" /><b>Email me</b><span>{email}</span></a></li></ul>
        <button type="button" className="key patch-out" popoverTarget="patch" popoverTargetAction="hide">Unplug</button>
        <svg className="rope" aria-hidden="true"><path ref={rope} /></svg>
        <svg aria-hidden="true"><g ref={plug}><rect x="-46" y="-11" width="34" height="22" rx="6" /><rect className="tip" x="-13" y="-5" width="24" height="10" rx="3" /></g></svg>
      </div>
    </>
  );
}
