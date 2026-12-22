"use client";
import { useEffect, useRef } from "react";

/** Real pool footage, muted. Paused for reduced motion and when off screen. */
export function HeroFilm({ src, poster, label }: { src: string; poster: string; label: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current; if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <video ref={v} className="hero-film" src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />;
}
