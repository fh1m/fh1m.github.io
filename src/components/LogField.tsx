"use client";
import { useEffect, useRef, useState } from "react";
import { TONES } from "@/data/tone";
/** Every public commit as a dot: the day across, the hour of that day down. Point at one, or walk along them with the arrow keys. */
type Row = [number, number, string, string]; interface File { taken: string; first: string; repos: string[]; rows: Row[] }
interface Dot { t: number; h: number; r: number; s: string; hash: string; repo: string; x: number; y: number }
/** Which project a repository belongs to, for its colour. The rest are the site, the profile and odds and ends. */
const TONE: Record<string, string> = { arati_ws: "arati", arati_sim: "arati-sim", "srot-control-board": "hengla", "srot-ground-station": "bondor", "srot-esc-flasher": "srot-boards", "srot-esc-firmware": "srot-boards", "srot-esc-configurator": "srot-boards", srot_power_subsystem: "srot-boards", rupsha_ws: "rupsha", Dristy: "dristy", "duburi-rnd": "duburi", duburi: "duburi", "E-Bhapa": "e-bhapa", "secure-terminal-p2p-chat": "secure-p2p-chat", "nvim-pde": "nvim", ".dotfiles": "den", "Agentic-Harness-Evals": "evals" };
const short = (r: string) => r.split("/")[1], hue = (r: string) => TONES[TONE[short(r)] ?? short(r)]?.[0] ?? "#7f93a8";
const bare = (s: string) => s.replace(/^[a-z]+(\([^)]*\))?!?:\s*/, "").replace(/^B-?\d+ -- /, "").replace(/(\s*\((#\d+|B-?\d+)\))+$/g, "").replace(/ -- /g, " – ") || s;
/** Where each choice starts. */
const FROM: Record<string, string> = { wrong: "33625e2", night: "f3055e6", water: "be3cde1", small: "26611fd" };
const SEES: [string, string, (d: Dot) => boolean][] = [
  ["all", "All of them", () => true],
  ["wrong", "Me, being wrong", (d) => /retract|withdr[ae]w|\bwrong\b|\bmy (own|fake|metric|regression)\b|\blies?\b/i.test(d.s)],
  ["night", "Midnight to five", (d) => d.h < 5],
  ["water", "The first week in water", (d) => d.t >= Date.UTC(2026, 11, 14) && d.t < Date.UTC(2026, 11, 21) && /arati|srot/.test(d.repo)],
  ["small", "Three words or fewer", (d) => d.s.split(/\s+/).length < 4],
];
const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], SPLIT = Date.UTC(2026, 2, 1), DAY = 864e5;
const when = (t: number) => new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }).format(t);
export default function LogField({ total, start }: { total: string; start: { hash: string; repo: string; says: string; at: number } }) {
  const cv = useRef<HTMLCanvasElement>(null), api = useRef<{ see(k: string): void; step(d: number): void; run(): void }>(null), [see, setSee] = useState("all"), [n, setN] = useState<number | null>(null), [going, setGoing] = useState(false), [at, setAt] = useState<{ hash: string; repo: string; says: string; at: number }>(start);
  useEffect(() => {
    const c = cv.current!, x = c.getContext("2d")!; let dots: Dot[] = [], on: Dot[] = [], base: OffscreenCanvas | HTMLCanvasElement | null = null, W = 0, H = 0, q = 1, now = -1, dead = false, raf = 0, end = SPLIT + DAY, zero = 0, set = "all", up = 1;
    const L = () => (W < 640 ? 34 : 62), B = 26, side = () => (W < 640 ? 0 : 92), X = (t: number) => { const w = W - L() - side() - 10, k = W < 640 ? .13 : .17; return L() + (t < SPLIT ? (t - zero) / (SPLIT - zero) * w * k : w * k + (t - SPLIT) / (end - SPLIT) * w * (1 - k)); }, Y = (h: number) => 8 + h / 24 * (H - B - 12);
    const paper = () => { const o = document.createElement("canvas"); o.width = c.width; o.height = c.height; const g = o.getContext("2d")!; g.scale(q, q); g.font = `500 ${W < 640 ? 12 : 14}px Archivo, sans-serif`; g.textBaseline = "middle"; const ink = "#a2b1c0";
      g.fillStyle = "#0a68ff14"; g.fillRect(L(), Y(0), W - L() - side() - 10, Y(5) - Y(0)); g.strokeStyle = "#c4dcf51f"; g.lineWidth = 1; for (const [h, t] of [[0, "0:00"], [6, "6:00"], [12, "12:00"], [18, "18:00"]] as const) { g.beginPath(); g.moveTo(L(), Y(h)); g.lineTo(W - side() - 10, Y(h)); g.stroke(); g.fillStyle = ink; g.textAlign = "right"; g.fillText(W < 640 ? t.replace(":00", "") : t, L() - 8, Y(h) + (h ? 0 : 6)); }
      g.textAlign = "left"; for (const y of [2024, 2025]) { const p = X(Date.UTC(y, 0, 1)); g.beginPath(); g.moveTo(p, Y(0)); g.lineTo(p, Y(24)); g.stroke(); if (W > 640) g.fillText(String(y), p + 5, H - 10); }
      for (let m = 2; m < 12; m++) { const p = X(Date.UTC(2026, m, 1)); g.strokeStyle = m === 2 ? "#c4dcf545" : "#c4dcf51f"; g.beginPath(); g.moveTo(p, Y(0)); g.lineTo(p, Y(24)); g.stroke(); if (W > 640 || m % 3 === 2) g.fillText(m === 2 ? (W > 640 ? "Mar 2026" : "Mar ’26") : M[m], p + 5, H - 10); }
      const yes = SEES.find((s) => s[0] === set)![2]; on = dots.filter(yes); const r = W < 640 ? 1.5 : 2.1, lit = new Set(on); if (set !== "all") { g.fillStyle = "#33404e"; for (const d of dots) if (!lit.has(d)) g.fillRect(d.x - .8, d.y - .8, 1.6, 1.6); }
      for (const d of on) { g.globalAlpha = set === "all" ? .82 : 1; g.fillStyle = hue(d.repo); g.beginPath(); g.arc(d.x, d.y, set === "all" ? r : r + .9, 0, 7); g.fill(); } g.globalAlpha = 1;
      if (side()) { const bins = Array.from({ length: 24 }, (_, h) => on.filter((d) => Math.floor(d.h) === h).length), top = Math.max(1, ...bins), x0 = W - side(); bins.forEach((v, h) => { g.fillStyle = v === top ? "#6cb0ff" : "#3a5068"; g.fillRect(x0, Y(h) + 2, v / top * (side() - 14), Y(1) - Y(0) - 4); }); }
      base = o; };
    const place = () => { for (const d of dots) { d.x = X(d.t); d.y = Y(d.h); } };
    const draw = () => { raf = 0; if (!base) return; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.drawImage(base, 0, 0); x.scale(q, q); if (up < 1) { const p = L() + (W - L() - side()) * up; x.fillStyle = "#000"; x.globalAlpha = .82; x.fillRect(p, 0, W - side() - p, H - B); x.globalAlpha = 1; x.fillStyle = "#6cb0ff"; x.fillRect(p, 0, 1.5, H - B); } const d = on[now]; if (d) { x.strokeStyle = "#edf3f866"; x.lineWidth = 1; x.beginPath(); x.moveTo(d.x, 4); x.lineTo(d.x, H - B); x.moveTo(L(), d.y); x.lineTo(W - side() - 10, d.y); x.stroke(); x.fillStyle = "#000"; x.beginPath(); x.arc(d.x, d.y, 9, 0, 7); x.fill(); x.fillStyle = hue(d.repo); x.beginPath(); x.arc(d.x, d.y, 5.5, 0, 7); x.fill(); x.strokeStyle = "#edf3f8"; x.lineWidth = 1.5; x.beginPath(); x.arc(d.x, d.y, 9, 0, 7); x.stroke(); } }, ask = () => { raf ||= requestAnimationFrame(draw); };
    const pick = (i: number) => { if (i === now || !on[i]) return; now = i; const d = on[i]; setAt({ hash: d.hash, repo: d.repo, says: d.s, at: d.t }); c.setAttribute("aria-valuenow", String(i + 1)); c.setAttribute("aria-valuetext", `${when(d.t)}. ${bare(d.s)}`); ask(); };
    const near = (px: number, py: number) => { let b = -1, best = 900; on.forEach((d, i) => { const k = (d.x - px) ** 2 + (d.y - py) ** 2; if (k < best) { best = k; b = i; } }); return b; };
    const fit = () => { q = Math.min(2, devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = Math.round(W * q); c.height = Math.round(H * q); if (!dots.length) return; const was = on[now]; place(); paper(); now = was ? on.indexOf(was) : -1; draw(); };
    const move = (e: PointerEvent) => { if (up < 1 && going2) return; const r = c.getBoundingClientRect(), i = near(e.clientX - r.left, e.clientY - r.top); if (i >= 0) pick(i); }; let going2 = 0;
    const key = (e: KeyboardEvent) => { const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 10, ArrowUp: -10 }[e.key]; if (!d) return; e.preventDefault(); pick(Math.max(0, Math.min(on.length - 1, (now < 0 ? (d > 0 ? -1 : on.length) : now) + d))); };
    c.addEventListener("pointermove", move); c.addEventListener("pointerdown", move); c.addEventListener("keydown", key);
    api.current = {
      see(k) { set = k; now = -1; paper(); setN(on.length); c.setAttribute("aria-valuemax", String(on.length)); if (on.length) pick(Math.max(0, on.findIndex((d) => d.hash.startsWith(FROM[k] ?? start.hash)))); ask(); },
      step(d) { pick(Math.max(0, Math.min(on.length - 1, now + d))); },
      run() { cancelAnimationFrame(going2); const T = 14000, t0 = performance.now(); let shown = 0; setGoing(true); const go = (t: number) => { up = Math.min(1, (t - t0) / T); const p = L() + (W - L() - side()) * up; if (t - shown > 700) { let i = on.findIndex((d) => d.x > p); i = i < 0 ? on.length - 1 : i - 1; if (i >= 0) { pick(i); shown = t; } } ask(); if (up < 1 && !dead) going2 = requestAnimationFrame(go); else { going2 = 0; setGoing(false); } }; up = 0; going2 = requestAnimationFrame(go); },
    };
    const get = () => fetch("/data/commits.json").then((r) => r.json()).then((f: File) => { if (dead) return; zero = Date.parse(f.first + "Z"); dots = f.rows.map(([m, r, hash, s]) => { const t = zero + m * 60000, d = new Date(t); return { t, h: d.getUTCHours() + d.getUTCMinutes() / 60, r, s, hash, repo: f.repos[r], x: 0, y: 0 }; }); end = dots.at(-1)!.t + DAY; fit(); setN(dots.length); c.setAttribute("aria-valuemax", String(dots.length)); const i = on.findIndex((d) => d.hash === start.hash); if (i >= 0) pick(i); }).catch(() => {});
    const ro = new ResizeObserver(fit); ro.observe(c); void document.fonts?.ready.then(get);
    return () => { dead = true; ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(going2); c.removeEventListener("pointermove", move); c.removeEventListener("pointerdown", move); c.removeEventListener("keydown", key); };
  }, [start]);
  return (
    <div className="logf">
      <div className="logf-top"><div className="logf-see" role="group" aria-label="Which ones to light up">{SEES.map(([k, t]) => <button key={k} type="button" aria-pressed={see === k} onClick={() => { setSee(k); api.current?.see(k); }}>{t}</button>)}</div><p className="logf-n" aria-live="polite">{n === null ? total : n.toLocaleString("en-GB")}</p></div>
      <canvas ref={cv} tabIndex={0} role="slider" aria-label="Commits, in order. Arrow keys walk along them." aria-valuemin={1} aria-valuemax={1} aria-valuenow={1} />
      <div className="logf-say" style={{ "--signal": hue(at.repo) } as React.CSSProperties}><p className="logf-when">{when(at.at)}<span>{short(at.repo)}</span></p><p className="logf-words"><a href={`https://github.com/${at.repo}/commit/${at.hash}`}>{bare(at.says)}</a></p>
        <p className="logf-do"><button type="button" onClick={() => api.current?.step(-1)}>Before</button><button type="button" onClick={() => api.current?.step(1)}>After</button><button type="button" onClick={() => api.current?.run()} disabled={going}>{going ? "Playing" : "Play it all"}</button></p></div>
    </div>
  );
}
