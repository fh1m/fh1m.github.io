/**
 * What this computer can be asked to do. A laptop's small built-in graphics chip needs 30 to 90 ms for one picture of the bench, and while it is drawing nothing else on the page moves either.
 * "small" gets the film (components/Film.tsx) and builds the real machine only when somebody reaches for it. "full" gets the real one straight away.
 * Asked from a tiny worker, because on exactly those computers the question itself can hold a page for seconds, and asked once: the answer is kept.
 */
export type Chip = "small" | "full";
const KEY = "chip";
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
/** A chip that turned out slower than its name. Next time the page starts with the film. */
export const remember = (c: Chip) => { try { localStorage.setItem(KEY, c); } catch { /* private window: it is simply asked again */ } };
const ask = () => new Promise<string>((ok) => {
  const url = URL.createObjectURL(new Blob([`let n = "none"; try { const gl = new OffscreenCanvas(1, 1).getContext("webgl2"), info = gl && gl.getExtension("WEBGL_debug_renderer_info"); n = gl ? String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : "none"; } catch {} postMessage(n);`], { type: "text/javascript" })), w = new Worker(url), end = (v: string) => { clearTimeout(late); w.terminate(); URL.revokeObjectURL(url); ok(v); };
  const late = setTimeout(() => end("no answer"), 4000); /* no answer in four seconds is an answer */ w.onmessage = (e) => end(String(e.data)); w.onerror = () => end("");
});
const BY_HAND = /swiftshader|llvmpipe|softpipe|software|basic render|none|no answer/i, LITTLE = /intel(?!.*\barc\b)|mali|adreno|powervr|videocore|vivante|radeon(\(tm\))? (vega|r[2-7]\b)|geforce (8|9|gt ?\d|mx)/i;
const canAsk = () => typeof Worker === "function" && typeof OffscreenCanvas === "function";
let known: Promise<{ chip: Chip; hand: boolean }> | null = null;
/** hand: no graphics card at all, the processor draws every pixel. */
export const chip = () => known ??= (async () => {
  const kept = read(); if (kept === "small") return { chip: "small" as const, hand: false };
  const name = canAsk() ? await ask() : "", hand = BY_HAND.test(name); if (kept === "full") return { chip: "full" as const, hand };
  const small = hand || LITTLE.test(name) || matchMedia("(pointer: coarse)").matches; if (small && !hand) remember("small"); return { chip: small ? "small" as const : "full" as const, hand };
})();
