"use client";
import { useEffect, useRef, useState } from "react";
import type { Name } from "@/bench/stage";
import { bench } from "@/data/bench";
/** How many pictures there are of it coming apart. Recorded with scripts/bench-film. */
const APART = 70, at = "/media/bench/film", TALL = "(max-width: 56rem), (max-width: 62rem) and (max-height: 32rem)";
const say = (id: Name) => `${bench.find((b) => b.id === id)!.name} on a turntable, wired to a remote control`;
/** One picture of a machine on the bench, in the framing a wide window or a phone needs. */
export const Pose = ({ id }: { id: Name }) => <picture><source media={TALL} srcSet={`${at}/${id}-tall.webp`} width={900} height={1000} /><img className="bench-still" fetchPriority="high" src={`${at}/${id}-wide.webp`} width={2500} height={1000} alt={say(id)} /></picture>;
/**
 * The bench without the bench: a recording of the real one, in the same place and at the same size, so the page opens moving on any computer.
 * `far` says how far the page has scrolled through it (0 to 5, see frame() in Bench.tsx); past 0 the film gives way to pictures of it coming apart. `scrub` fetches those.
 */
export default function Film({ id, gone, scrub, far, spot, waking }: { id: Name; gone: boolean; scrub: boolean; far: React.RefObject<() => number>; spot?: boolean; waking?: boolean }) {
  const vid = useRef<HTMLVideoElement>(null), cv = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null), [set, setSet] = useState<"wide" | "tall" | null>(null), [runs, setRuns] = useState(false);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const m = matchMedia(TALL), go = () => { setRuns(false); setSet(m.matches ? "tall" : "wide"); }; go(); m.addEventListener("change", go); return () => m.removeEventListener("change", go); }, []);
  const mine = id === "e-bhapa" && !gone;
  useEffect(() => { // Plays only while it is on the screen.
    const v = vid.current; if (!v || !mine) { v?.pause(); return; } let on = false; const go = () => { if (on && far.current() < .04) v.play().catch(() => {}); else v.pause(); }; const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; go(); }); io.observe(v); addEventListener("scroll", go, { passive: true }); return () => { io.disconnect(); removeEventListener("scroll", go); };
  }, [mine, set, far]);
  useEffect(() => {
    if (!scrub || !set || !mine) return; const c = cv.current!, x = c.getContext("2d")!, files: (Blob | undefined)[] = [], bits: (ImageBitmap | undefined)[] = [], asked = new Set<number>(), opening = new Set<number>(); let dead = false, busy = 0, drawn = -1, raf = 0, now = 0, started = false;
    const goal = () => far.current() / 5 * (APART - 1);
    const fetchOne = () => { if (dead || !started) return; const g = Math.round(goal()); while (busy < (far.current() > .01 ? 5 : 2)) { let pick = -1; for (const step of [8, 4, 2, 1]) { for (let d = 0; d < APART && pick < 0; d += step) for (const i of [Math.round(g / step) * step + d, Math.round(g / step) * step - d]) if (i >= 0 && i < APART && !asked.has(i)) { pick = i; break; } if (pick >= 0) break; } if (pick < 0) return; const i = pick; asked.add(i); busy++; fetch(`${at}/apart-${set}/${String(i).padStart(2, "0")}.avif`, { priority: "low" }).then((r) => r.ok ? r.blob() : Promise.reject()).then((b) => { files[i] = b; }).catch(() => {}).finally(() => { busy--; wake(); fetchOne(); }); } };
    const unpack = () => { const g = Math.round(now), w = c.width, h = c.height; for (let d = 0; d < 7; d++) for (const i of [g + d, g - d]) { if (opening.size > 1) return; if (!files[i] || bits[i] || opening.has(i)) continue; opening.add(i); createImageBitmap(files[i]!, { resizeWidth: w, resizeHeight: h, resizeQuality: "medium" }).then((b) => { opening.delete(i); if (dead) return b.close(); bits[i] = b; const held = bits.flatMap((v, j) => v ? [j] : []); if (held.length > 16) for (const j of held.sort((p, q) => Math.abs(q - now) - Math.abs(p - now)).slice(0, held.length - 16)) { bits[j]!.close(); bits[j] = undefined; } wake(); }, () => { opening.delete(i); }); } };
    const draw = () => { raf = 0; const g = goal(); now += (g - now) * .28; if (Math.abs(g - now) < .2) now = g; const on = far.current() > .012; const n = Math.round(now); let i = -1; for (let d = 0; d < APART && i < 0; d++) i = bits[n + d] ? n + d : bits[n - d] ? n - d : -1; if (i >= 0 && i !== drawn) { x.drawImage(bits[i]!, 0, 0, c.width, c.height); drawn = i; c.dataset.at = String(i); } box.current?.toggleAttribute("data-apart", on && drawn >= 0); unpack(); if (now !== g) raf = requestAnimationFrame(draw); };
    const wake = () => { if (!raf && !dead) raf = requestAnimationFrame(draw); }, scroll = () => { if (!started) { started = true; fetchOne(); } wake(); };
    const fit = () => { const q = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(c.clientWidth * q), h = Math.round(c.clientHeight * q); if (!w || Math.abs(w - c.width) < 8) return; c.width = w; c.height = h; drawn = -1; bits.forEach((b) => b?.close()); bits.length = 0; wake(); }; fit(); const ro = new ResizeObserver(fit); ro.observe(c);
    const later = setTimeout(scroll, 1600); addEventListener("scroll", scroll, { passive: true }); return () => { dead = true; clearTimeout(later); ro.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", scroll); bits.forEach((b) => b?.close()); };
  }, [scrub, set, mine, far]);
  return (
    <div className="bench-film" ref={box} data-gone={gone || undefined} data-waking={waking || undefined}>
      <Pose id={id} />
      {set && id === "e-bhapa" && <video key={set} ref={vid} data-on={runs || undefined} muted loop playsInline autoPlay preload="auto" aria-hidden="true" tabIndex={-1} onPlaying={() => setRuns(true)}><source src={`${at}/open-${set}.mp4`} type="video/mp4" /></video>}
      {scrub && <canvas ref={cv} aria-hidden="true" />}
      {spot && <span className="cue film-cue" aria-hidden="true"><i /><i /><i /><i /></span>}
    </div>
  );
}
