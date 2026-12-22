"use client";
import { useEffect, useRef } from "react";
/** Silent footage that runs only while it is on screen. The poster carries it without JS, or with reduced motion. */
export default function Loop({ src, poster, label, play = true, className }: { src: string; poster: string; label: string; play?: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !play || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { rootMargin: "10% 0px" });
    io.observe(v);
    return () => { io.disconnect(); v.pause(); };
  }, [play]);
  return <video ref={ref} className={className} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" />;
}
