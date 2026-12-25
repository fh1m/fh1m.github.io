/**
 * Every measurement describes a moment that has already gone.
 * A position fix stamped at t−τ, applied as if it were now, pulls the estimate back along the
 * path by the chord 2(v/ω)·sin(ωτ/2): straight back when going straight, back AND sideways in a turn.
 * Replaying it at its own timestamp lands it on the state it was about.
 */
import { C, s, svg, room, set, h, scrub, sentence, readout, poke } from "./kit";

export function mount(root: HTMLElement) {
  let tau = 180, v = 0.6, w = 18;
  const { slots } = sentence(root, `An answer turns up {tau} late. The robot’s doing {v} and turning at {w}. Believe it straight away and you’re dragged <b class="k-failure">{err}</b> into the past. Go back and use it properly: <b class="k-measured">0 cm</b>.`);
  const W = room(root, 860), small = W < 560, H = small ? 260 : 320, MAX = small ? 420 : 620; // px per metre, less when the error is a big one
  const el = svg(root, W, H, "Top view of a turning vehicle: where it is, where the late fix says it is, and where replay puts it");
  const path = s("path", { fill: "none", stroke: C.dim, "stroke-width": 2 }, el);
  const back = s("path", { fill: "none", stroke: C.failure, "stroke-width": 3, "stroke-dasharray": "6 5" }, el);
  const tri = (fill: string) => { const g = s("g", {}, el); s("path", { d: "M14 0 L-9 -8 L-9 8 Z", fill }, g); return g; };
  const now = tri(C.measured), naive = tri(C.failure);
  const lbl = (c: string) => s("text", { class: "x-lbl", fill: c }, el);
  const lNow = lbl(C.measured), lNaive = lbl(C.failure);
  const say = readout(root);

  const draw = () => {
    const om = (w * Math.PI) / 180, t = tau / 1000;
    const pose = (tt: number): [number, number, number] => {
      if (Math.abs(om) < 1e-6) return [v * tt, 0, 0];
      const R = v / om; return [R * Math.sin(om * tt), R * (1 - Math.cos(om * tt)), om * tt];
    };
    // The view travels with the robot and keeps its nose to the right, so no speed or turn can drive it out of the picture.
    const T = 1.6, qNow = pose(T), co = Math.cos(qNow[2]), si = Math.sin(qNow[2]);
    const qShut = pose(T - t), chord = Math.hypot(qNow[0] - qShut[0], qNow[1] - qShut[1]), SC = Math.min(MAX, (W * (small ? 0.5 : 0.45)) / Math.max(chord, 0.01));
    const P = (q: [number, number, number]) => { const a = q[0] - qNow[0], b = q[1] - qNow[1]; return [W * (small ? 0.66 : 0.7) + (a * co + b * si) * SC, H / 2 + (a * si - b * co) * SC] as const; };
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) { const [a, b] = P(pose((T * i) / 80)); pts.push(`${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`); }
    set(path, { d: pts.join("") });
    const [nx, ny] = P(qNow), [sx, sy] = P(qShut);
    set(now, { transform: `translate(${nx} ${ny}) ` });
    // naive: the fix's position, believed to be "now", heading still taken from the gyro (current)
    set(naive, { transform: `translate(${sx} ${sy})`, opacity: 0.85 });
    set(back, { d: `M${nx} ${ny} L${sx} ${sy}` });
    // sideways part of the error, in the vehicle frame
    const dx = qShut[0] - qNow[0], dy = qShut[1] - qNow[1], hd = qNow[2];
    const side = Math.abs(-Math.sin(hd) * dx + Math.cos(hd) * dy);
    set(lNow, { x: nx, y: ny - 24, "text-anchor": "middle" }); lNow.textContent = "where it is";
    const low = sy > H * 0.72; set(lNaive, { x: low ? sx + 22 : Math.max(sx, 96), y: low ? Math.min(sy + 6, H - 6) : sy + 34, "text-anchor": low ? "start" : "middle" }); lNaive.textContent = "where the late answer puts it";
    slots.err.textContent = `${(chord * 100).toFixed(1)} cm`;
    say(`You’re <b>${(chord * 100).toFixed(1)} cm</b> out, <b>${(side * 100).toFixed(1)} cm</b> of it sideways. Now set the speed to zero. It’s gone. That’s why nobody finds this at a desk.`);
  };
  scrub(slots.tau, { value: tau, min: 0, max: 600, step: 5, fmt: (x) => `${x.toFixed(0)} ms`, label: "Fix latency", tone: "estimate" }, (x) => { tau = x; draw(); poke(); });
  scrub(slots.v, { value: v, min: 0, max: 1.5, step: 0.05, fmt: (x) => `${x.toFixed(2)} m/s`, label: "Speed", tone: "measured" }, (x) => { v = x; draw(); poke(); });
  scrub(slots.w, { value: w, min: -60, max: 60, step: 1, fmt: (x) => `${x.toFixed(0)}°/s`, label: "Yaw rate", tone: "me" }, (x) => { w = x; draw(); poke(); });
  h("p", { class: "bench-note" }, root, "The robot keeps a short diary. A late answer goes on the page it belongs to, and everything since gets done again.");
  draw();
}
