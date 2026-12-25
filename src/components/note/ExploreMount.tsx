"use client";
import { useEffect, useRef, useState } from "react";

type Mod = { mount: (el: HTMLElement, bus: EventTarget) => void | Promise<void> };
const EXPLORABLES: Record<string, () => Promise<Mod>> = {
  colour: () => import("@/explore/colour"), floor: () => import("@/explore/floor"), fossil: () => import("@/explore/fossil"),
  gaps: () => import("@/explore/gaps"), imu: () => import("@/explore/imu"), radio: () => import("@/explore/radio"),
  replay: () => import("@/explore/replay"), snell: () => import("@/explore/snell"),
  wire: () => import("@/explore/wire"),
};
const BENCHES: Record<string, () => Promise<Mod>> = {
  delay: () => import("@/benches/delay"), "depth-scale": () => import("@/benches/depth-scale"), ebhapa: () => import("@/benches/ebhapa"),
  gimbal: () => import("@/benches/gimbal"), "ik-arm": () => import("@/benches/ik-arm"), query: () => import("@/benches/query"),
  "time-units": () => import("@/benches/time-units"), "colour-depth": () => import("@/benches/colour-depth"), haar: () => import("@/benches/haar"),
  dwell: () => import("@/benches/dwell"), ahead: () => import("@/benches/ahead"), passkey: () => import("@/benches/passkey"), cipher: () => import("@/benches/cipher"), tree: () => import("@/benches/tree"), shift: () => import("@/benches/shift"), limits: () => import("@/benches/limits"), horizon: () => import("@/benches/horizon"), dive: () => import("@/benches/dive"), window: () => import("@/benches/window"), magnet: () => import("@/benches/magnet"), leak: () => import("@/benches/leak"), chute: () => import("@/benches/chute"),
  "w-ack": async () => ({ mount: (await import("@/benches/wrong")).ack }), "w-clahe": async () => ({ mount: (await import("@/benches/wrong")).clahe }), "w-glasses": async () => ({ mount: (await import("@/benches/wrong")).glasses }), "w-sign": async () => ({ mount: (await import("@/benches/wrong")).sign }), "w-guard": async () => ({ mount: (await import("@/benches/wrong")).guard }), "w-age": async () => ({ mount: (await import("@/benches/wrong")).age }), "w-memory": async () => ({ mount: (await import("@/benches/wrong")).memory }), "w-crawl": async () => ({ mount: (await import("@/benches/wrong")).crawl }), "w-outside": async () => ({ mount: (await import("@/benches/wrong")).outside }), "w-rota": async () => ({ mount: (await import("@/benches/wrong")).rota }),
  pipe: () => import("@/benches/pipe"), awake: () => import("@/benches/awake"), still: () => import("@/benches/still"), post: () => import("@/benches/post"), tills: () => import("@/benches/tills"), halve: () => import("@/benches/halve"), gate: () => import("@/benches/gate"), boards: () => import("@/benches/boards"), station: () => import("@/benches/station"), walk: () => import("@/benches/walk"), lost: () => import("@/benches/lost"), carryon: () => import("@/benches/carryon"), evening: () => import("@/benches/evening"), steer: () => import("@/benches/steer"), arrows: () => import("@/benches/arrows"), room: () => import("@/benches/room"), school: () => import("@/benches/school"), "teach-head": async () => ({ mount: (await import("@/benches/teach")).head }), "teach-self": async () => ({ mount: (await import("@/benches/teach")).self }),
  helm: () => import("@/benches/helm"), burn: () => import("@/benches/burn"),
  pool: () => import("@/benches/pool"), hull: () => import("@/benches/hull"), flight: () => import("@/benches/flight"), ping: () => import("@/benches/ping"), night: () => import("@/benches/night"), trust: () => import("@/benches/trust"), canary: () => import("@/benches/canary"), unfold: () => import("@/benches/unfold"), "t-copies": async () => ({ mount: (await import("@/benches/tell")).copies }), "t-reading": async () => ({ mount: (await import("@/benches/tell")).reading }), "t-album": async () => ({ mount: (await import("@/benches/tell")).album }), "t-lie": async () => ({ mount: (await import("@/benches/tell")).lie }), "t-family": async () => ({ mount: (await import("@/benches/tell")).family }), "t-motors": async () => ({ mount: (await import("@/benches/there")).motors }), "t-shutter": async () => ({ mount: (await import("@/benches/desk")).shutter }), "t-stick": async () => ({ mount: (await import("@/benches/desk")).stick }), "t-moves": async () => ({ mount: (await import("@/benches/desk")).moves }), "t-pixels": async () => ({ mount: (await import("@/benches/desk")).pixels }), "t-referee": async () => ({ mount: (await import("@/benches/ours")).referee }), "t-blame": async () => ({ mount: (await import("@/benches/ours")).blame }), "t-clocks": async () => ({ mount: (await import("@/benches/ours")).clocks }), "t-mouse": async () => ({ mount: (await import("@/benches/away")).mouse }), "t-drift": async () => ({ mount: (await import("@/benches/away")).drift }), "t-toy": () => import("@/benches/toy"), "t-wired": async () => ({ mount: (await import("@/benches/there")).wired }), switches: () => import("@/benches/switches"), liars: () => import("@/benches/liars"), recorder: () => import("@/benches/recorder"), robosub: () => import("@/benches/robosub"),
};
let bus: EventTarget | undefined;

