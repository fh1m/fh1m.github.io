"use client";
import { useEffect, useRef, useState } from "react";
/** A page's own depth gauge, beside the long version of a project and beside every note. It reads the headings beside it, fills as you go down, and takes you to any of them. */
export default function Gauge({ minutes, label = "The long version" }: { minutes: number; label?: string }) {
  const ref = useRef<HTMLElement>(null), [heads, setHeads] = useState<{ id: string; text: string }[]>([]), [at, setAt] = useState(-1);
  useEffect(() => {
    const box = ref.current!.closest<HTMLElement>(".deep, .note-read")!, hs = [...box.querySelectorAll<HTMLHeadingElement>(".deep-words > h2, .prose > h2")]; hs.forEach((h) => { h.id ||= (h.textContent ?? "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 48); }); setHeads(hs.map((h) => ({ id: h.id, text: h.textContent ?? "" }))); let raf = 0;
    const read = () => { raf = 0; const r = box.getBoundingClientRect(), k = Math.max(0, Math.min(1, (innerHeight * .4 - r.top) / Math.max(1, r.height - innerHeight * .4))); ref.current?.style.setProperty("--k", k.toFixed(4)); let n = -1; hs.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * .42) n = i; }); setAt(n); };
    const on = () => { raf ||= requestAnimationFrame(read); }; read(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  return <nav className="gauge" ref={ref} aria-label={label}><p>About {minutes} minutes</p><ol>{heads.map((h, i) => <li key={h.id} data-on={i === at || undefined} data-past={i < at || undefined}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol></nav>;
}
