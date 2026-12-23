/** Three positions, two perfect and one yours to spoil. An average can pass a run that a single bad moment should fail. */
import { canvas, slider, readout, C } from "./ui";
export function mount(el: HTMLElement) {
  const cv = canvas(el, .34, "Error at three moments against the limit for the average and the limit for the worst"), say = readout(el); let e = 50;
  const draw = () => { const { ctx, w, h } = cv, rms = e / Math.sqrt(3), y = (v: number) => h - 26 - v / 72 * (h - 44); ctx.clearRect(0, 0, w, h); ctx.font = "500 13px Archivo, sans-serif";
    ([[30, "average may not pass 30 cm"], [40, "worst may not pass 40 cm"]] as [number, string][]).forEach(([v, t]) => { ctx.strokeStyle = "#ffffff38"; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(0, y(v)); ctx.lineTo(w, y(v)); ctx.stroke(); ctx.fillStyle = "#9fb0c4"; ctx.fillText(w < 480 ? t.replace(" may not pass", ":") : t, 4, v === 30 ? y(v) + 15 : y(v) - 6); }); ctx.setLineDash([]);
    [["first", 0], ["second", 0], ["third", e], ["average (RMS)", rms]].forEach(([n, v], i) => { const x = w * (.34 + i * .19), bw = Math.min(46, w * .09); ctx.fillStyle = i === 3 ? C.medium : "#e9eff7"; ctx.fillRect(x - bw / 2, y(+v), bw, Math.max(2, h - 26 - y(+v))); ctx.fillStyle = "#c3d0de"; ctx.textAlign = "center"; ctx.fillText(w < 480 ? String(n).replace(" (RMS)", "") : String(n), x, h - 8); }); ctx.textAlign = "left";
    const a = rms <= 30, b = e <= 40; say(`Average: <b>${rms.toFixed(1)} cm, ${a ? "pass" : "fail"}</b>. Worst: <b>${e} cm, ${b ? "pass" : "fail"}</b>. ${a && !b ? "A checker that only looks at the average would have shipped this." : a ? "Both agree it’s fine." : "Both agree it’s bad."}`); };
  slider(el, { label: "How far off the third one is", min: 0, max: 68, step: 1, value: e, unit: " cm", id: "li-e" }, (v) => { e = v; draw(); }); cv.onResize(draw); draw();
}
