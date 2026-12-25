"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Mark from "./Mark";
import type { Found } from "@/app/find.json/route";
const JACKS = [["/work/", "Work", "34 things, most of them moving"], ["/thinking/", "How I think", "Six faults for you to solve"], ["/story/", "Story", "From toy cars to now"], ["/notes/", "Notes", "What broke, at length"], ["/lessons/", "What I got wrong", "With the commits"], ["/log/", "The log", "3,000 commits, and who was wrong"], ["/cv/", "Résumé", "Two pages, printable"], ["/hire/", "Hire me", "Or both of us"]] as const;
/** Always in sight on a wide screen. The rest are one press away, in the menu. */
const PLACES = ["/work/", "/thinking/", "/story/", "/notes/", "/cv/", "/hire/"];
/** Every word has to be there, at the start of one. A word in the title counts most, then the words a page is known for, then the line under it. */
const norm = (s: string) => ` ${s.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{M}\p{N}.+#-]+/gu, " ")}`, SMALL = new Set("a an the of to in on for is are was i me my you your who what how do does did and or with".split(" "));
const rank = (all: Found[], ws: string[]) => all.map((f) => { let n = 0, best = 0; for (const w of ws) { const has = (s?: string) => !!s && norm(s).includes(` ${w}`), v = has(f.t) ? 9 : has(f.g) ? 7 : has(f.s) ? 3 : has(f.w) ? 1 : 0; if (!v) return { f, n: 0 }; n += v; best = Math.max(best, v); } return { f, n: n + (best > 3 ? { Contact: 6, Page: 4, Project: 3 }[f.k] ?? 0 : f.k === "Project" ? 1 : 0) }; }).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 8).map((x) => x.f);
/** How many slips of the finger apart two words are, giving up after two. Swapping two neighbours is one slip. */
const slips = (a: string, b: string) => { if (Math.abs(a.length - b.length) > 2) return 9; let p2: number[] = [], p = [...b, 0].map((_, i) => i); for (let i = 1; i <= a.length; i++) { const r = [i]; for (let j = 1; j <= b.length; j++) { r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + +(a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) r[j] = Math.min(r[j], p2[j - 2] + 1); } p2 = p; p = r; } return p[b.length]; };
let known: string[] | undefined;
const seek = (all: Found[], q: string): { hits: Found[]; meant?: string } => {
  const typed = norm(q).trim().split(/\s+/).filter(Boolean), ws = typed.filter((w) => !SMALL.has(w)); if (!ws.length) return { hits: typed.length ? rank(all, ["about"]) : [] }; const hits = rank(all, ws); if (hits.length) return { hits };
  known ??= [...new Set(all.flatMap((f) => norm(`${f.t} ${f.g ?? ""} ${f.s} ${f.w}`).trim().split(/\s+/)))].filter((w) => w.length > 3);
  const fixed = ws.map((w) => { if (w.length < 4 || rank(all, [w]).length) return w; let best = w, d = w.length > 6 ? 2.5 : 1.5; for (const k of known!) { const s = slips(w, k) + (k[0] === w[0] ? 0 : .4); if (s < d) { d = s; best = k; } } return best; });
  return fixed.join() === ws.join() ? { hits: [] } : { hits: rank(all, fixed), meant: fixed.join(" ") };
};
type P = { x: number; y: number; px: number; py: number };
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/**
 * The way around the site is the site's own wire. Closed, it runs along the top: it fills as you read, its joints are this page's sections, and the main places are written at the end of it.
 * Open, it's a patch panel: carry the plug to a socket with the pointer, a finger, Tab or the arrow keys. Every socket is an ordinary link.
 * The panel is a native popover, so Escape, focus return and working without JavaScript come from the browser.
 */
