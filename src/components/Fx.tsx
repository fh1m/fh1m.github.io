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
  const swap = (change: () => void) => { if (calm() || !document.startViewTransition) change(); else document.startViewTransition(async () => { change(); await new Promise((r) => requestAnimationFrame(r)); }).ready.catch(() => {}); };
  // On a bad line a picture sometimes doesn't arrive. The browser gives up at once; we ask twice more, a little later each time.
  useEffect(() => {
    const waits = new Set<number>(), again = (img: HTMLImageElement) => { const n = Number(img.dataset.again ?? 0); if (n > 1 || !img.currentSrc) return; img.dataset.again = String(n + 1); const t = window.setTimeout(() => { waits.delete(t); if (!img.isConnected) return; const { src, srcset } = img; img.removeAttribute("srcset"); img.src = src; if (srcset) img.srcset = srcset; }, 1200 * (n + 1)); waits.add(t); };
    const lost = (e: Event) => { if (e.target instanceof HTMLImageElement) again(e.target); };
    addEventListener("error", lost, true); [...document.images].forEach((i) => { if (i.complete && !i.naturalWidth) again(i); });
    return () => { removeEventListener("error", lost, true); waits.forEach(clearTimeout); };
  }, []);
  useEffect(() => {
    let lit: HTMLElement | null = null;
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const f = (e.target as Element).closest?.<HTMLElement>(".plate, .card"); if (lit && lit !== f) lit.removeAttribute("data-lit"); lit = f; if (!f) return; const r = f.getBoundingClientRect(); f.style.setProperty("--gx", `${e.clientX - r.left}px`); f.style.setProperty("--gy", `${e.clientY - r.top}px`); if (f.classList.contains("card")) { f.style.setProperty("--tx", ((e.clientX - r.left) / r.width - .5).toFixed(3)); f.style.setProperty("--ty", ((e.clientY - r.top) / r.height - .5).toFixed(3)); } f.dataset.lit = ""; };
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return; const t = e.target as Element;
      const card = t.closest<HTMLElement>("a[data-carry]"); if (card) { const g = card.querySelector<HTMLElement>(".glass"); if (g) { g.style.viewTransitionName = "shot"; } return; }
      const z = t.closest<HTMLElement>("a[data-zoom]"); if (!z) return; e.preventDefault();
      const img = z.querySelector("img")!; last.current = z; img.style.viewTransitionName = "zoom";
      // The page shows a smaller copy. Fetch the real one first, but don’t make anybody wait long for it.
      const full = new Image(); full.src = z.getAttribute("href")!; void Promise.race([full.decode().catch(() => {}), new Promise((ok) => { setTimeout(ok, 500); })]).then(() => swap(() => { img.style.viewTransitionName = ""; set({ src: full.src, alt: img.alt, cap: z.closest("figure")?.querySelector("figcaption")?.textContent ?? "", w: +(z.dataset.zoom || 1200), plot: !!z.closest(".plot"), from: z }); }));
    };
    // Coming back with the Back button: the card must not keep the name it left with.
    const show = () => document.querySelectorAll<HTMLElement>(".card .glass").forEach((g) => { g.style.viewTransitionName = ""; });
    document.addEventListener("pointermove", move, { passive: true }); document.addEventListener("click", click); addEventListener("pageshow", show);
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("click", click); removeEventListener("pageshow", show); };
  }, []);
  // Demos and diagrams move only while they can be seen. Off screen they cost a layout on every frame, and nobody is watching.
  useEffect(() => {
    const io = new IntersectionObserver((l) => { for (const e of l) e.target.toggleAttribute("data-rest", !e.isIntersecting); }, { rootMargin: "80px" });
    const known = new WeakSet<Element>(), look = () => document.querySelectorAll(".mark, .beat-rig, .flow, .x, .chair-draw, .how").forEach((e) => { if (!known.has(e)) { known.add(e); io.observe(e); } }); look(); const t = setInterval(look, 4000); return () => { io.disconnect(); clearInterval(t); };
  }, []);
  // Pictograms take turns, two at a time, and then everything is still for a moment. A moving SVG makes the browser redraw what is around it on every frame, and a page of them kept a laptop busy for nothing. Pointing at one always wakes it (picto.css).
  useEffect(() => {
    const seen = new Set<Element>(), known = new WeakSet<Element>(); let turn = 0, beat = 0;
    const io = new IntersectionObserver((l) => { for (const e of l) if (e.isIntersecting) seen.add(e.target); else { seen.delete(e.target); e.target.toggleAttribute("data-rest", true); } });
    // On a phone they wait until the page has stopped, and then go one at a time: a finger on the page matters more than a wheel going round.
    const phone = matchMedia("(pointer: coarse)").matches; let rolling = false, halt = 0; const roll = () => { if (!rolling) { rolling = true; seen.forEach((e) => e.toggleAttribute("data-rest", true)); } clearTimeout(halt); halt = window.setTimeout(() => { rolling = false; beat = 0; next(); }, 450); }; if (phone) addEventListener("scroll", roll, { passive: true });
    const next = () => { document.querySelectorAll(".picto[data-live], button[aria-checked] .picto").forEach((e) => { if (known.has(e) || e.closest(".patrol")) return; known.add(e); e.toggleAttribute("data-rest", true); io.observe(e); }); if (document.hidden || rolling) return; const now = [...seen].filter((e) => e.isConnected); now.forEach((e, i) => { const n = now.length, go = beat % 3 === 0 && (phone ? i === turn % n : n < 3 || i === turn % n || i === (turn + (n >> 1)) % n); e.toggleAttribute("data-rest", !go); }); if (beat++ % 3 === 0) turn++; };
    next(); const first = setTimeout(() => { beat = 0; next(); }, 150), t = setInterval(next, 2600); return () => { io.disconnect(); clearTimeout(first); clearTimeout(halt); clearInterval(t); removeEventListener("scroll", roll); };
  }, []);
  useEffect(() => { if (open && !box.current!.open) box.current!.showModal(); }, [open]);
  const shut = () => { const img = open?.from.querySelector("img"); swap(() => { box.current?.close(); set(null); if (img) img.style.viewTransitionName = "zoom"; }); setTimeout(() => { if (img) img.style.viewTransitionName = ""; }, 700); last.current?.focus({ preventScroll: true }); };
  return (
    <dialog ref={box} className="zoom" aria-label={open?.alt || "Picture"} onCancel={(e) => { e.preventDefault(); shut(); }} onClick={shut}>
      {open && <><figure className={open.plot ? "plot" : undefined}><img src={open.src} alt={open.alt} style={{ maxWidth: `min(94vw, ${open.w}px)` }} />{open.cap && <figcaption>{open.cap}</figcaption>}</figure><button type="button" autoFocus>Put it back</button></>}
    </dialog>
  );
}
