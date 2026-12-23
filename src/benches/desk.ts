/** Four small scenes for four notes. Each does real arithmetic on numbers from its note; the pictures are drawn, and the note says so underneath. */
import { slider, readout, buttons } from "./ui";
import { BLUE, INK, DIM, EDGE, id, still, board, say, box, ease, pick, type Pen } from "./wrong";
const RED = "#ff5747", AMBER = "#ffb340";

/** Sixty-four pixels of a picture, blown up. How long the shutter is open sets how bright a post is and how far it smears: speed times time. */
export function shutter(el: HTMLElement) {
  let ms = 33, v = 200, lift = false; const N = 64, M = 26, POST = 7, smear = () => v * ms / 1000, noise = Array.from({ length: N * M }, () => { let a = 0; for (let i = 0; i < 4; i++) a += Math.random() - .5; return a; });
  const again = board(el, "A small piece of the camera’s picture, enlarged until you can see its pixels, with a red post sliding past", ({ c, w, h }) => {
    const bright = Math.min(1, ms / 20), gain = lift ? 1 / bright : 1, grain = .42 * Math.sqrt(1 / Math.max(1, ms)) * (lift ? gain * .55 : .5), s = smear(), rows = Math.max(8, Math.round(N * h / w)), pw = w / N, ph = h / rows, mid = N / 2, L = mid - POST / 2 - s / 2;
    for (let y = 0; y < rows; y++) for (let x = 0; x < N; x++) {
      const over = (a: number) => Math.max(0, Math.min(x + 1, a + POST) - Math.max(x, a)); let k = 0; for (let i = 0; i < 9; i++) k += over(L + s * i / 8) / 9; const n = noise[(y * N + x) % noise.length] * grain, e = bright * gain, haze = .55 + .18 * (1 - y / rows);
      const r = (.10 * haze * (1 - k) + .95 * k) * e + n, g = (.62 * haze * (1 - k) + .30 * k) * e + n, b = (.68 * haze * (1 - k) + .24 * k) * e + n; c.fillStyle = `rgb(${[r, g, b].map((q) => Math.max(0, Math.min(255, q * 255)) | 0).join(",")})`; c.fillRect(x * pw, y * ph, pw + .6, ph + .6);
    }
  }, .62, .6);
  const tell = readout(el), words = () => { const s = smear(); tell(`${v} pixels a second, for ${ms} thousandths. <b>${s.toFixed(1)} pixels of smear.</b> ` + (v === 0 ? "Nothing’s moving, so stay open as long as you like." : s > 4 ? "Bright, cheerful, and you couldn’t say where the edge is." : s > 2 ? "Nearly. Two is what I can live with." : ms < 6 && !lift ? "Sharp! And dark. Somebody could turn a light on." : "Sharp enough to steer by. I’m not hanging it up.")); again(); };
  const S = slider(el, { label: "Shutter open for", min: 1, max: 40, step: 1, value: ms, unit: " ms", id: id() }, (x) => { ms = x; words(); });
  slider(el, { label: "Sliding past at", min: 0, max: 400, step: 10, value: v, unit: " px/s", id: id() }, (x) => { v = x; words(); });
  const [, , g] = buttons(el, [{ label: "Let the camera decide", on: () => set(33) }, { label: "Two pixels, no more", on: () => set(v ? Math.max(1, Math.min(40, Math.floor(2000 / v))) : 40) }, { label: "Brighten it afterwards", on: () => { lift = !lift; g.setAttribute("aria-pressed", String(lift)); words(); } }]); g.setAttribute("aria-pressed", "false");
  const set = (x: number) => { S.value = String(x); S.dispatchEvent(new Event("input", { bubbles: true })); }; words();
}

