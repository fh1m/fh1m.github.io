/** Nine versions of one program from the night of 22 November 2025. night.json holds two characters a line: indent (+32 when the version before didn't have it) and length. Shapes only, no code. Times are the files' own; five were saved again in 2026, so theirs are gone. */
import data from "./night.json";
import { canvas, slider, readout, tone } from "./ui";
const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", ROWS = 150, COLS = 15;
const V: [string, string][] = [
  ["11:13 pm", "It finds dots in the webcam, and colours them in."], ["", "Press S and it remembers what it’s looking at. Then it tries to find it again."], ["", "Now it knows what things are called as well."], ["", "It was flickering. So it learned to change its mind slowly."],
  ["12:30 am", "A second window, with arrows, to tell me which way to move the camera."], ["", "One window again."], ["1:14 am", "It follows movement too, for when there’s nothing to recognise."], ["1:34 pm, after some sleep I hope", "Plugged into a flight controller, so it can feel itself tilt."], ["", "All of it at the same time, to make it faster."],
];
export function mount(el: HTMLElement) {
  const lines = (data as string[]).map((s) => { const o: [number, number, boolean][] = []; for (let i = 0; i < s.length; i += 2) { const a = A.indexOf(s[i]); o.push([a % 32, A.indexOf(s[i + 1]), a > 31]); } return o; });
  const tall = el.clientWidth < 560, still = matchMedia("(prefers-reduced-motion: reduce)").matches, cv = canvas(el, tall ? 1.05 : .54, "Every line of one program, version by version, filling the wall"), c = cv.ctx, say = readout(el), words = el.querySelector(".readout")!;
  let v = 0, from = 0, k = 1, raf = 0, last = 0, seen = false, touring = !still, wait = 0;
  const draw = () => {
    c.clearRect(0, 0, cv.w, cv.h); const pad = 12, cw = (cv.w - pad * 2) / COLS, rh = (cv.h - pad * 2) / ROWS, L = lines[v], end = from + (L.length - from) * k, unit = (cw - 4) / 44;
    for (const bright of [false, true]) { c.fillStyle = bright ? "#f2f7fc" : tone.main; c.globalAlpha = bright ? 1 : .8; for (let i = 0; i < end; i++) { const [ind, len, fresh] = L[i]; if (!len || fresh !== bright) continue; const x = pad + Math.floor(i / ROWS) * cw, w = Math.min(cw - 4 - ind * unit, len * unit); if (w > 0) c.fillRect(x + ind * unit, pad + (i % ROWS) * rh, w, Math.max(.8, rh * .66)); } } c.globalAlpha = 1;
  };
  const tell = () => { const [t, what] = V[v]; say(`<b>${lines[v].length.toLocaleString("en-GB")} lines.</b> ${t ? `Saved at ${t}. ` : ""}${what}`); };
  const go = (n: number) => { from = n > v ? Math.min(lines[v].length, lines[n].length) : 0; v = n; k = still || from === 0 ? 1 : 0; tell(); draw(); if (k < 1 && !raf) { last = 0; raf = requestAnimationFrame(loop); } };
  const loop = (t: number) => { raf = 0; const dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t; if (k < 1) { k = Math.min(1, k + dt * 1.6); draw(); } else if (touring) { wait += dt; if (wait > 1.1) { wait = 0; if (v < V.length - 1) { s.value = String(v + 2); s.dispatchEvent(new Event("input")); } else { touring = false; words.setAttribute("aria-live", "polite"); } } } if (seen && (k < 1 || touring) && !raf) raf = requestAnimationFrame(loop); };
  const s = slider(el, { label: "Version", min: 1, max: V.length, step: 1, value: 1, id: `night-${Math.random().toString(36).slice(2, 7)}`, fmt: (n) => `${n} of ${V.length}` }, (n) => go(n - 1));
  const mine = () => { touring = false; words.setAttribute("aria-live", "polite"); }; s.addEventListener("pointerdown", mine); s.addEventListener("keydown", mine);
  words.setAttribute("aria-live", still ? "polite" : "off"); tell(); draw(); cv.onResize(draw);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && (k < 1 || touring) && !raf) { last = 0; raf = requestAnimationFrame(loop); } }, { threshold: .4 }).observe(cv.el);
}
