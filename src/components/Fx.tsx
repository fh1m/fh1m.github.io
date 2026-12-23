"use client";
import { useEffect, useRef, useState } from "react";
type Open = { src: string; alt: string; cap: string; w: number; plot: boolean; from: HTMLElement };
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/**
 * The few things that belong to the whole page rather than to one part of it:
 * the light on a frame's edge follows the pointer and a card leans towards it, a pressed picture lifts out to full size, and a pressed card's picture travels to the page it opens.
 */
export default function Fx() {
  const [open, set] = useState<Open | null>(null), box = useRef<HTMLDialogElement>(null), last = useRef<HTMLElement | null>(null);
  const swap = (change: () => void) => { if (calm() || !document.startViewTransition) change(); else document.startViewTransition(async () => { change(); await new Promise((r) => requestAnimationFrame(r)); }); };
  useEffect(() => {
    let lit: HTMLElement | null = null;
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const f = (e.target as Element).closest?.<HTMLElement>(".plate, .card"); if (lit && lit !== f) lit.removeAttribute("data-lit"); lit = f; if (!f) return; const r = f.getBoundingClientRect(); f.style.setProperty("--gx", `${e.clientX - r.left}px`); f.style.setProperty("--gy", `${e.clientY - r.top}px`); if (f.classList.contains("card")) { f.style.setProperty("--tx", ((e.clientX - r.left) / r.width - .5).toFixed(3)); f.style.setProperty("--ty", ((e.clientY - r.top) / r.height - .5).toFixed(3)); } f.dataset.lit = ""; };
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return; const t = e.target as Element;
      const card = t.closest<HTMLElement>("a[data-carry]"); if (card) { const g = card.querySelector<HTMLElement>(".glass"); if (g) { g.style.viewTransitionName = "shot"; } return; }
      const z = t.closest<HTMLElement>("a[data-zoom]"); if (!z) return; e.preventDefault();
      const img = z.querySelector("img")!; last.current = z; img.style.viewTransitionName = "zoom";
      swap(() => { img.style.viewTransitionName = ""; set({ src: img.currentSrc || img.src, alt: img.alt, cap: z.closest("figure")?.querySelector("figcaption")?.textContent ?? "", w: +(z.dataset.zoom || 1200), plot: !!z.closest(".plot"), from: z }); });
    };
    // Coming back with the Back button: the card must not keep the name it left with.
    const show = () => document.querySelectorAll<HTMLElement>(".card .glass").forEach((g) => { g.style.viewTransitionName = ""; });
    document.addEventListener("pointermove", move, { passive: true }); document.addEventListener("click", click); addEventListener("pageshow", show);
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("click", click); removeEventListener("pageshow", show); };
  }, []);
  // Pictograms and small demos move only while they can be seen. Off screen they cost a layout on every frame, and nobody is watching.
  useEffect(() => {
    const io = new IntersectionObserver((l) => { for (const e of l) e.target.toggleAttribute("data-rest", !e.isIntersecting); }, { rootMargin: "80px" });
    document.querySelectorAll(".picto, .mark, .beat-rig").forEach((e) => io.observe(e)); return () => io.disconnect();
  }, []);
  useEffect(() => { if (open && !box.current!.open) box.current!.showModal(); }, [open]);
  const shut = () => { const img = open?.from.querySelector("img"); swap(() => { box.current?.close(); set(null); if (img) img.style.viewTransitionName = "zoom"; }); setTimeout(() => { if (img) img.style.viewTransitionName = ""; }, 700); last.current?.focus({ preventScroll: true }); };
  return (
    <dialog ref={box} className="zoom" aria-label={open?.alt || "Picture"} onCancel={(e) => { e.preventDefault(); shut(); }} onClick={shut}>
      {open && <><figure className={open.plot ? "plot" : undefined}><img src={open.src} alt={open.alt} style={{ maxWidth: `min(94vw, ${open.w}px)` }} />{open.cap && <figcaption>{open.cap}</figcaption>}</figure><button type="button" autoFocus>Put it back</button></>}
    </dialog>
  );
}
