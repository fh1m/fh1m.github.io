"use client";
import { useEffect, useRef } from "react";
import { count, type Reel as Data } from "@/data/reel";
interface Label { t: string; u: string; c: string; f: number; p: [number, number][] }
const SIZE = { arati: [1920, 1080], srot: [1920, 1080] } as const;
/** What to fetch first: what is on the screen, then each stop’s own picture, then a thin set of the whole journey, then everything near by. [every how many, how far] */
const ORDER = [[1, 2], [12, 999], [1, 10], [4, 999], [1, 45]] as const;
const pad = (n: number) => String(n + 1).padStart(4, "0"), src = (set: string, small: boolean, n: number) => `/media/reel/${set}/${small ? "mobile" : "desktop"}/${pad(n)}.avif`;
/** Words that need their conditions with them, or a plainer way of saying it. */
const SAY: Record<string, string> = { "99.0 detections a second": "99 looks a second, on a bench", "link to the deck": "talks to the poolside", "drives the ESCs, reads RPM": "talks to the motors", "A3144 Hall sensor, MOSFET cut": "feels for the magnet", "63.8° in air, 46.7° in water": "looks straight down", "heave and pitch, 519.0 mm apart": "up, down, and no nodding", "sway and yaw, 350.0 mm apart": "sideways, and turning", "surge, on the hull axis": "forwards", "240.3 mm apart": "no rolling over", "flooded, shapes the flow": "fills with water", "makes no turning force": "pushes, and nothing else" };
/**
 * Scroll through a machine. The picture stays put while the words go by, and each stop has the picture that belongs to it (data/reel.ts).
 * Pictures are fetched near the reader first, unpacked off the page, and only a couple of dozen are kept. Without scripts, or with motion turned off, each stop simply has its own picture.
 */
