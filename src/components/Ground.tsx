"use client";
import { useEffect } from "react";
/** The room changes colour with the scene: the section nearest the middle of the screen sets --ground. */
export default function Ground() {
  useEffect(() => {
    const scenes = [...document.querySelectorAll<HTMLElement>("[data-ground]")];
    if (!scenes.length) return;
    const root = document.documentElement;
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) root.style.setProperty("--ground", (e.target as HTMLElement).dataset.ground!);
    }, { rootMargin: "-50% 0px -50% 0px" });
    scenes.forEach((s) => io.observe(s));
    return () => { io.disconnect(); root.style.removeProperty("--ground"); };
  }, []);
  return null;
}
