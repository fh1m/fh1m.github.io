/** Find where the road is going. The point it runs to, and the lens, give the two angles the camera is mounted at. */
import { canvas, slider, readout, C, tone } from "./ui";
const W = 1164, H = 874, F = 910;
export function mount(el: HTMLElement) {
  const cv = canvas(el, H / W, "A dashcam picture with a marker for the point the road runs to"), say = readout(el), img = new Image(); let x = 640, y = 480;
  const deg = (v: number) => Math.atan(v / F) * 180 / Math.PI, inputs: HTMLInputElement[] = [];
  const draw = () => { const { ctx, w, h } = cv, k = w / W; ctx.clearRect(0, 0, w, h); if (img.complete) ctx.drawImage(img, 0, 0, w, h); ctx.lineWidth = 1.5; ctx.strokeStyle = "#ffffff90"; ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 2.5; ctx.strokeStyle = C.medium; for (const f of [-.28, 1.28]) { ctx.beginPath(); ctx.moveTo(x * k, y * k); ctx.lineTo(f * w, h); ctx.stroke(); } ctx.fillStyle = tone.main; ctx.beginPath(); ctx.arc(x * k, y * k, 11, 0, 7); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.stroke();
    say(`The car is heading <b>${Math.abs(deg(x - W / 2)).toFixed(2)}° ${x < W / 2 ? "left" : "right"}</b> and <b>${Math.abs(deg(y - H / 2)).toFixed(2)}° ${y < H / 2 ? "above" : "below"}</b> where the camera points. That’s your answer. Mine never got a score I can stand behind.`); };
  const drag = (e: PointerEvent) => { if (e.type === "pointermove" && !e.buttons) return; const r = cv.el.getBoundingClientRect(); x = Math.round(Math.max(200, Math.min(W - 200, (e.clientX - r.left) / r.width * W))); y = Math.round(Math.max(250, Math.min(H - 200, (e.clientY - r.top) / r.height * H))); inputs[0].value = String(x); inputs[1].value = String(y); inputs.forEach((i) => i.previousElementSibling!.textContent = i === inputs[0] ? `${x} px` : `${y} px`); draw(); };
  cv.el.addEventListener("pointerdown", drag); cv.el.addEventListener("pointermove", drag); cv.el.style.cursor = "crosshair";
  inputs.push(slider(el, { label: "Across", min: 200, max: W - 200, step: 1, value: x, unit: " px", id: "hz-x" }, (v) => { x = v; draw(); }), slider(el, { label: "Down", min: 250, max: H - 200, step: 1, value: y, unit: " px", id: "hz-y" }, (v) => { y = v; draw(); }));
  img.onload = draw; img.src = "/media/calib/challenge.webp"; cv.onResize(draw); draw();
}
