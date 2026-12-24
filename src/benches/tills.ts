/**
 * A shop with four tills. A thousand times, exactly on the beat, the robot turns up with one thing. Everybody else turns up whenever they like, and some have a full trolley.
 * Nobody can be interrupted once they've started. It's a made-up shop with made-up trolleys, the same every time; it is not a measurement of a Raspberry Pi.
 */
import { buttons, canvas, readout, slider, tone } from "./ui";
const BEATS = 1000, JOB = .2;
export function shop(load: number, keep: boolean) {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, crowd: [number, number][] = []; // when, how long
  for (let t = 0, L = 0; t < BEATS;) { L = rnd() < .04 ? 8 + rnd() * 22 : .1 + rnd() * .9; crowd.push([t, L]); t += -Math.log(1 - rnd()) * (1.21 / (4 * load)); }
  const free = [0, 0, 0, 0], late: number[] = []; let worst = 0, wait = 0, i = 0;
  const serve = (t: number, L: number, from: number, to: number) => { let k = from; for (let j = from; j < to; j++) if (free[j] < free[k]) k = j; const s = Math.max(t, free[k]); free[k] = s + L; return s - t; };
  for (let b = 0; b < BEATS; b++) { while (i < crowd.length && crowd[i][0] <= b) { const d = serve(crowd[i][0], crowd[i][1], 0, keep ? 2 : 4); wait += d; i++; } const d = serve(b, JOB, keep ? 2 : 0, 4); late.push(d); worst = Math.max(worst, d); }
  return { late, worst, missed: late.filter((d) => d > 1 - JOB).length, others: wait / Math.max(1, i) };
}
export function mount(el: HTMLElement) {
  const tall = el.clientWidth < 560, cv = canvas(el, tall ? .62 : .3, "A thousand turns, left to right. A tall bar is a turn the robot was kept waiting"), c = cv.ctx, say = readout(el); let load = .45, keep = false;
  const draw = () => {
    const { w, h } = cv, s = shop(load, keep), pad = 14, top = 30, base = h - 26, W = w - pad * 2, big = Math.max(4, s.worst), fs = Math.max(12.5, Math.min(15, w / 50)); c.clearRect(0, 0, w, h);
    const Y = (d: number) => base - (base - top) * Math.min(1, d / big), lim = Y(1 - JOB); c.font = `500 ${fs}px Archivo, sans-serif`; c.textAlign = "left"; c.fillStyle = "#8ea3b6"; c.fillText("A thousand turns, left to right", pad, h - 7);
    s.late.forEach((d, i) => { const x = pad + W * i / BEATS, bad = d > 1 - JOB; c.fillStyle = bad ? "#ff7485" : tone.main; const y = Math.min(Y(d), base - 2); c.fillRect(x, y, Math.max(1.4, W / BEATS), base - y); });
    c.strokeStyle = "#c4dcf55c"; c.setLineDash([5, 6]); c.lineWidth = 1.5; c.beginPath(); c.moveTo(pad, lim); c.lineTo(w - pad, lim); c.stroke(); c.setLineDash([]); c.fillStyle = "#c4dcf5"; c.textAlign = "right"; c.fillText("too late", w - pad, lim - 7);
    say(s.missed ? `<b>Late ${s.missed} times in a thousand.</b> The longest wait was ${s.worst.toFixed(1)} turns. ${s.missed < 60 ? "For a web page that’s superb. For something balancing, one’s enough." : "It’s stuck behind a trolley."}` : `<b>On time, a thousand times out of a thousand.</b> ${keep ? `It isn’t any quicker. It’s never behind anybody. ${s.others < 1.5 ? "Hardly anyone else noticed." : `Everyone else now waits ${s.others.toFixed(0)} turns on average, for the two tills that are left.`}` : "Nobody’s in. Make it busier."}`);
  };
  buttons(el, [{ label: "Any till", pressed: true, on: () => { keep = false; draw(); } }, { label: "Keep two for the robot", pressed: false, on: () => { keep = true; draw(); } }], "Who may use which till");
  slider(el, { label: "How busy is the shop?", min: 5, max: 48, step: 1, value: 45, id: `tills-${Math.random().toString(36).slice(2, 7)}`, fmt: (v) => v < 15 ? "Quiet" : v < 30 ? "Steady" : v < 42 ? "Busy" : "Saturday" }, (v) => { load = v / 100; draw(); });
  draw(); cv.onResize(draw);
}
