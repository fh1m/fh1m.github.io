/** The pool on 15 December 2026, replayed from the robot's own recording: one row a second, copied untouched from the public file (scripts/pool-log.mjs). Only the movement between two rows is drawn in. */
import runs from "../data/pool-log.json";
import { slider, readout, buttons } from "./ui";
import { BLUE, INK, DIM, EDGE, still, board, say, box, pick, type Pen } from "./wrong";
interface Row { raw: string; on: boolean; mode: string; d: number; pitch: number; h: number; v: number }
const RED = "#ff5747", ASKED = .2, FILE = "https://github.com/Compasless/arati_ws/blob/main/docs/evidence/recordings/2026-12-15-untethered-auto.csv";
const all: Row[][] = (runs as string[][]).map((r) => { let last = 0; return r.map((raw, i) => { const f = raw.split(","), a = +f[6]; const h = i ? last + ((a - last) % 360 + 540) % 360 - 180 : a; last = h; return { raw, on: f[1] === "ARMED", mode: f[2], d: +f[3], pitch: +f[5], h, v: +f[7] }; }); });
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** The hull that swam, drawn plainly. From the side it is 70 cm long, at the same scale as the depth. */
const side = (c: Pen, L: number) => {
  const H = L * .2; c.fillStyle = "#d8402f"; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * L * .17, -H * .5); c.lineTo(s * L * .5, -H * .26); c.lineTo(s * L * .5, H * .26); c.lineTo(s * L * .17, H * .5); c.fill(); c.save(); c.fillStyle = "#1a1512"; c.beginPath(); c.ellipse(s * L * .3, 0, H * .24, H * .27, 0, 0, 7); c.fill(); c.restore(); }
  box(c, -L * .185, -H * .62, L * .37, H * 1.2, H * .1, "#c9d5df"); box(c, -L * .15, -H * .46, L * .3, H * .5, H * .06, "#8b9dac"); c.strokeStyle = "#e8eff5"; c.lineWidth = Math.max(2, L * .009); c.beginPath(); c.moveTo(-L * .1, H * .58); c.lineTo(-L * .075, H * .95); c.lineTo(L * .075, H * .95); c.lineTo(L * .1, H * .58); c.stroke();
};
const above = (c: Pen, L: number) => {
  const W = L * .3; c.fillStyle = "#d8402f"; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(-W * .5, s * L * .16); c.lineTo(-W * .28, s * L * .5); c.lineTo(W * .28, s * L * .5); c.lineTo(W * .5, s * L * .16); c.fill(); c.fillStyle = "#1a1512"; c.beginPath(); c.arc(0, s * L * .32, W * .2, 0, 7); c.fill(); c.fillStyle = "#d8402f"; }
  box(c, -W * .56, -L * .18, W * 1.12, L * .36, 4, "#c9d5df"); box(c, -W * .3, -L * .12, W * .6, L * .24, 3, "#8b9dac"); c.fillStyle = INK; c.beginPath(); c.moveTo(0, -L * .66); c.lineTo(-L * .055, -L * .56); c.lineTo(L * .055, -L * .56); c.fill();
};

