/** A competition run as a list of jobs. In the champions' published 2024 run, three of the four jobs are wrapped so that failing one doesn't end the run. */
import { canvas, buttons, readout, tone } from "./ui";
const JOBS = ["Gate", "Octagon", "Torpedoes", "Bins"];
export function mount(el: HTMLElement) {
  const tall = el.clientWidth < 560, still = matchMedia("(prefers-reduced-motion: reduce)").matches, cv = canvas(el, tall ? .62 : .36, "Four jobs in a row, and a robot working through them"), c = cv.ctx, say = readout(el), bad = [false, true, false, false];
  let on = false, x = still ? 9 : 0, raf = 0, last = 0, seen = false;
  const stopAt = () => { const i = bad.indexOf(true); return on || i < 0 ? 4 : i; };
  const draw = () => {
    const { w, h } = cv, fs = Math.max(12.5, Math.min(16, w / 42)), pad = w * .09, st = (w - pad * 1.6) / 4, y = h * .44, X = (i: number) => pad + st * (i + .5), end = stopAt(), p = Math.min(x, end < 4 ? end + .5 : 4.4), rx = pad * .35 + (X(0) - pad * .35) * Math.min(1, p / .5) + Math.max(0, p - .5) * st; c.clearRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    c.strokeStyle = "#2b3d4e"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
    JOBS.forEach((j, i) => { const been = p > i + .62 || (end === i && p >= i + .5), r = Math.min(30, st * .27), lost = !on && end < i && p >= end + .5; c.fillStyle = !been ? "#101b26" : bad[i] ? "#3b1520" : "#0c2747"; c.strokeStyle = !been ? (lost ? "#22303d" : "#5b7389") : bad[i] ? "#ff7485" : tone.ink; c.lineWidth = 3; c.beginPath(); c.arc(X(i), y, r, 0, 7); c.fill(); c.stroke();
      if (been) { c.beginPath(); c.lineWidth = 4; if (bad[i]) { c.moveTo(X(i) - r * .35, y - r * .35); c.lineTo(X(i) + r * .35, y + r * .35); c.moveTo(X(i) + r * .35, y - r * .35); c.lineTo(X(i) - r * .35, y + r * .35); } else { c.moveTo(X(i) - r * .4, y); c.lineTo(X(i) - r * .08, y + r * .32); c.lineTo(X(i) + r * .45, y - r * .34); } c.stroke(); }
      c.font = `600 ${fs}px Archivo, sans-serif`; c.fillStyle = lost ? "#5b7389" : "#dcecfb"; c.fillText(j, X(i), y + r + fs * 1.5); if (lost) { c.font = `500 ${fs * .92}px Archivo, sans-serif`; c.fillText("never tried", X(i), y + r + fs * 2.9); } });
    c.fillStyle = "#fff"; c.beginPath(); c.roundRect(rx - 20, y - Math.min(30, st * .27) - 34, 40, 16, 7); c.fill(); c.fillStyle = tone.main; c.beginPath(); c.arc(rx + 13, y - Math.min(30, st * .27) - 26, 4, 0, 7); c.fill();
  };
  const tell = () => { const n = bad.filter((b, i) => !b && i < stopAt()).length, f = bad.filter(Boolean).length; say(!f ? "<b>All four.</b> That’s the run you practise. Break something." : on ? `<b>${n} out of 4.</b> ${f === 1 ? "One went" : "Some went"} wrong, and it shrugged and swam on.` : `<b>${n} out of 4.</b> The first thing to go wrong ended the day. ${3 - stopAt() > 0 ? `The other ${3 - stopAt() === 1 ? "one was" : `${["", "", "two", "three"][3 - stopAt()]} were`} never tried.` : ""}`); };
  const loop = (t: number) => { raf = 0; x += (last ? Math.min(.05, (t - last) / 1000) : .016) * 1.5; last = t; draw(); if (x < 5 && seen) raf = requestAnimationFrame(loop); };
  const again = () => { tell(); if (still) { x = 9; draw(); return; } x = 0; last = 0; if (!raf) raf = requestAnimationFrame(loop); };
  buttons(el, [{ label: "Stop if a job fails", pressed: true, on: () => { on = false; again(); } }, { label: "Carry on anyway", pressed: false, on: () => { on = true; again(); } }], "What to do about a failure");
  const row = buttons(el, JOBS.map((j, i) => ({ label: `Break: ${j.toLowerCase()}`, on: () => { bad[i] = !bad[i]; row[i].setAttribute("aria-pressed", String(bad[i])); again(); } })), "Which jobs go wrong") as HTMLButtonElement[]; row.forEach((b, i) => b.setAttribute("aria-pressed", String(bad[i])));
  tell(); draw(); cv.onResize(draw); new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && x < 5 && !raf && !still) { last = 0; raf = requestAnimationFrame(loop); } }, { threshold: .4 }).observe(cv.el);
}