/** One second, thirty pictures. Looking takes 78.3 % of it and opening 32.0 %: together too much, unless looking puts the stick down. */
export function stick(el: HTMLElement) {
  const F = 1 / 30, LOOK = .783 * F, OPEN = .32 * F; let holds = true, t = still() ? 1 : 0, on = false, at = 0;
  const opened = (T: number) => { if (!holds) return Math.min(30, Math.floor((T + F - OPEN + 1e-9) / F)); const k = Math.floor(T / F + 1e-9), rest = Math.max(0, T - k * F - LOOK); return Math.min(30, Math.floor((k * (F - LOOK) + rest) / OPEN + 1e-9)); }, looked = (T: number) => Math.min(30, Math.floor((T + F - LOOK + 1e-9) / F));
  const again = board(el, "Two jobs sharing one second: looking at pictures and opening pictures, and who is holding the stick", ({ c, w, h, tall, dt }) => {
    if (on) { t = still() ? 1 : Math.min(1, t + dt / 7); if (t === 1) { on = false; words(); } } const x0 = 14, W = w - 28, y = [h * .3, h * .7], H = h * .18, names = ["Looking at pictures", "Opening pictures"], span = tall ? 10 : 30, from = Math.max(0, Math.min(30 - span, Math.floor(t / F) - span + 2)) * F, X = (T: number) => x0 + ((T - from) / (span * F)) * W;
    names.forEach((n, j) => { const ty = j ? y[j] + H / 2 + 17 : y[j] - H / 2 - 16; say(c, n, x0, ty, { size: 14 }); say(c, `${j ? opened(t) : looked(t)} of 30`, x0 + W, ty, { at: "right", fill: j && holds && t > .1 ? AMBER : DIM }); box(c, x0, y[j] - H / 2, W, H, 4, "#0d1722", EDGE); });
    c.save(); c.beginPath(); c.rect(x0, 0, W, h); c.clip(); const bar = (a: number, b: number, j: number, col: string) => { b = Math.min(b, t); if (b > a) box(c, X(a) + .5, y[j] - H / 2 + 2, Math.max(1, X(b) - X(a) - 1), H - 4, 2, col); };
    for (let i = 0; i < 30; i++) { const a = i * F; bar(a, a + LOOK, 0, BLUE); if (holds) bar(a + LOOK, a + F, 1, AMBER); else bar(a, a + OPEN, 1, INK); } c.restore();
    const ph = (t % F) / F, who = t >= 1 || t === 0 ? .5 : holds ? (ph < .783 ? 0 : 1) : .5; at = still() ? who : ease(at, who, dt, 16); const sx = Math.min(x0 + W - 10, Math.max(x0 + 10, X(t))), sy = y[0] + (y[1] - y[0]) * at; c.save(); c.translate(sx, sy); c.rotate(-.5); box(c, -5, -20, 10, 40, 5, "#f4e2bd", "#0b0f14", 2); c.fillStyle = "#c9524a"; c.fillRect(-4, -9, 8, 4); c.fillRect(-4, 4, 8, 4); c.restore();
  }, .36, .74);
  const tell = readout(el), words = () => { tell(t < 1 ? holds ? "Whoever’s looking keeps hold of the stick. Opening waits for the gaps." : "Whoever’s looking puts the stick on the table first." : holds ? `30 looked at, and only <b>${opened(1)} opened</b>. Two jobs, one stick, and not enough second.` : "30 looked at, <b>30 opened</b>. They ran side by side. Same jobs, same time, same chip."); again(); };
  pick(el, "While it’s looking", ["It holds the stick", "It puts it down"], (i) => { holds = !i; t = still() ? 1 : 0; on = false; go.textContent = "Run one second"; words(); });
  const [go] = buttons(el, [{ label: "Run one second", on: () => { t = 0; on = true; at = 0; go.textContent = "Again"; words(); } }]); words();
}

/** Five moves, 20 cm asked for, 39 cm on 15 December 2026. The two ends are measured; the moves between are spread evenly. */
export function moves(el: HTMLElement) {
  let keep = false, n = 0, x = 0, y = 20, clock = 0; const depth = (k: number) => keep ? 20 : 20 + (19 * k) / 5;
  const again = board(el, "The robot from the side, under the surface, making five moves, with a dashed line at the 20 centimetres it was asked for", ({ c, w, h, dt }) => {
    clock += still() ? 0 : dt; x = still() ? n : ease(x, n, dt, 3); y = still() ? depth(n) : ease(y, depth(n), dt, 3); const top = h * .14, cm = (h * .8 - top) / 44, Y = (d: number) => top + d * cm, X = (k: number) => w * .13 + k * w * .148;
    const g = c.createLinearGradient(0, top, 0, h); g.addColorStop(0, "#0d3a4d"); g.addColorStop(1, "#06141c"); c.fillStyle = g; c.fillRect(0, top, w, h - top); c.strokeStyle = "#8fd3ea"; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= w; i += 6) c.lineTo(i, top + Math.sin(i / 26 + clock * 1.3) * 2); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 1.5; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(0, Y(20)); c.lineTo(w, Y(20)); c.stroke(); c.setLineDash([]); say(c, "20 cm", w - 10, Y(20) - 12, { at: "right", size: 13 });
    c.strokeStyle = keep ? "#6cb0ff" : RED; c.lineWidth = 3; c.beginPath(); for (let k = 0; k <= Math.floor(x + .02); k++) c.lineTo(X(k), Y(depth(k))); c.lineTo(X(x), Y(y)); c.stroke(); for (let k = 0; k <= n; k++) if (x > k - .05) { c.fillStyle = keep ? "#6cb0ff" : RED; c.beginPath(); c.arc(X(k), Y(depth(k)), 4, 0, 7); c.fill(); }
    const s = Math.min(w * .055, 30), rx = X(x), ry = Y(y); c.save(); c.translate(rx, ry + Math.sin(clock * 1.6) * 1.5); box(c, -s * 1.25, -s * .34, s * 2.5, s * .68, s * .26, "#d8362b"); box(c, -s * .5, -s * .42, s, s * .84, s * .2, "#1a2229"); c.fillStyle = "#cfe6f5"; c.beginPath(); c.arc(s * 1.08, 0, s * .17, 0, 7); c.fill(); c.restore(); if (n) say(c, `${Math.round(depth(n))} cm`, rx, Math.min(h - 12, ry + s * .42 + 18), { at: "center", size: 15 });
  }, .4, .74);
  const tell = readout(el), words = () => { go.textContent = n === 5 ? "From the top" : "Next move"; tell(n === 0 ? "It’s at 20 centimetres. It has five moves to do. Off it goes." : keep ? n < 5 ? "New move. It still knows how deep it’s meant to be." : "Five moves, and still where we asked." : n < 5 ? "New move! How deep am I meant to be? <b>Well, how deep am I now?</b>" : "<b>39 centimetres.</b> It did all five perfectly, from wherever it happened to be."); again(); };
  pick(el, "When a new move starts", ["It forgets", "It remembers"], (i) => { keep = !!i; n = 0; x = 0; y = 20; words(); });
  const [go] = buttons(el, [{ label: "Next move", on: () => { if (n === 5) { n = 0; x = 0; y = 20; } else n++; words(); } }]); words();
}

