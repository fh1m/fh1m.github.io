/** Two circuit boards, drawn in KiCad and never made. The pictures are KiCad's own renders. Every ring is a real complaint from its checker, 24 December 2026, where it found it. */
import faults from "./boards.json";
import { canvas, slider, buttons, readout, tone } from "./ui";
type Kind = "short" | "cross" | "crowd" | "close" | "loose";
const F = faults as unknown as Record<string, [number, number, Kind][]>, NAME = { carrier: "The carrier", navpuck: "NavPuck" } as const, SAY: Record<Kind, [string, string]> = { short: ["touching that shouldn’t", "#ff5a6e"], cross: ["wires crossing on one layer", "#ff5a6e"], loose: ["not connected yet", "#ffd166"], close: ["too close together", "#7cc0ff"], crowd: ["parts crowding each other", "#7cc0ff"] };
type Id = keyof typeof NAME;
export function mount(el: HTMLElement) {
  const cv = canvas(el, el.clientWidth < 560 ? .9 : .62, "A circuit board you can turn round"), c = cv.ctx, say = readout(el), still = matchMedia("(prefers-reduced-motion: reduce)").matches, img: Record<string, HTMLImageElement> = {};
  let id: Id = "carrier", wrong = false, turn = 3, n = 0, raf = 0, last = 0, seen = false, touched = false, down: number | null = null, from = 0;
  const pic = (k: string) => { if (!img[k]) { const i = new Image(); i.onload = () => draw(); i.src = `/media/boards/${k}.webp`; img[k] = i; } return img[k]; }, frame = (t: number) => `${id}-${String(((Math.round(t) % 36) + 36) % 36).padStart(2, "0")}`;
  const draw = () => {
    c.fillStyle = "#05080c"; c.fillRect(0, 0, cv.w, cv.h); const i = pic(wrong ? `${id}-top` : frame(turn)); if (!i.complete || !i.naturalWidth) return; const k = Math.min(cv.w / i.naturalWidth, cv.h / i.naturalHeight), w = i.naturalWidth * k, h = i.naturalHeight * k, x = (cv.w - w) / 2, y = (cv.h - h) / 2;
    c.globalAlpha = wrong ? .55 : 1; c.drawImage(i, x, y, w, h); c.globalAlpha = 1; if (!wrong) return;
    F[id].slice(0, Math.floor(n)).forEach(([a, b, t], j) => { const age = Math.min(1, (n - j) / 6), r = (Math.max(5, w * .013)) * (3 - 2 * age); c.strokeStyle = SAY[t][1]; c.globalAlpha = .35 + .6 * age; c.lineWidth = 2; c.beginPath(); c.arc(x + a * w, y + b * h, r, 0, 7); c.stroke(); }); c.globalAlpha = 1;
  };
  const tell = () => { if (!wrong) { say(id === "carrier" ? "<b>The carrier.</b> USB goes in at one end, a small computer sits at the other, and a motion sensor hides in the corner where nothing shakes it." : "<b>NavPuck.</b> A computer, GPS, a motion sensor and a battery, on a disc the size of a biscuit. Its own document says it’s ready to be made."); return; } const g: Partial<Record<Kind, number>> = {}; F[id].forEach(([, , t]) => (g[t] = (g[t] ?? 0) + 1)); say(`<b>${F[id].length} complaints.</b> ` + (Object.keys(SAY) as Kind[]).filter((t) => g[t]).map((t) => `${g[t]} ${SAY[t][0]}`).join(", ") + "."); };
  const loop = (t: number) => { raf = 0; const dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t; if (wrong) n = Math.min(F[id].length + 6, n + dt * (id === "carrier" ? 14 : 95)); else if (!touched) { turn += dt * 3.2; s.value = String(Math.round(((turn % 36) + 36) % 36) * 10); out(); } draw(); if (seen && (wrong ? n < F[id].length + 6 : !touched)) raf = requestAnimationFrame(loop); };
  const go = () => { if (still) { n = 999; draw(); return; } last = 0; if (!raf) raf = requestAnimationFrame(loop); }, set = () => { n = 0; tell(); draw(); go(); };
  const s = slider(el, { label: "Turn it", min: 0, max: 350, step: 10, value: 30, id: `brd-${Math.random().toString(36).slice(2, 7)}`, fmt: (v) => `${v}°` }, (v) => { touched = true; turn = v / 10; if (wrong) { wrong = false; mark(); tell(); } draw(); }), out = () => { el.querySelector<HTMLOutputElement>(`output[for="${s.id}"]`)!.textContent = `${s.value}°`; };
  buttons(el, (Object.keys(NAME) as Id[]).map((k) => ({ label: NAME[k], pressed: k === id, on: () => { id = k; set(); } })), "Which board");
  const view = buttons(el, [{ label: "Look at it", pressed: true, on: () => { wrong = false; set(); } }, { label: "Ask the checker", pressed: false, on: () => { wrong = true; set(); } }], "What to show"), mark = () => view.forEach((b, i) => b.setAttribute("aria-pressed", String((i === 1) === wrong)));
  cv.el.style.touchAction = "pan-y"; cv.el.style.cursor = "grab";
  cv.el.addEventListener("pointerdown", (e) => { if (wrong) return; down = e.clientX; from = turn; touched = true; cv.el.setPointerCapture(e.pointerId); }); cv.el.addEventListener("pointermove", (e) => { if (down === null) return; turn = from + (e.clientX - down) / 14; s.value = String((((Math.round(turn) % 36) + 36) % 36) * 10); out(); draw(); }); for (const k of ["pointerup", "pointercancel"]) cv.el.addEventListener(k, () => { down = null; for (let i = 0; i < 36; i += 3) pic(frame(i)); });
  tell(); draw(); cv.onResize(draw); void tone; new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go(); }, { threshold: .3 }).observe(cv.el);
}
