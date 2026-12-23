/** Two people, one perfect tracker, two ways of counting. The people are made up; the two counting rules are the ones in the note: whoever is biggest, and the one it picked. */
import { canvas, readout, buttons } from "./ui";
const INK = "#edf3f8", BLUE = "#2f80ff", DIM = "#8fa3b5", RED = "#ff5747";
export function mount(el: HTMLElement) {
  const tall = el.clientWidth < 560, still = matchMedia("(prefers-reduced-motion: reduce)").matches, cv = canvas(el, tall ? .95 : .48, "Two people walking towards a camera and back, each with a numbered box"), c = cv.ctx, tell = readout(el); tell("");
  const P = [{ id: 7, z: .72, to: .72, x: .3, ph: 0 }, { id: 12, z: .4, to: .4, x: .7, ph: 1.9 }]; let big = 0, count = 0, flash = 0, raf = 0, last = 0, t = 0, seen = false, next = 1.6, who = 1, free = true;
  const person = (p: (typeof P)[number], i: number) => {
    const w = cv.w, h = cv.h, S = h * (tall ? .2 + p.z * .32 : .3 + p.z * .46), X = w * (tall ? .5 + (p.x - .5) * .95 : .36 + (p.x - .5) * .62), foot = h * (tall ? .5 : .62) + p.z * h * (tall ? .12 : .28), k = i === big, sw = Math.sin(t * 5 + p.ph) * Math.min(1, Math.abs(p.to - p.z) * 14);
    c.fillStyle = i ? "#b9c7d4" : INK; c.beginPath(); c.arc(X, foot - S * .86, S * .1, 0, 7); c.fill(); c.beginPath(); c.roundRect(X - S * .13, foot - S * .73, S * .26, S * .38, S * .08); c.fill(); c.strokeStyle = c.fillStyle; c.lineCap = "round"; c.lineWidth = S * .085; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(X + d * S * .06, foot - S * .38); c.lineTo(X + d * S * .06 + d * sw * S * .06, foot - S * .03 - Math.max(0, d * sw) * S * .05); c.stroke(); c.beginPath(); c.moveTo(X + d * S * .14, foot - S * .66); c.lineTo(X + d * S * .2, foot - S * .42 + d * sw * S * .03); c.lineWidth = S * .06; c.stroke(); c.lineWidth = S * .085; }
    c.strokeStyle = k ? RED : DIM; c.lineWidth = k ? 3 : 1.5; c.strokeRect(X - S * .28, foot - S, S * .56, S * 1.02); c.fillStyle = k ? RED : DIM; c.fillRect(X - S * .28 - (k ? 1.5 : .75), foot - S - 21, 32, 21); c.fillStyle = "#000"; c.font = "700 14px Archivo, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(p.id), X - S * .28 + 15, foot - S - 10);
  };
  const draw = () => {
    const w = cv.w, h = cv.h; c.clearRect(0, 0, w, h); [...P.keys()].sort((a, b) => P[a].z - P[b].z).forEach((i) => person(P[i], i));
    const X = tall ? 14 : w * .7, Y = tall ? h * .76 : h * .2, two = (x: number, y: number, name: string, n: number, col: string) => { c.textAlign = "left"; c.textBaseline = "alphabetic"; c.fillStyle = DIM; c.font = "600 13px Archivo, sans-serif"; c.fillText(name, x, y); c.fillStyle = col; c.font = `700 ${tall ? 40 : 54}px Archivo, sans-serif`; c.fillText(String(n), x, y + (tall ? 42 : 56)); };
    two(X, Y, "My counter: who’s biggest?", count, flash > 0 ? RED : INK); two(tall ? w * .62 : X, tall ? Y : Y + h * .4, tall ? "Really changed" : "Numbers that really changed", 0, BLUE);
  };
  const judge = () => { const b = P[0].z >= P[1].z ? 0 : 1; if (b !== big) { big = b; count++; flash = .5; words(); } };
  const words = () => tell(count === 0 ? "She’s 7. He’s 12. The tracker never gets them mixed up. Make one of them walk forward." : count < 3 ? `<b>${count === 1 ? "A switch!" : "Another one!"}</b> Except she’s still 7, and he’s still 12.` : count < 8 ? `${count} switches. Nobody’s changed. They’re just walking about.` : `<b>${count}</b>. This is about where I started reading about bigger trackers.`);
  const step = (i: number) => { const o = P[1 - i]; P[i].to = .92; o.to = Math.min(o.to, .5 + (i ? 0 : -.08)); if (still) { P.forEach((p) => (p.z = p.to)); judge(); draw(); } };
  const loop = (n: number) => { raf = 0; const dt = last ? Math.min(.05, (n - last) / 1000) : .016; last = n; t += dt; flash -= dt; next -= dt; if (free && next < 0) { next = 2.6; step(who); who = 1 - who; } P.forEach((p) => { const d = p.to - p.z; p.z += Math.sign(d) * Math.min(Math.abs(d), dt * .42); }); judge(); draw(); if (seen) raf = requestAnimationFrame(loop); };
  buttons(el, [{ label: "She walks forward", on: () => { free = false; step(0); } }, { label: "He walks forward", on: () => { free = false; step(1); } }], "Who walks forward?"); el.querySelector(".readout")!.setAttribute("aria-live", "off"); words(); draw(); cv.onResize(draw);
  if (!still) new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; if (seen && !raf) raf = requestAnimationFrame(loop); }, { threshold: .3 }).observe(cv.el);
}
