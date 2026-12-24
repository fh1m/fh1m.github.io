"use client";
import { useEffect, useRef, useState } from "react";
import { moments } from "@/data/film";
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
/** The film's moments. Press one and the film goes there; while it plays, the one you're watching lights up. Without scripts it's a list to read. */
export default function Moments({ brief }: { brief?: boolean }) {
  const ref = useRef<HTMLOListElement>(null), film = useRef<HTMLVideoElement | null>(null), [now, setNow] = useState(-1);
  useEffect(() => {
    const v = (film.current = document.querySelector<HTMLVideoElement>("video[data-film=sauvc]")); if (!v) return;
    const tick = () => { let k = -1; moments.forEach((m, i) => { if (v.currentTime >= m.at - .05) k = i; }); setNow(v.currentTime > 0 ? k : -1); };
    v.addEventListener("timeupdate", tick); v.addEventListener("seeked", tick); return () => { v.removeEventListener("timeupdate", tick); v.removeEventListener("seeked", tick); };
  }, []);
  const go = (at: number) => {
    const v = film.current; if (!v) return; const jump = () => { v.currentTime = at; void v.play().catch(() => {}); }; if (v.readyState > 0) jump(); else { v.addEventListener("loadedmetadata", jump, { once: true }); v.load(); }
    const r = v.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) v.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return <ol className="moments" data-brief={brief || undefined} ref={ref} aria-label="Moments in the film">{moments.map((m, i) => <li key={m.at}><button type="button" onClick={() => go(m.at)} aria-current={i === now ? "true" : undefined}><time>{clock(m.at)}</time><b>{m.name}</b><span>{m.says}</span></button></li>)}</ol>;
}
