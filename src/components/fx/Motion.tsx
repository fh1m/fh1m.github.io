"use client";
/** Smooth native scroll (Lenis), reveal-on-enter and the depth gauge. Content is complete without it. */
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Lenis from "lenis";

export function Motion() {
  const path = usePathname();
  useEffect(() => {
    document.documentElement.classList.add("js");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el, i) => { el.style.transitionDelay = `${Math.min(Number(el.dataset.delay ?? 0), 600)}ms`; if (el.getBoundingClientRect().top < innerHeight) setTimeout(() => el.classList.add("in"), 60 + i * 70); else io.observe(el); });
    const root = document.documentElement;
    const onScroll = () => { const max = Math.max(1, root.scrollHeight - innerHeight); root.style.setProperty("--p", String(Math.min(1, scrollY / max))); };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); };
  }, [path]);
  return null;
}
