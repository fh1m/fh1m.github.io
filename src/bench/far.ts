/**
 * The page's end of a bench that is drawn on another thread (worker.ts), so a slow phone can scroll and answer while the robot moves.
 * Only for Chrome-like browsers on touch screens: that is where the slow phones are, and Safari hasn't been tried. Everything else uses mountStage.
 */
import type { Hand, Name, Stage, StageEvents, Zone } from "./stage";
import type { FromWorker, ToWorker } from "./worker";

export const canGoFar = () => typeof Worker === "function" && typeof OffscreenCanvas === "function" && "transferControlToOffscreen" in HTMLCanvasElement.prototype && "userAgentData" in navigator && matchMedia("(pointer: coarse)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Resolves with the stage once the worker has drawn it, and rejects if it can't, so the caller can draw it here instead. `early` gets the stage at once, for aiming it while it is still being built. */
export function farStage(el: HTMLElement, first: Name, ev: StageEvents, early: (s: Stage) => void): Promise<Stage> {
  return new Promise((ok, no) => {
    const work = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" }), cvs = document.createElement("canvas"), say = (m: ToWorker, move: Transferable[] = []) => work.postMessage(m, move);
    cvs.style.width = cvs.style.height = "100%"; el.append(cvs);
    let zones: Partial<Record<Zone, [number, number, number]>> = {}, held: Zone | null = null, up = false, over = false;
    const box = () => ({ w: el.clientWidth, h: el.clientHeight }), hand = (e: PointerEvent): Hand => { const q = cvs.getBoundingClientRect(); return { u: (e.clientX - q.left) / q.width, v: (e.clientY - q.top) / q.height, x: e.clientX, y: e.clientY, type: e.pointerType, id: e.pointerId }; };
    // Steering or scrolling has to be settled here and now. By the time the worker answered, the page would already have moved.
    const pick = (m: Hand) => { const { w, h } = box(); return (["button", "stick", "dial", "table"] as const).find((n) => { const z = zones[n]; return z && Math.hypot((m.u - z[0]) * w / h, m.v - z[1]) < z[2]; }) ?? null; };
    const ro = new ResizeObserver(() => say({ t: "size", ...box() })), io = new IntersectionObserver(([e]) => say({ t: "seen", yes: e.isIntersecting })), touch = () => say({ t: "touched" });
    // The worker only reports the stick when it moves, but the letters that lean with it need a call on every frame until they have caught up.
    let x = 0, y = 0, left = 0, raf = 0; const lean = () => { ev.drive?.(x, y); raf = --left > 0 ? requestAnimationFrame(lean) : 0; };
    const drop = () => { if (!held) return; held = null; say({ t: "up" }); };
    const end = () => { if (over) return; over = true; clearTimeout(late); cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("pointerdown", touch); work.terminate(); cvs.remove(); };
    const fail = (why: unknown) => { if (over) return; end(); if (up) ev.slow?.(); else no(why); }, late = setTimeout(() => fail("no answer"), 20_000); // a worker that never speaks has not loaded; a slow one says it is alive and gets all the time it needs
    cvs.addEventListener("pointerdown", (e) => { const m = hand(e), z = pick(m); if (!z) return; if (z !== "button") { held = z; cvs.setPointerCapture(e.pointerId); } say({ t: "down", hand: m }); });
    cvs.addEventListener("pointermove", (e) => { if (held) say({ t: "move", hand: hand(e) }); }); cvs.addEventListener("pointerup", drop); cvs.addEventListener("pointercancel", drop);
    cvs.addEventListener("touchmove", (e) => { if (held && held !== "table") e.preventDefault(); }, { passive: false }); addEventListener("pointerdown", touch, { once: true, passive: true });
    const stage: Stage = {
      spot() { const { w, h } = box(), z = zones.stick; return z ? [z[0] * w, z[1] * h] : null; }, show: (name) => say({ t: "show", name }), aim: (shot, now) => say({ t: "aim", shot, now }), stick: (x, y) => say({ t: "stick", x, y }),
      release: () => say({ t: "release" }), press: () => say({ t: "press" }), key: (k) => say({ t: "key", k }), dispose: end,
    };
    work.onerror = (e) => fail(e.message);
    work.onmessage = ({ data: m }: MessageEvent<FromWorker>) => {
      if (over) return;
      if (m.t === "alive") clearTimeout(late); else if (m.t === "zones") zones = m.z; else if (m.t === "drive") { x = m.x; y = m.y; left = 70; if (!raf) raf = requestAnimationFrame(lean); } else if (m.t === "change") ev.change?.(m.name); else if (m.t === "said") ev.said?.(m.s); else if (m.t === "pressed") ev.pressed?.(); else if (m.t === "touched") ev.touched?.();
      else if (m.t === "dial") ev.dial?.(m.d); else if (m.t === "slow") ev.slow?.(); else if (m.t === "fail") fail(m.why); else if (m.t === "ready") { up = true; ev.ready?.(); ok(stage); }
    };
    const canvas = cvs.transferControlToOffscreen(); say({ t: "start", canvas, ...box(), dpr: devicePixelRatio || 1, first, solo: !!ev.dial }, [canvas]); ro.observe(el); io.observe(el); early(stage);
  });
}