/** Resolves when the page has been still for a moment. Starting a demo takes a few frames, and mid-scroll is when they would be missed. */
const calm = () => new Promise<void>((ok) => { let t = 0; const end = () => { clearTimeout(t); clearTimeout(cap); removeEventListener("scroll", again); ok(); }, again = () => { clearTimeout(t); t = window.setTimeout(end, 130); }, cap = window.setTimeout(end, 8000); addEventListener("scroll", again, { passive: true }); again(); });

/** Mounts an interactive diagram when it scrolls near. Before that, and without JS, the fallback text stands in. */
const SORRY = "This one didn’t load. The words around it say the same thing.";
export default function ExploreMount({ id, bench, fallback }: { id?: string; bench?: string; fallback: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"wait" | "ready" | "error">("wait");
  useEffect(() => {
    const el = ref.current;
    const load = id ? EXPLORABLES[id] : bench ? BENCHES[bench] : undefined;
    if (!el || !load) { setState("error"); return; }
    let gone = false, drawn = false; const broke = (err: unknown) => { if (gone) return; console.warn("diagram failed", id ?? bench, err); if (!drawn) return setState("error"); const p = document.createElement("p"); p.className = "x-wait"; p.textContent = SORRY; el.replaceChildren(p); }; // leaving the page halfway isn’t a failure. Once a drawing has taken over the box, React must not touch what’s inside it
    let done = false, turned = 0, shape = "", ro: ResizeObserver | undefined;
    // A drawn demo lays itself out for the room it starts in. Turn the phone and it is drawn again; one made of ordinary words and buttons looks after itself.
    const shapeOf = () => { const w = el.clientWidth; return w < 560 ? String(Math.round(w / 60)) : "wide"; };
    const watch = (m: Mod) => { shape = shapeOf(); ro = new ResizeObserver(() => { clearTimeout(turned); turned = window.setTimeout(() => { const now = shapeOf(); if (!el.clientWidth || now === shape || !el.querySelector(".bench-canvas, .x-svg")) return; shape = now; el.style.minHeight = `${el.offsetHeight}px`; el.replaceChildren(); void Promise.resolve(m.mount(el, (bus ??= new EventTarget()))).catch(broke); requestAnimationFrame(() => { el.style.minHeight = ""; }); }, 220); }); ro.observe(el); };
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || done) return;
      done = true; io.disconnect();
      try { await calm(); const m = await load(); drawn = true; el.replaceChildren(); void Promise.resolve(m.mount(el, (bus ??= new EventTarget()))).catch(broke); watch(m); setState("ready"); }
      catch (err) { broke(err); }
    }, { rootMargin: "500px 0px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); ro?.disconnect(); clearTimeout(turned); };
  }, [id, bench]);
  return (
    <div className="x-body" ref={ref} data-state={state}>
      {state === "error" ? <p className="x-wait">{SORRY}</p> : <><noscript><p className="x-wait">{fallback}</p><style>{".x-load{display:none}"}</style></noscript><span className="x-load" aria-hidden="true" /></>}
    </div>
  );
}