export default function Bar({ email }: { email: string }) {
  const path = usePathname() ?? "/", [joints, setJoints] = useState<{ id: string; name: string; at: number }[]>([]), panel = useRef<HTMLDivElement>(null), rope = useRef<SVGPathElement>(null), plug = useRef<SVGGElement>(null), box = useRef<HTMLInputElement>(null), [q, setQ] = useState(""), [all, setAll] = useState<Found[] | null>(null), found = all && q.trim() ? seek(all, q) : null, hits = found?.hits;
  useEffect(() => {
    const look = () => { const room = document.documentElement.scrollHeight - innerHeight; if (room < innerHeight) return setJoints([]); const wide = document.querySelector(".wire")?.clientWidth || 600; let last = -99; /* in pixels along the wire: two joints closer than a fingertip are one joint */
      setJoints([...document.querySelectorAll<HTMLElement>("main h2")].flatMap((h) => { const name = h.textContent?.trim() ?? "", at = Math.min(1, Math.max(0, (h.getBoundingClientRect().top + scrollY - 90) / room)); const x = Math.min(at * wide, wide - 26); if (!name || !h.offsetHeight || x - last < 28) return []; last = x; if (!h.id) { let id = name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 48); while (document.getElementById(id)) id += "-h"; h.id = id; } return [{ id: h.id, name, at }]; })); };
    let wait = 0; const later = () => { clearTimeout(wait); wait = window.setTimeout(look, 250); }, see = new ResizeObserver(later); see.observe(document.body); later(); return () => { see.disconnect(); clearTimeout(wait); };
  }, [path]);
  // "/" or Ctrl K from anywhere opens the menu with the cursor in the search box.
  useEffect(() => { const k = (e: KeyboardEvent) => { const t = e.target as HTMLElement; if (!((e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !t.closest("input, textarea, [contenteditable]")) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)))) return; e.preventDefault(); const p = panel.current!; if (!p.matches(":popover-open")) p.showPopover(); box.current?.focus(); }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);
  useEffect(() => { const p = panel.current!; if (p.matches(":popover-open")) p.dispatchEvent(new Event("reseat")); }, [q]);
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
    const toggle = (e: Event) => { const open = (e as ToggleEvent).newState === "open"; document.documentElement.toggleAttribute("data-patch", open); if (open) { start(); void fetch("/find.json").then((r) => r.json()).then(setAll).catch(() => {}); if (matchMedia("(pointer: fine)").matches) box.current?.focus(); } else { setQ(""); cancelAnimationFrame(raf); raf = 0; pts = []; } };
    const move = (e: PointerEvent) => { if (e.pointerType === "touch" && !e.pressure) return; let best: Element | null = null, near = 130; for (const l of links()) { const r = l.getBoundingClientRect(), j = jack(l), d = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom ? 0 : Math.hypot(e.clientX - j.x, e.clientY - j.y); if (d < near) { near = d; best = l; } } if (!best) aim = { x: e.clientX, y: e.clientY }; seat(best); };
    const focus = (e: FocusEvent) => { const a = (e.target as Element).closest("a"); if (a && el.contains(a)) seat(a); };
    const key = (e: KeyboardEvent) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (e.key === "Enter" && e.target === box.current) { e.preventDefault(); if (box.current!.value.trim()) links()[0]?.click(); return; } if (!d || (e.target === box.current && !/Down|Up/.test(e.key))) return; e.preventDefault(); const l = links(), i = l.indexOf(document.activeElement as HTMLAnchorElement); if (i === 0 && d < 0) box.current?.focus(); else l[(i < 0 ? 0 : i + d + l.length) % l.length]?.focus(); };
    const click = (e: MouseEvent) => { const a = (e.target as Element).closest("a"); if (a) { seat(a); a.dataset.in = ""; } }, size = () => { if (pts.length) start(); }, reseat = () => { if (pts.length) seat((box.current?.value.trim() ? null : el.querySelector("[aria-current]")) ?? links()[0] ?? null); }; el.addEventListener("reseat", reseat);
    el.addEventListener("toggle", toggle); el.addEventListener("pointermove", move); el.addEventListener("focusin", focus); el.addEventListener("keydown", key); el.addEventListener("click", click); addEventListener("resize", size);
    const back = () => { if (el.matches(":popover-open")) el.hidePopover(); links().forEach((l) => delete l.dataset.in); }; addEventListener("pageshow", back);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("pageshow", back); };
  }, []);
  return (
    <>
      <nav className="bar" aria-label="Main">
        <a className="bar-me" href="/" aria-label="Fahim Faisal, home"><Mark /><b>Fahim Faisal</b></a>
        <div className="wire"><i aria-hidden="true" />{joints.map((j) => <a key={j.id} href={`#${j.id}`} style={{ left: `min(${j.at * 100}%, 100% - 1.6rem)` }} data-end={j.at > .8 || undefined}><span>{j.name}</span></a>)}</div>
        <ul className="places">{PLACES.map((h) => <li key={h}><a href={h} aria-current={path.startsWith(h) ? "page" : undefined}>{JACKS.find((j) => j[0] === h)![1]}</a></li>)}</ul>
        <button type="button" className="bar-go" popoverTarget="patch"><span>Menu</span><i aria-hidden="true" /></button>
      </nav>
      <div className="patch" id="patch" popover="auto" ref={panel} aria-label="Where to?">
        <div className="patch-top"><p className="patch-ask">Where to? <span>Plug it in, or type.</span></p><input ref={box} className="patch-find" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try camera, ESP32 or water" aria-label="Search every page" autoComplete="off" spellCheck={false} enterKeyHint="go" /></div>
        {hits ? <ul className="patch-hits" key="hits">{found?.meant && hits.length > 0 && <li className="patch-none">Nothing says “{q.trim()}”. I looked for “{found.meant}”.</li>}{hits.map((f) => <li key={f.h}><a href={f.h}><i className="jack" aria-hidden="true" /><b>{f.t}</b><span>{f.k}. {f.s}</span></a></li>)}{!hits.length && <li className="patch-none">Nothing with that in it. Try a shorter word, or <a href={`mailto:${email}`}>ask me</a>.</li>}</ul> : <ul key="all">{JACKS.map(([h, name, line]) => <li key={h}><a href={h} aria-current={path.startsWith(h) ? "page" : undefined}><i className="jack" aria-hidden="true" /><b>{name}</b><span>{line}</span></a></li>)}<li><a href={`mailto:${email}`}><i className="jack" aria-hidden="true" /><b>Email me</b><span>{email}</span></a></li></ul>}
        <button type="button" className="key patch-out" popoverTarget="patch" popoverTargetAction="hide">Close</button>
        <svg className="rope" aria-hidden="true"><path ref={rope} /></svg>
        <svg aria-hidden="true"><g ref={plug}><rect x="-46" y="-11" width="34" height="22" rx="6" /><rect className="tip" x="-13" y="-5" width="24" height="10" rx="3" /></g></svg>
      </div>
    </>
  );
}
