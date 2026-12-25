/**
 * Rupsha drives up to a marker on a post. Everything's to scale from its simulator: a 640 by 480 camera with a 70 degree lens, 0.44 m off the ground;
 * a 20 cm tag whose middle is 0.88 m up; the camera pitched 8 degrees down, as it was, or 17 up, as it is. What it could see was measured at 3, 4.5, 6
 * and 8 metres. In between is filled in, and the caption says so.
 */
import { readout, slider } from "./ui";
import { BLUE, INK, DIM, EDGE, board, say, box, still, ease, pick, id } from "./wrong";
const CAM = .44, LOW = .78, TOP = .98, F = 320 / Math.tan(35 * Math.PI / 180), HALF = Math.atan(240 / F), RAD = Math.PI / 180, RED = "#ff5747";

export function mount(el: HTMLElement) {
  let d = 5.4, up = false, tilt = -8, near = 5.4;
  const inside = () => { const t = (up ? 17 : -8) * RAD; return Math.atan2(TOP - CAM, d) - t < HALF && Math.atan2(LOW - CAM, d) - t > -HALF; };
  const again = board(el, "On one side a small rover and a post with a marker on it, drawn to scale. On the other, the picture its camera takes", ({ c, w, h, tall, dt }) => {
    tilt = still() ? (up ? 17 : -8) : ease(tilt, up ? 17 : -8, dt, 6); near = still() ? d : ease(near, d, dt, 14); const a = tilt * RAD, ok = inside();
    // from the side
    const A = tall ? { x: 0, y: 0, w, h: h * .4 } : { x: 0, y: 0, w: w * .57, h }, s = Math.min((A.w - 40) / 8.7, A.h / 2.6), gx = A.x + A.w - 26, gy = A.y + A.h * (tall ? .84 : .76), X = (m: number) => gx - m * s, Y = (m: number) => gy - m * s, cx = X(near), cy = Y(CAM);
    c.save(); c.beginPath(); c.rect(A.x, A.y, A.w, gy - A.y); c.clip(); c.globalAlpha = .2; c.fillStyle = ok ? BLUE : RED; c.beginPath(); c.moveTo(cx, cy); const far = near * s + 60; c.lineTo(cx + far, cy - Math.tan(a + HALF) * far); c.lineTo(cx + far, cy - Math.tan(a - HALF) * far); c.fill(); c.globalAlpha = 1; c.restore();
    c.strokeStyle = EDGE; c.lineWidth = 2; c.beginPath(); c.moveTo(A.x + 8, gy); c.lineTo(A.x + A.w - 8, gy); c.stroke();
    for (const m of [1.5, 3, 4.5, 6, 8]) { c.fillStyle = "#3d566b"; c.fillRect(X(m) - 1, gy, 2, 7); say(c, `${m} m`, X(m), gy + 20, { at: "center", size: 12, fill: DIM }); }
    c.fillStyle = "#c8d3dc"; c.fillRect(gx - 1.5, Y(LOW), 3, LOW * s); box(c, gx - 3, Y(TOP), 6, .2 * s, 1, INK);
    const L = .52 * s, r = .085 * s; box(c, cx - L, Y(.3), L * .94, .17 * s, 3, "#a9bf3c"); c.fillStyle = "#11181e"; for (const k of [.86, .2]) { c.beginPath(); c.arc(cx - L * k, gy - r, r, 0, 7); c.fill(); c.strokeStyle = "#6d7f8d"; c.lineWidth = 1.5; c.stroke(); } c.strokeStyle = "#c8d3dc"; c.lineWidth = 2; c.beginPath(); c.moveTo(cx - 5, Y(.3)); c.lineTo(cx - 3, cy); c.stroke(); c.save(); c.translate(cx, cy); c.rotate(-a); box(c, -8, -4, 10, 8, 2, INK); c.restore();
    // what it sees
    const B = tall ? { x: 8, y: h * .44, w: w - 16 } : { x: w * .6, y: 0, w: w * .4 - 10 }, bw = Math.min(B.w, (tall ? h * .54 : h - 44) * 4 / 3), bh = bw * .75, bx = B.x + (B.w - bw) / 2, by = tall ? B.y : (h - bh) / 2 + 8, k = bw / 640, V = (m: number) => by + bh / 2 - Math.tan(Math.atan2(m - CAM, near) - a) * F * k, mid = bx + bw / 2;
    c.save(); c.beginPath(); c.roundRect(bx, by, bw, bh, 6); c.clip(); c.fillStyle = "#33485a"; c.fillRect(bx, by, bw, bh); const hz = by + bh / 2 + Math.tan(a) * F * k; c.fillStyle = "#3b3a2c"; c.fillRect(bx, hz, bw, bh * 3);
    const pw = Math.max(1.5, .05 / near * F * k); c.fillStyle = "#d5dde3"; c.fillRect(mid - pw / 2, V(LOW), pw, V(0) - V(LOW)); const t0 = V(TOP), t1 = V(LOW), q = t1 - t0; c.fillStyle = "#fff"; c.fillRect(mid - q / 2, t0, q, q); const g = q / 7; c.fillStyle = "#0a0d10"; c.fillRect(mid - q / 2 + g * .6, t0 + g * .6, g * 5.8, g * 5.8); c.fillStyle = "#fff"; for (const [i, j] of [[2, 2], [4, 2], [3, 3], [2, 4], [4, 4], [3, 4]]) c.fillRect(mid - q / 2 + g * i, t0 + g * j, g, g);
    c.restore(); c.strokeStyle = ok ? BLUE : RED; c.lineWidth = 2.5; c.beginPath(); c.roundRect(bx, by, bw, bh, 6); c.stroke(); if (!tall) say(c, "What it sees", bx, by - 13, { size: 13, fill: DIM });
  }, .33, 1.16);
  const tell = readout(el), words = () => {
    const px = Math.round(.2 / d * F), it = `The marker’s ${px} pixels wide`;
    tell(!inside() ? `<b>It’s lost it.</b> ${d.toFixed(1)} metres away, and the ${d > 1.4 ? "top of the marker’s gone. It needs the whole thing" : "marker’s sliding off the picture"}. It’s staring, very carefully, at a pole.` : d >= 7 ? `${it}. At 8 metres it <b>never</b> saw it.` : d > 5.2 ? `${it}. At 6 metres it <b>flickered</b>: there, not there, there.` : d <= 1.75 ? `<b>Close enough.</b> It stopped 1.69 metres away, still looking the marker in the eye.` : `<b>Got it.</b> It thinks that’s ${(d * 1.03).toFixed(2)} metres, about 3 % too far. It does that every time, and I can’t tell you why.`); again();
  };
  pick(el, "Which way the camera points", ["8° down, at the ground", "17° up"], (i) => { up = !!i; words(); });
  slider(el, { label: "How far away", min: 1, max: 8, step: .1, value: d, fmt: (v) => `${v.toFixed(1)} m`, id: id() }, (v) => { d = v; words(); }); words();
}