/** Two bytes a pixel, 8 MiB of memory, nothing else running. How many pictures fit? */
export function pixels(el: HTMLElement) {
  const P: [number, number, string][] = [[160, 120, "a stamp"], [320, 240, "what Dristy uses"], [640, 480, "a webcam from 2005"], [1280, 720, "a video call"], [1920, 1080, "your television"], [4000, 3000, "one phone photo"]]; let k = 5, grow = 1; const mib = (i: number) => P[i][0] * P[i][1] * 2 / 1048576, fit = (i: number) => Math.floor(8 / mib(i));
  const eye = (c: Pen, x: number, y: number, r: number) => { if (r < 2.5) return; c.fillStyle = "#04121f"; c.beginPath(); c.ellipse(x, y, r, r * .62, 0, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(x, y, r * .34, 0, 7); c.fill(); };
  const again = board(el, "The camera’s memory drawn as a rectangle, and the pictures that fit in it, to the same scale", ({ c, w, h, dt }) => {
    grow = still() ? 1 : Math.min(1, grow + dt * 1.6); const H = h * .5, W = H * 4 / 3, x0 = w / 2 - W / 2, y0 = h / 2 - H / 2, n = fit(k), pins = 9;
    c.fillStyle = "#54677a"; for (let i = 0; i < pins; i++) { const q = (i + .5) / pins; for (const s of [-1, 1]) { c.fillRect(x0 + W * q - 3, s < 0 ? y0 - 10 : y0 + H, 6, 10); c.fillRect(s < 0 ? x0 - 10 : x0 + W, y0 + H * q - 3, 10, 6); } } box(c, x0, y0, W, H, 5, "#0d1722", EDGE);
    if (n) { const cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols), share = Math.sqrt(mib(k) * n / 8), cw = W * share / cols, ch = H * share / rows; for (let i = 0; i < n; i++) { const a = Math.max(0, Math.min(1, grow * (n + 6) - i)); if (!a) continue; const x = x0 + (i % cols) * cw, y = y0 + Math.floor(i / cols) * ch, g = Math.min(2, cw * .1); box(c, x + g, y + g, (cw - 2 * g) * a, (ch - 2 * g) * a, Math.min(3, cw * .1), k === 1 ? BLUE : "#7f9db8"); if (a > .9) eye(c, x + cw / 2, y + ch / 2, Math.min(cw, ch) * .28); } }
    else { const s = Math.sqrt(mib(k) / 8) * (still() ? 1 : .6 + .4 * grow); c.globalAlpha = .28; box(c, w / 2 - W * s / 2, h / 2 - H * s / 2, W * s, H * s, 4, RED); c.globalAlpha = 1; box(c, w / 2 - W * s / 2, h / 2 - H * s / 2, W * s, H * s, 4, undefined, RED, 2); eye(c, w / 2, h / 2, H * .34); say(c, "the photo", w / 2, h / 2 - H * s / 2 + 13, { at: "center", size: 13 }); say(c, "all the memory there is", w / 2, y0 + H - 13, { at: "center", size: 13, fill: DIM }); }
  }, .44, .8);
  const tell = readout(el), words = () => { const m = mib(k), n = fit(k); tell(`${P[k][0]} × ${P[k][1]}, ${P[k][2]}. ${m < 1 ? `${Math.round(m * 1024)} kilobytes` : `${m.toFixed(1)} megabytes`}. ` + (n === 0 ? "<b>None of them fit.</b> Not even one." : k === 1 ? `<b>${n} fit</b>, if the chip did nothing else. It does quite a lot else.` : k === 0 ? `<b>${n} fit.</b> Now try to recognise a laptop in one.` : `<b>${n} fit</b>, and then there’s no room left to think.`)); again(); };
  slider(el, { label: "Size of the picture", min: 0, max: 5, step: 1, value: k, fmt: (i) => `${P[i][0]} × ${P[i][1]}`, id: id() }, (i) => { k = i; grow = 0; words(); }); words();
}
