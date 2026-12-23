/** Dhrubotara: slide the picture sideways and ask two methods whether it got closer. The four stops are the replay's own numbers. */
import { canvas, slider, readout, C } from "./ui";
const PX = [0, 5, 10, 20], FLOW = [1, 1.06, 1.16, 1.36];
export function mount(el: HTMLElement) {
  const cv = canvas(el, .4, "The same patch slid sideways, with the size each method believes it has"), say = readout(el); let i = 2;
  const draw = () => { const { ctx, w, h } = cv, a = h * .5, y = h * .24, x = w * .1, dx = PX[i] * w / 260; ctx.clearRect(0, 0, w, h); ctx.lineWidth = 2;
    const patch = (ox: number, k: number) => { ctx.fillStyle = `rgba(233,239,247,${k})`; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) if ((r * 7 + c * 3 + r * c) % 5 < 2) ctx.fillRect(ox + c * a / 5, y + r * a / 5, a / 5 - 2, a / 5 - 2); }; patch(x, .18); patch(x + dx, .95); ctx.strokeStyle = "#e9eff755"; ctx.strokeRect(x, y, a, a); ctx.strokeStyle = "#e9eff7"; ctx.strokeRect(x + dx, y, a, a);
    ctx.font = `500 ${w < 480 ? 11 : 13}px Archivo, sans-serif`; ([["Optical flow", FLOW[i], C.medium], ["Homography", 1, "#e9eff7"]] as [string, number, string][]).forEach(([n, v, c], k) => { const cx = w * (.62 + k * .24), s = a * .62; ctx.strokeStyle = "#ffffff30"; ctx.strokeRect(cx - s / 2, h / 2 - s / 2, s, s); ctx.strokeStyle = c; ctx.strokeRect(cx - s * v / 2, h / 2 - s * v / 2, s * v, s * v); ctx.fillStyle = c; ctx.textAlign = "center"; ctx.fillText(n, cx, h - 12); }); ctx.textAlign = "left";
    say(`It moved <b>${PX[i]} px sideways</b> and no closer. Optical flow says it’s <b>${FLOW[i].toFixed(3)}×</b> the size. The homography says <b>1.000×</b>, which is right.`); };
  slider(el, { label: "Slide it sideways", min: 0, max: 3, step: 1, value: i, fmt: (v) => `${PX[v]} px`, id: "sh-x" }, (v) => { i = v; draw(); }); cv.onResize(draw); draw();
}