export default function Reel({ data, id }: { data: Data; id: string }) {
  const root = useRef<HTMLElement>(null), cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const el = root.current!, c = cv.current!, x = c.getContext("2d")!; let set = -1, labels: Label[] = [], now = -1, drawn = -1, raf = 0, last = 0, near = false, busy = 0, dead = false, H = 0, W = 0, q = 1, ink = "#0a68ff";
    let files: (Blob | undefined)[] = [], bits: (ImageBitmap | undefined)[] = [], asked = new Set<number>(), opening = new Set<number>(); const li = [...el.querySelectorAll<HTMLElement>("[data-at]")], small = () => set === 1, k = () => set ? 2 : 1;
    // Between two stops the picture moves evenly from one to the next; before the first and after the last it runs to the ends.
    const want = () => { const mid = innerHeight / 2, pts = li.map((e) => { const r = e.getBoundingClientRect(); return [r.top + r.height / 2 - mid, +e.dataset.at!] as const; }), box = el.getBoundingClientRect(), all: (readonly [number, number])[] = [[box.top, data.from], ...pts, [box.bottom - innerHeight, data.to]]; if (box.top > 0) return data.from; for (let i = 1; i < all.length; i++) if (all[i][0] > 0) { const [a, f] = all[i - 1], [b, t] = all[i]; return f + (t - f) * Math.min(1, Math.max(0, -a / Math.max(1, b - a))); } return data.to; };
    const lo = () => Math.floor(data.from / k()), hi = () => Math.min(count[data.set][set] - 1, Math.round(data.to / k())), at = (f: number) => Math.max(lo(), Math.min(hi(), Math.round(f / k())));
    const more = () => { if (dead || !near) return; const c0 = at(want()); while (busy < (small() ? 4 : 6)) { let pick = -1; for (const [step, far] of ORDER) { const from = Math.round(c0 / step) * step, reach = Math.min(far, hi() - lo()); for (let d = 0; d <= reach && pick < 0; d += step) for (const i of [from + d, from - d]) if (i >= lo() && i <= hi() && !asked.has(i)) { pick = i; break; } if (pick < 0 && step === 1 && far === 2) pick = data.stops.map((s) => at(s.at)).find((i) => !asked.has(i)) ?? -1; if (pick >= 0) break; } if (pick < 0) return; const i = pick, was = set; asked.add(i); busy++; fetch(src(data.set, small(), i)).then((r) => r.ok ? r.blob() : Promise.reject()).then((b) => { if (was === set) files[i] = b; }).catch(() => {}).finally(() => { busy--; open(); more(); wake(); }); } };
    // Unpacked at the size it will be shown, so the graphics chip is never handed pixels nobody sees.
    const unpack = (f: Blob) => { const [w, h] = small() ? [900, 1600] : SIZE[data.set], s = Math.max(W / w, H / h); return s < .95 && s > 0 ? createImageBitmap(f, { resizeWidth: Math.ceil(w * s), resizeHeight: Math.ceil(h * s), resizeQuality: "medium" }) : createImageBitmap(f); };
    const open = () => { const c0 = at(now < 0 ? want() : now); for (let d = 0; d < 10; d++) for (const i of [c0 + d, c0 - d]) { if (opening.size > 2) return; if (!files[i] || bits[i] || opening.has(i)) continue; const was = set; opening.add(i); unpack(files[i]!).then((b) => { opening.delete(i); if (dead || was !== set) return b.close(); bits[i] = b; const held = bits.flatMap((v, j) => v ? [j] : []), keep = small() ? 14 : 24; if (held.length > keep) for (const j of held.sort((a, b2) => Math.abs(b2 - at(now)) - Math.abs(a - at(now))).slice(0, held.length - keep)) if (j !== drawn) { bits[j]!.close(); bits[j] = undefined; } wake(); open(); }, () => { opening.delete(i); }); }
      if (!bits.some(Boolean)) { const i = files.findIndex(Boolean); if (i >= 0 && !opening.has(i)) { opening.add(i); unpack(files[i]!).then((b) => { opening.delete(i); bits[i] = b; wake(); }, () => opening.delete(i)); } } };
    const tags = (n: number, x0: number, y0: number, w: number, h: number) => {
      const fs = (small() ? 13 : 16) * q, lh = fs * 1.35, out: { l: Label; u: string; x: number; y: number; ty: number; a: number; tw: number }[] = [], T = `640 ${fs}px Archivo, sans-serif`, U = `450 ${fs * .9}px Archivo, sans-serif`;
      for (const l of labels) { const j = n - l.f, p = l.p[j]; if (!p) continue; const X = x0 + p[0] * w, Y = y0 + p[1] * h; if (X < 6 || X > W - 6 || Y < 76 * q || Y > H * (small() ? .62 : .96)) continue; const u = small() ? "" : SAY[l.u] ?? l.u; x.font = T; let tw = x.measureText(l.t).width; if (u) { x.font = U; tw = Math.max(tw, x.measureText(u).width); } out.push({ l, u, x: X, y: Y, ty: Y, a: Math.min(1, (j + 1) / 5, (l.p.length - j) / 5), tw }); }
      for (const s of ["R", "L"]) { const col = out.filter((o) => o.l.c === s).sort((a, b) => a.y - b.y), gap = lh * (small() ? 1.9 : 3.1); for (let j = 1; j < col.length; j++) col[j].ty = Math.max(col[j].ty, col[j - 1].ty + gap); const over = col.length ? col.at(-1)!.ty - H * (small() ? .6 : .92) : 0; if (over > 0) for (const o of col) o.ty -= over; }
      const wide = Math.max(0, ...out.filter((o) => o.l.c === "R").map((o) => o.tw)), edge = (small() ? 14 : 44) * q;
      for (const { l, u, x: X, y: Y, ty, a, tw } of out) {
        let tx, by = ty; if (l.c === "R") tx = small() ? W - tw - edge : Math.min(W, x0 + w) - wide - edge; else if (l.c === "L") tx = edge; else { tx = Math.max(edge, Math.min(X + 40 * q, W - tw - edge)); by = l.c === "B" ? Y + 80 * q : Y - 70 * q; } if (by < 100 * q) by = 100 * q;
        const ex = tx > X ? tx - 9 * q : tx + tw + 9 * q, cy = by - fs * .3; x.globalAlpha = a; x.lineCap = "round"; for (const [col, lw] of [["#000", 4], ["#edf3f8", 1.4]] as const) { x.strokeStyle = col; x.lineWidth = lw * q; x.beginPath(); x.moveTo(X, Y); x.lineTo(ex, cy); x.stroke(); }
        x.fillStyle = "#000"; x.beginPath(); x.arc(X, Y, 6.5 * q, 0, 7); x.fill(); x.fillStyle = ink; x.beginPath(); x.arc(X, Y, 4.5 * q, 0, 7); x.fill(); x.fillStyle = "#070d14e6"; x.beginPath(); x.roundRect(tx - 9 * q, by - fs * 1.25, tw + 18 * q, fs * (u ? 2.95 : 1.8), 6 * q); x.fill(); x.fillStyle = "#edf3f8"; x.font = T; x.fillText(l.t, tx, by); if (u) { x.fillStyle = "#a2b1c0"; x.font = U; x.fillText(u, tx, by + lh); }
      } x.globalAlpha = 1;
    };
    const draw = (t: number) => {
      raf = 0; const goal = want(), dt = last ? Math.min(120, t - last) : 16; last = t; now = now < 0 || Math.abs(goal - now) < .15 ? goal : now + (goal - now) * (1 - Math.exp(-dt / 80)); more(); open(); const n = at(now); let i = -1; for (let d = 0; d <= hi() - lo() && i < 0; d++) i = bits[n + d] ? n + d : bits[n - d] ? n - d : -1;
      if (i >= 0 && i !== drawn) { const b = bits[i]!, s = Math.max(W / b.width, H / b.height), w = b.width * s, h = b.height * s, X = (W - w) / 2, Y = (H - h) / 2; x.globalCompositeOperation = "source-over"; x.drawImage(b, X, Y, w, h); if (data.set === "srot") { x.globalCompositeOperation = "difference"; x.fillStyle = "#0d0f11"; x.fillRect(0, 0, W, H); x.globalCompositeOperation = "source-over"; } /* that set was drawn on dark grey, and this room is black */ tags(i, X, Y, w, h); drawn = i; c.dataset.at = String(i); }
      if (now !== goal || i !== n) raf = near && now !== goal ? requestAnimationFrame(draw) : 0; if (!raf) last = 0;
    };
    const wake = () => { if (!raf && near && !dead) raf = requestAnimationFrame(draw); };
    const fit = () => { const was = W, up = innerWidth / innerHeight < .8 ? 1 : 0; q = Math.min(devicePixelRatio || 1, up ? 2 : 1.5); W = c.width = Math.round(c.clientWidth * q); H = c.height = Math.round(c.clientHeight * q); drawn = -1; if (Math.abs(W - was) > was * .15) { bits.forEach((b) => b?.close()); bits = []; } ink = getComputedStyle(el).getPropertyValue("--signal").trim() || ink; if (up !== set) { set = up; bits.forEach((b) => b?.close()); files = []; bits = []; asked = new Set(); opening = new Set(); labels = []; if (near) begin(); } wake(); };
    const begin = () => { const was = set; fetch(`/media/reel/${data.set}/${was ? "mobile" : "desktop"}/labels.json`).then((r) => r.json()).then((l) => { if (was === set) { labels = l; drawn = -1; wake(); } }).catch(() => {}); more(); };
    const io = new IntersectionObserver(([e]) => { const first = !near && e.isIntersecting && !asked.size; near = e.isIntersecting; if (first) begin(); if (near) { addEventListener("scroll", wake, { passive: true }); wake(); } else removeEventListener("scroll", wake); }, { rootMargin: "120% 0px" }); fit(); io.observe(el); const ro = new ResizeObserver(fit); ro.observe(c);
    return () => { dead = true; io.disconnect(); ro.disconnect(); removeEventListener("scroll", wake); cancelAnimationFrame(raf); bits.forEach((b) => b?.close()); };
  }, [data]);
  return (
    <section className="reel" id={`${id}-reel`} ref={root} aria-labelledby={`${id}-reel-h`}>
      <div className="reel-stick" aria-hidden="true"><canvas ref={cv} /></div>
      <ol>{data.stops.map((s, i) => { const H = i ? "h3" : "h2"; return (
        <li key={s.title} data-at={s.at} data-side={s.side}><img src={src(data.set, false, s.at)} alt="" loading="lazy" decoding="async" /><div><H id={i ? undefined : `${id}-reel-h`}>{s.title}</H><p>{s.says}{s.href && <> <a href={s.href}>{s.link}</a></>}</p></div></li>); })}</ol>
      <p className="reel-by"><img src="/media/reel/compasless.webp" alt="" width={96} height={96} /><span>The real CAD, drawn by <a href={data.more[0]}>Compasless</a>. <a href={data.more[0]}>{data.more[1]}</a></span></p>
      <noscript><style>{".reel-stick{display:none}.reel li{min-height:0!important}.reel li>img{display:block!important}"}</style></noscript>
    </section>
  );
}