export function mount(el: HTMLElement) {
  let run = 3, at = 4, going = !still(), held = false, wave = 0, line = "";
  const R = () => all[run], end = () => R().length - 1, first = () => R().findIndex((r) => r.on), stop = () => R().findLastIndex((r) => r.on);
  const now = () => { const i = Math.min(end(), Math.floor(at)), k = at - i, a = R()[i], b = R()[Math.min(end(), i + 1)]; return { i, d: mix(a.d, b.d, k), pitch: mix(a.pitch, b.pitch, k), h: mix(a.h, b.h, k), v: mix(a.v, b.v, k), row: a, turning: Math.abs(b.h - a.h) > 5 }; };
  const again = board(el, "Arati from the side and from above, moving as its own recording says it did on 15 December 2026, with its depth drawn underneath", ({ c, w, h, tall, dt }) => {
    if (going && !held && dt) { at += dt * 2.5; if (at >= end()) at = 0; scrub.value = String(at); wave += dt; tellNow(); } else wave += dt * .4;
    const n = now(), sw = tall ? w : w * .6, sh = tall ? h * .4 : h * .64, m = (sh - 12) / .56, y0 = .1 * m, Y = (d: number) => y0 + d * m; // m: pixels in a metre, for the hull and the water alike
    const g = c.createLinearGradient(0, y0, 0, sh); g.addColorStop(0, "#0e5663"); g.addColorStop(1, "#052129"); c.save(); c.beginPath(); c.roundRect(0, 0, sw - (tall ? 0 : 8), sh, 8); c.clip(); c.fillStyle = "#070d14"; c.fillRect(0, 0, sw, sh); c.fillStyle = g; c.beginPath(); c.moveTo(0, sh); for (let x = 0; x <= sw; x += 8) c.lineTo(x, y0 + Math.sin(x * .03 + wave * 1.7) * 2.2 + Math.sin(x * .011 - wave) * 1.6); c.lineTo(sw, sh); c.fill();
    c.strokeStyle = "#ffffff73"; c.lineWidth = 1.5; c.setLineDash([5, 6]); c.beginPath(); c.moveTo(12, Y(ASKED)); c.lineTo(sw - 20, Y(ASKED)); c.stroke(); c.setLineDash([]); say(c, tall ? "asked: 20 cm" : "asked for 20 cm", 14, Y(ASKED) - 11, { size: 12.5, fill: "#cfe3ea" }); say(c, "surface", sw - 22, y0 + 13, { size: 12.5, at: "right", fill: "#cfe3ea" });
    c.save(); c.translate(sw * .59, Y(n.d)); c.rotate(-n.pitch * Math.PI / 180); side(c, Math.min(.7 * m, sw * .62)); c.restore(); c.restore();
    // From above, turned by its compass since it was switched on.
    const cx = tall ? w * .27 : sw + (w - sw) / 2, cy = tall ? sh + (h * .3) / 2 + 8 : sh * .5, r = tall ? Math.min(w * .2, h * .13) : Math.min((w - sw) * .36, sh * .41), h0 = R()[first()].h, turned = n.h - h0, rad = (d: number) => (d - 90) * Math.PI / 180;
    c.strokeStyle = EDGE; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); for (let k = 0; k < 4; k++) { const a = rad(k * 90); c.beginPath(); c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.lineTo(cx + Math.cos(a) * r * 1.09, cy + Math.sin(a) * r * 1.09); c.stroke(); }
    if (Math.abs(turned) > 1) { c.strokeStyle = BLUE; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, r, rad(0), rad(turned % 360 || .01), turned < 0); c.stroke(); } c.save(); c.translate(cx, cy); c.rotate(turned * Math.PI / 180); above(c, r * 1.3); c.restore();
    say(c, `Turned ${Math.round(Math.abs(turned))}°`, tall ? w * .56 : cx, tall ? cy - 12 : cy + r * 1.09 + 18, { at: tall ? "left" : "center", size: 15 }); say(c, `Battery ${n.v.toFixed(1)} V`, tall ? w * .56 : cx, tall ? cy + 12 : 14, { at: tall ? "left" : "center", size: 13, fill: n.v < 14.2 ? RED : DIM });
    // The whole run as one line of depth.
    const ty = tall ? h * .74 : sh + 22, th = h - ty - 6, X = (i: number) => 8 + (w - 16) * i / end(), D = (d: number) => ty + 6 + Math.max(0, d + .02) / .36 * (th - 12); c.strokeStyle = EDGE; c.lineWidth = 1.5; c.beginPath(); c.moveTo(8, D(0)); c.lineTo(w - 8, D(0)); c.moveTo(8, D(ASKED)); c.lineTo(w - 8, D(ASKED)); c.stroke(); box(c, X(first()), ty, X(stop()) - X(first()), th, 4, "#0a68ff14");
    const path = (to: number, col: string, lw: number) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); for (let i = 0; i <= Math.floor(to); i++) { if (i) c.lineTo(X(i), D(R()[i].d)); else c.moveTo(X(0), D(R()[0].d)); } if (to < end()) c.lineTo(X(to), D(n.d)); c.stroke(); }; path(end(), "#3c566d", 2); path(at, INK, 3); c.fillStyle = BLUE; c.beginPath(); c.arc(X(at), D(n.d), 7, 0, 7); c.fill();
  }, .5, 1.24);
  const tell = readout(el), row = document.createElement("p"); row.className = "pool-row"; el.append(row);
  const tellNow = () => {
    const n = now(), cm = Math.max(0, Math.round(n.d * 100)), said = n.i < first() ? "Floating. The program’s waiting for people to get their hands off it." : n.i > stop() ? "Motors off. It floats, so it comes up by itself." : n.d > .262 ? `<b>${cm} cm.</b> Too deep. Watch it notice.` : n.i < first() + 2 ? "Down it goes." : n.turning ? `Turning, at <b>${cm} cm</b>.` : `<b>${cm} cm</b>, going straight. This is the bit I like.`;
    if (said !== line) { line = said; tell(said); } if (row.textContent !== n.row.raw) row.textContent = n.row.raw;
  };
  const load = (i: number) => { run = i; at = 0; going = !still(); if (still()) at = first() + 8; scrub.max = String(end()); scrub.value = String(at); play.textContent = going ? "Hold it there" : "Let it run"; line = ""; tellNow(); again(); };
  pick(el, "Which run", (runs as string[][]).map((r) => r[4].slice(0, 5)), load, run);
  const scrub = slider(el, { label: "Drag through it", min: 0, max: end(), step: .05, value: at, fmt: () => "", id: "pool-t" }, (v) => { at = v; going = false; play.textContent = "Let it run"; tellNow(); again(); });
  const [play] = buttons(el, [{ label: "Hold it there", on: () => { going = !going; play.textContent = going ? "Hold it there" : "Let it run"; again(); } }]);
  const src = document.createElement("p"); src.className = "source"; src.innerHTML = `The line in small type is the robot’s own record of that second. <a href="${FILE}">The whole file, 2,160 of them</a>`; el.append(src); load(run);
}
