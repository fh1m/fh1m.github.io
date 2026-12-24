/**
 * What did a 2024 detector learn from two arrows? The frame is from the team's pool film of 11 July 2024. The names and the numbers
 * are what the July 2024 model said about each version of this same frame when it was run again on 24 December 2026.
 */
import { canvas, readout, buttons, tone } from "./ui";
type Box = [number, number, number, number]; type Say = [string, number, boolean];
const BLUE: Box = [59, 106, 123, 167], RED: Box = [318, 102, 382, 161], W = 640, H = 480;
const ASK: { label: string; blue: Say; red: Say; says: string }[] = [
  { label: "As it was filmed", blue: ["anticlockwise", 74, true], red: ["clockwise", 71, true], says: "The red one’s clockwise and the blue one’s anticlockwise. <b>It got both.</b> I’d have told you it could read arrows." },
  { label: "Mirror the pool", blue: ["anticlockwise", 75, false], red: ["clockwise", 76, false], says: "Now it’s all back to front, so both arrows turn the other way. It says what it said before, and it’s no less sure. <b>Both wrong.</b>" },
  { label: "Turn only the arrows", blue: ["anticlockwise", 71, false], red: ["clockwise", 74, false], says: "The pool’s the right way round again and I’ve flipped just the two signs. Same answers. <b>Both wrong.</b> It isn’t looking at which way they turn." },
  { label: "Swap the paint", blue: ["clockwise", 71, false], red: ["anticlockwise", 58, false], says: "The arrows are back as they were. All I’ve done is trade red for blue inside the two boxes, water and all. <b>And now it changes its mind, about both.</b>" },
];
export function mount(el: HTMLElement) {
  const cv = canvas(el, H / W, "An underwater gate with a blue arrow and a red arrow hanging from it, and what the detector called each one"), c = cv.ctx, say = readout(el), img = new Image(); let at = 0, ready = false;
  const swapped = () => { const s = document.createElement("canvas"); s.width = W; s.height = H; const x = s.getContext("2d", { willReadFrequently: true })!; x.drawImage(img, 0, 0, W, H); for (const [a, b, r, d] of [BLUE, RED]) { const p = x.getImageData(a, b, r - a, d - b); for (let i = 0; i < p.data.length; i += 4) { const t = p.data[i]; p.data[i] = p.data[i + 2]; p.data[i + 2] = t; } x.putImageData(p, a, b); } return s; };
  let paint: HTMLCanvasElement | null = null;
  const draw = () => {
    const k = cv.w / W; c.clearRect(0, 0, cv.w, cv.h); if (!ready) return; c.save(); c.scale(k, k);
    if (at === 1) { c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(img, 0, 0, W, H); c.restore(); } else c.drawImage(at === 3 ? (paint ??= swapped()) : img, 0, 0, W, H);
    if (at === 2) for (const [a, b, r, d] of [BLUE, RED]) { c.save(); c.translate(a + r, 0); c.scale(-1, 1); c.drawImage(img, a, b, r - a, d - b, a, b, r - a, d - b); c.restore(); }
    c.restore(); const q = ASK[at], px = Math.max(13, Math.min(17, cv.w / 38)); c.font = `640 ${px}px Archivo, sans-serif`; c.textBaseline = "middle"; c.textAlign = "left";
    for (const [box, [name, sure, right]] of [[BLUE, q.blue], [RED, q.red]] as [Box, Say][]) {
      let [a, b, r, d] = box; if (at === 1) [a, r] = [W - r, W - a]; a *= k; b *= k; r *= k; d *= k;
      c.strokeStyle = "#fff"; c.lineWidth = 3; c.setLineDash(right ? [] : [8, 6]); c.strokeRect(a - 3, b - 3, r - a + 6, d - b + 6); c.setLineDash([]);
      const t = [name, `${sure} % sure, ${right ? "right" : "wrong"}`], w = Math.max(...t.map((s) => c.measureText(s).width)) + 18, x = Math.max(4, Math.min(cv.w - w - 4, a - 3)), y = d + 10, h = px * 2.75;
      c.fillStyle = right ? tone.main : "#fff"; c.beginPath(); c.roundRect(x, y, w, h, 7); c.fill(); c.fillStyle = right ? "#fff" : "#07131f"; t.forEach((s, i) => c.fillText(s, x + 9, y + px * (.85 + i * 1.15)));
    }
  };
  const row = buttons(el, ASK.map((q, i) => ({ label: q.label, pressed: i === 0, on: () => { at = i; draw(); say(q.says); } })), "What to do to the picture"); void row;
  img.onload = () => { ready = true; draw(); }; img.src = "/media/y2024/arrows.webp"; cv.onResize(draw); say(ASK[0].says);
}
