/**
 * The whole evening of 15 December 2026, from the vehicle's own record: 19:54 to 21:39, one reading a second, kept here every two.
 * evening.json is depth (cm), roll, pitch, heading (degrees) and battery (tenths of a volt), and the stretches when it was armed.
 * Nothing's smoothed. Until 19:58:51 its idea of zero was about 20 cm out, which is part of the story, so it's left in.
 */
import data from "./evening.json";
import { canvas, slider, buttons, readout, tone } from "./ui";
const D = data as { start: number; step: number; depth: (number | null)[]; roll: number[]; pitch: number[]; yaw: number[]; pack: number[]; arm: [number, number][] };
const at = (h: number, m: number, s: number) => h * 3600 + m * 60 + s - D.start, END = (D.depth.length - 1) * D.step;
const clock = (t: number) => { const n = Math.round(t + D.start); return `${Math.floor(n / 3600)}:${String(Math.floor(n / 60) % 60).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`; };
const M: [number, string, string][] = [
  [0, "In the water, switched off", "The rope’s slack. It’s still allowed to change its mind."],
  [at(19, 55, 11), "Stay there", "First go at holding still. We ask for 20 cm, it says 20 cm, and it stays for two and a half minutes. It’s rocking like a boat."],
  [at(19, 57, 48), "Panic", "We send it one small nudge from a new program, which forgets to keep saying “I’m still here”. The board hears one order and then nothing. It decides its computer’s dead, and goes for the surface with everything it’s got. The battery drops two volts in two seconds. Power off."],
  [at(19, 58, 10), "Hang on", "Motors off. It’s just floating. And it <i>still</i> says about 20 cm. So that first lovely hold, the one at 20 cm, was the surface."],
  [at(20, 1, 18), "Twenty minutes of one number at a time", "Now zero means the waterline. Change a number, watch it for a minute, keep it or put it back. Fourteen tries. Eight stay and six go back."],
  [at(20, 33, 40), "It forgets", "A string of moves. Before each one it forgets how deep it’s meant to be, and starts from wherever it is. 27, 30, 35, 39. At 40 a guard we’d set pulls it up."],
  [at(20, 35, 25), "Nagging", "The same again, but we tell it the depth after every single move. 19 steps out of 19. That isn’t a fix. That’s nagging."],
  [at(20, 47, 30), "Brain surgery", "Two minutes missing. We’re putting new firmware on it at the side of the pool, with the real fix in."],
  [at(20, 55, 36), "Rehearsal", "The whole routine, still on its cable. Down, along, round, back. It keeps its depth to about a centimetre."],
  [at(21, 2, 29), "The cable comes off", "Nobody’s holding anything. It does it again."],
  [at(21, 11, 10), "A better idea", "Back on the cable, to try turning more gently. It goes nine degrees too far and has a little rest in the middle. Worse. Put it back."],
  [at(21, 16, 41), "Once more, for the camera", "Then again at 21:22, and again at 21:29. Every one gets to the last hold, where a diver pulls the switch."],
  [at(21, 31, 0), "Pack up", "It was armed for 29 minutes, out of an hour and three quarters. The rest was talking."],
];
export function mount(el: HTMLElement) {
  const tall = el.clientWidth < 560, still = matchMedia("(prefers-reduced-motion: reduce)").matches, cv = canvas(el, tall ? 1.12 : .58, "A robot in a pool, drawn at the depth and tilt it recorded, above a graph of its depth for the whole evening"), c = cv.ctx, say = readout(el), words = el.querySelector(".readout")!;
  if (!tall) (words as HTMLElement).style.minHeight = "9.6em";
  let t = 0, now = -1, playing = false, raf = 0, last = 0, seen = false;
  const get = (a: (number | null)[]) => { const x = Math.min(END, t) / D.step, i = Math.floor(x), p = a[i], q = a[Math.min(a.length - 1, i + 1)]; return p === null || q === null ? p ?? q : p + (q - p) * (x - i); };
  const armed = () => D.arm.some(([a, b]) => t >= a && t < b), which = () => { let k = 0; while (k < M.length - 1 && M[k + 1][0] <= t + .5) k++; return k; };
  const cabled = () => t < at(21, 2, 13) || (t > at(21, 9, 0) && t < at(21, 12, 30));
  const draw = () => {
    const { w, h } = cv, sh = h * (tall ? .6 : .66), top = sh * .2, cm = (sh - top) / 74, depth = get(D.depth), on = armed(), fs = Math.max(12.5, Math.min(15, w / 50)); c.clearRect(0, 0, w, h);
    const g = c.createLinearGradient(0, top, 0, sh); g.addColorStop(0, "#0c3350"); g.addColorStop(1, "#04121f"); c.fillStyle = g; c.fillRect(0, top, w, sh - top);
    c.font = `500 ${fs}px Archivo, sans-serif`; c.textBaseline = "middle"; c.textAlign = "left";
    for (const d of [20, 40, 60]) { c.strokeStyle = "rgba(200,225,250,.16)"; c.lineWidth = 1; c.setLineDash([3, 8]); c.beginPath(); c.moveTo(0, top + d * cm); c.lineTo(w, top + d * cm); c.stroke(); c.setLineDash([]); c.fillStyle = "#9db4c9"; c.fillText(`${d} cm`, 10, top + d * cm - fs * .8); }
    c.strokeStyle = "#cfe6fa"; c.lineWidth = 2; c.beginPath(); for (let x = 0; x <= w; x += 6) c.lineTo(x, top + Math.sin(x / 38 + t / 3) * 1.6); c.stroke();
    const L = Math.min(w * .3, 170), H = L * .3, x0 = w * .5;
    if (depth === null) { c.fillStyle = "#fff"; c.textAlign = "center"; c.font = `640 ${fs * 1.35}px Archivo, sans-serif`; c.fillText("no record: it’s having its firmware changed", w / 2, top + (sh - top) * .45, w - 30); }
    else {
      const y = top + depth * cm; if (cabled()) { c.strokeStyle = "#ffd166"; c.lineWidth = 2; c.beginPath(); c.moveTo(x0 - L * .2, y - H * .4); c.bezierCurveTo(x0 - L * .5, top - 30, w * .12, top + 10, 0, top * .35); c.stroke(); }
      c.save(); c.translate(x0, y); c.rotate((-(get(D.pitch) ?? 0) * Math.PI) / 180);
      if (on) { c.fillStyle = tone.main; for (let i = 0; i < 9; i++) { const k = (t * 1.7 + i / 9) % 1; c.globalAlpha = .55 * (1 - k); c.beginPath(); c.arc((i % 2 ? 1 : -1) * L * .34 + Math.sin(i * 9 + t * 3) * 5, H * (.5 + k * 1.3), 2 + k * 3, 0, 7); c.fill(); } c.globalAlpha = 1; }
      c.fillStyle = "#1b2a38"; c.strokeStyle = on ? tone.main : "#7f94a8"; c.lineWidth = 2.5; c.beginPath(); c.roundRect(-L / 2, -H / 2, L, H, H * .3); c.fill(); c.stroke();
      c.fillStyle = "#0a1119"; for (const p of [-.34, .34]) { c.beginPath(); c.roundRect(L * p - H * .24, -H * .66, H * .48, H * 1.32, 4); c.fill(); c.stroke(); }
      c.fillStyle = "#dcecfb"; c.beginPath(); c.arc(L * .5 - H * .28, 0, H * .17, 0, 7); c.fill(); c.restore();
      c.fillStyle = "#fff"; c.textAlign = "left"; c.font = `640 ${fs * 1.25}px Archivo, sans-serif`; c.fillText(`${Math.round(depth)} cm`, x0 + L * .62, y);
    }
    const r = Math.min(28, w * .052), qx = w - r - 14, qy = Math.max(r + 8, top * .52), a = ((get(D.yaw) ?? 0) * Math.PI) / 180; c.strokeStyle = "#6f879d"; c.lineWidth = 2; c.beginPath(); c.arc(qx, qy, r, 0, 7); c.stroke(); c.strokeStyle = "#fff"; c.lineWidth = 3; c.beginPath(); c.moveTo(qx, qy); c.lineTo(qx + Math.sin(a) * r * .8, qy - Math.cos(a) * r * .8); c.stroke();
    const v = (get(D.pack) ?? 0) / 10; c.textAlign = "right"; c.font = `500 ${fs}px Archivo, sans-serif`; c.fillStyle = v < 13.5 ? "#ff8b98" : "#b9ccdd"; c.fillText(`${v.toFixed(1)} V`, qx - r - 12, qy); c.fillStyle = on ? tone.ink : "#8fa5b9"; c.textAlign = "left"; c.font = `640 ${fs}px Archivo, sans-serif`; c.fillText(on ? (cabled() ? "motors on" : "motors on, no cable") : "motors off", 12, sh - fs * 1.1);
    const gy = sh + 16, gh = h - gy - 24, X = (s: number) => 8 + (s / END) * (w - 16), Y = (d: number) => gy + ((d + 19) / 84) * gh;
    c.fillStyle = tone.main; c.globalAlpha = .2; for (const [p, q] of D.arm) c.fillRect(X(p), gy, Math.max(2.5, X(q) - X(p)), gh); c.globalAlpha = 1;
    c.strokeStyle = "#a9c4dd"; c.lineWidth = 1.4; c.beginPath(); let up = true; D.depth.forEach((d, i) => { if (d === null) { up = true; return; } if (up) c.moveTo(X(i * D.step), Y(d)); else c.lineTo(X(i * D.step), Y(d)); up = false; }); c.stroke();
    M.forEach(([s], i) => { c.fillStyle = i === now ? "#fff" : "#7690a8"; c.beginPath(); c.arc(X(s), gy + gh + 1, i === now ? 5.5 : 3.5, 0, 7); c.fill(); });
    c.strokeStyle = "#fff"; c.lineWidth = 2; c.beginPath(); c.moveTo(X(t), gy - 4); c.lineTo(X(t), gy + gh); c.stroke(); c.font = `500 ${fs * .92}px Archivo, sans-serif`; c.fillStyle = "#8fa5b9"; c.textAlign = "left"; c.fillText("7:54 pm", 8, h - 8); c.textAlign = "right"; c.fillText("9:39 pm", w - 8, h - 8); if (!tall) { c.textAlign = "center"; c.fillText("how deep, all evening", w / 2, h - 8); }
  };
  const tell = () => { const k = which(); if (k !== now) { now = k; const [, a, b] = M[k]; say(`<b>${a}.</b> ${b}`); } };
  const show = () => { s.value = String(Math.round(t)); el.querySelector<HTMLOutputElement>(`output[for="${s.id}"]`)!.textContent = clock(t); tell(); draw(); };
  const loop = (ts: number) => { raf = 0; const dt = last ? Math.min(.05, (ts - last) / 1000) : .016; last = ts; const busy = t > at(20, 1, 18) && t < at(20, 21, 5); t += dt * (armed() ? (busy ? 60 : 5) : 45); if (t >= END) { t = END; stop(); } show(); if (playing && seen) raf = requestAnimationFrame(loop); };
  const go = () => { playing = true; last = 0; words.setAttribute("aria-live", "off"); play.textContent = "Pause"; play.setAttribute("aria-pressed", "true"); if (t >= END) t = 0; if (!raf) raf = requestAnimationFrame(loop); };
  const stop = () => { playing = false; words.setAttribute("aria-live", "polite"); play.textContent = "Play"; play.setAttribute("aria-pressed", "false"); };
  const s = slider(el, { label: "Time", min: 0, max: END, step: 1, value: 0, id: `eve-${Math.random().toString(36).slice(2, 7)}`, fmt: clock }, (v) => { stop(); t = v; tell(); draw(); });
  buttons(el, [{ label: "Play", on: () => (playing ? stop() : go()) }, { label: "Next moment", on: () => { stop(); const k = which(); t = M[(k + 1) % M.length][0]; if (k + 1 >= M.length) t = 0; show(); if (!still && armed()) go(); } }], "The evening");
  const play = [...el.querySelectorAll("button")].find((b) => b.textContent === "Play") as HTMLButtonElement;
  cv.onResize(draw); show(); stop();
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && playing && !raf) { last = 0; raf = requestAnimationFrame(loop); } }, { threshold: .25 }).observe(cv.el);
}
