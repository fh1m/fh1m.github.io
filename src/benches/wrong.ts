/** Ten mistakes you can make yourself, one for each lesson that had only words. Every number comes from the commit or file the lesson links to; anything drawn bigger or made up says so in the words under it. */
import { canvas, slider, readout, buttons, tone } from "./ui";
export let BLUE = tone.main;
export const INK = "#edf3f8", DIM = "#8fa3b5", EDGE = "#22364a", id = () => `w-${Math.random().toString(36).slice(2, 8)}`, still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export type Pen = CanvasRenderingContext2D;
export interface Board { c: Pen; w: number; h: number; tall: boolean; t: number; dt: number }
/** A canvas that draws every frame while it's on screen, or once per change when motion is off. */
export function board(el: HTMLElement, label: string, draw: (b: Board) => void, wide = .4, narrow = .86) {
  const tall = el.clientWidth < 560, cv = canvas(el, tall ? narrow : wide, label), c = cv.ctx, calm = still(); BLUE = tone.main; let raf = 0, last = 0, t = 0, seen = false;
  const one = (dt: number) => { c.clearRect(0, 0, cv.w, cv.h); c.lineCap = "round"; c.lineJoin = "round"; c.textBaseline = "middle"; draw({ c, w: cv.w, h: cv.h, tall, t, dt }); };
  const loop = (n: number) => { raf = 0; if (!seen) return; const dt = last ? Math.min(.05, (n - last) / 1000) : .016; last = n; t += dt; one(dt); raf = requestAnimationFrame(loop); };
  if (!calm) new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; if (seen && !raf) raf = requestAnimationFrame(loop); }).observe(cv.el);
  cv.onResize(() => one(0)); const again = () => { if (calm) for (let i = 0; i < 90; i++) { t += .03; one(.03); } else one(0); }; return again;
}
export const say = (c: Pen, s: string, x: number, y: number, o: { size?: number; fill?: string; at?: CanvasTextAlign; bold?: boolean } = {}) => { c.font = `${o.bold === false ? 400 : 600} ${o.size ?? 14}px Archivo, sans-serif`; c.fillStyle = o.fill ?? INK; c.textAlign = o.at ?? "left"; c.fillText(s, x, y); };
export const box = (c: Pen, x: number, y: number, w: number, h: number, r: number, fill?: string, line?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = lw; c.stroke(); } };
export const ease = (a: number, b: number, dt: number, k = 7) => dt ? a + (b - a) * (1 - Math.exp(-k * dt)) : a, n1 = (v: number) => v.toFixed(1).replace("-", "−");
export const pick = (el: HTMLElement, group: string, labels: string[], on: (i: number) => void, start = 0) => buttons(el, labels.map((label, i) => ({ label, pressed: i === start, on: () => on(i) })), group);

/** a9dc790: asked for 10, 50 and 100 a second; counted 10.17, 50.17 and 50.00. */
export function ack(el: HTMLElement) {
  const got = [10.17, 50.17, 50], asked = [10, 50, 100]; let i = 2, p = still() ? 1 : 0;
  const again = board(el, "One second of messages: how many were asked for, and how many arrived", ({ c, w, h, dt }) => {
    p = still() ? 1 : p + dt * .45; if (p > 1.35) p = 0; const L = 12, W = w - 24, q = Math.min(1, p), row = (y: number, n: number, name: string, on: string) => { say(c, name, L, y - h * .115, { fill: DIM }); const N = Math.round(n); for (let k = 0; k < N; k++) { const x = L + ((k + .5) / N) * W, lit = (k + .5) / N <= q; c.strokeStyle = lit ? on : EDGE; c.lineWidth = Math.min(5, W / N * .55); c.beginPath(); c.moveTo(x, y - h * .055); c.lineTo(x, y + h * .055); c.stroke(); } };
    row(h * .24, asked[i], "What you asked for", INK); row(h * .55, got[i], "What came", BLUE); box(c, L, h * .73, Math.min(W, 190), h * .17, 6, undefined, INK, 2); say(c, "ACCEPTED", L + Math.min(W, 190) / 2, h * .73 + h * .088, { size: 19, at: "center" });
  });
  const tell = readout(el), set = (k: number) => { i = k; p = 0; tell(k === 2 ? "You asked for 100. It said <b>ACCEPTED</b>. It sent <b>50</b>." : `You asked for ${asked[k]}. It said ACCEPTED, and sent ${asked[k]}. No reason to be suspicious.`); again(); }; pick(el, "How many a second?", ["Ask for 10", "Ask for 50", "Ask for 100"], set, 2); set(2);
}
/** 04ba3ac then fd9757d: 10.7 to 56.2 % with three things changed; 30.8 to 2.0 % with only the contrast changed. */
export function clahe(el: HTMLElement) {
  const T = [[10.7, 56.2], [30.8, 2]]; let k = 0; const lit = [new Float32Array(100), new Float32Array(100)], order = Array.from({ length: 100 }, (_, i) => (i * 37 + 11) % 100);
  const again = board(el, "A hundred frames of video before and after, with the ones where the gate was found lit up", ({ c, w, h, tall, dt }) => {
    const g = tall ? 18 : 46, W = (w - 24 - g) / 2, s = Math.min(W / 10, (h - 58) / 10); [0, 1].forEach((side) => { const x0 = 12 + side * (W + g) + (W - s * 10) / 2, y0 = 40; say(c, side ? "Contrast up" : "Left alone", x0, 18, { fill: DIM }); for (let i = 0; i < 100; i++) { const want = order[i] < Math.round(T[k][side]) ? 1 : 0; lit[side][i] = still() ? want : ease(lit[side][i], want, dt, 4 + (order[i] % 9)); const x = x0 + (i % 10) * s, y = y0 + Math.floor(i / 10) * s, a = lit[side][i]; box(c, x + 1.5, y + 1.5, s - 3, s - 3, 2, "#101c28"); c.globalAlpha = a; box(c, x + 1.5, y + 1.5, s - 3, s - 3, 2, BLUE); c.globalAlpha = 1; } });
  }, .44, .62);
  const tell = readout(el), set = (i: number) => { k = i; tell(i ? "Only the contrast changed. It goes from <b>31 in 100 to 2</b>. (I was counting a different way by then, so the left one moved too.)" : "<b>Five times better!</b> Also, I’d changed two other things. I didn’t mention that, because I hadn’t noticed."); again(); }; pick(el, "Which test?", ["The first day", "The next day, one change"], set); set(0);
}
/** 3d40aaf: one calibration file existed. It belonged to the floor camera and the front one was wearing it. */
export function glasses(el: HTMLElement) {
  let who = 0, x = 0;
  const again = board(el, "Two cameras and one pair of glasses, with what each camera sees", ({ c, w, h, dt }) => {
    x = still() ? who : ease(x, who, dt, 6); const cx = [w * .27, w * .73], R = Math.min(w * .115, h * .17), y = h * .3;
    cx.forEach((X, i) => { box(c, X - R * 1.75, y - R * 1.15, R * 3.5, R * 2.3, R * .45, "#edf3f8"); for (const s of [-1, 1]) { c.fillStyle = "#000"; c.beginPath(); c.arc(X + s * R * .82, y, R * .62, 0, 7); c.fill(); c.fillStyle = BLUE; c.beginPath(); c.arc(X + s * R * .82 + (i ? 0 : R * .12), y + (i ? R * .2 : 0), R * .3, 0, 7); c.fill(); } say(c, i ? "Looks at the floor" : "Looks ahead", X, y - R * 1.15 - 15, { at: "center", fill: DIM });
      const on = 1 - Math.abs(x - i), bend = i ? .1 * (1 - on) : .1 + .3 * on, G = Math.min(w * .19, h * .2), gy = h * .75; c.strokeStyle = i && on > .9 ? BLUE : INK; c.lineWidth = 1.6; const pt = (u: number, v: number) => { const f = 1 - bend * (u * u + v * v) * .5; c.lineTo(X + u * G * f, gy + v * G * .82 * f); }; for (let k = -2; k <= 2; k++) for (const flip of [false, true]) { c.beginPath(); for (let j = -10; j <= 10; j++) { const a = k / 2, b = j / 10; if (flip) pt(b, a); else pt(a, b); } c.stroke(); } });
    const X = cx[0] + (cx[1] - cx[0]) * x, Y = y - Math.sin(Math.min(1, Math.max(0, x)) * Math.PI) * h * .12; c.strokeStyle = "#ff5747"; c.lineWidth = Math.max(3, R * .13); for (const s of [-1, 1]) { c.beginPath(); c.arc(X + s * R * .82, Y, R * .74, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(X - R * 1.56, Y - R * .1); c.lineTo(X - R * 1.95, Y - R * .3); c.moveTo(X + R * 1.56, Y - R * .1); c.lineTo(X + R * 1.95, Y - R * .3); c.stroke();
  }, .46, .92);
  const tell = readout(el), set = (i: number) => { who = i; tell(i ? "The right nose. The front camera didn’t have any of its own yet. Nobody had measured it." : "They load, they fit, and they’re <b>the floor camera’s</b>. Everything the robot aims at is a bit off, and nobody says so. (I’ve drawn the bend much bigger than it was.)"); again(); }; pick(el, "Who wears the glasses?", ["Leave them where they were", "Give them back"], set); set(0);
}
/** 07824b4: the right gain on roll was +1.058, it shipped as −1, and the error goes with the distance between the two. */
export function sign(el: HTMLElement) {
  const TRUE = 1.058; let g = -1, ph = 0; const tr: number[] = [];
  const again = board(el, "A robot rocking from side to side, and how far the floor seems to slide", ({ c, w, h, tall, dt }) => {
    ph += dt * 1.7; const a = Math.sin(still() ? 1.2 : ph) * .3, slip = a * (TRUE - g) / TRUE; if (dt) { tr.push(slip); if (tr.length > 150) tr.shift(); }
    const X = w * (tall ? .5 : .24), Y = h * (tall ? .2 : .36), S = Math.min(w * .17, h * .26); c.save(); c.translate(X, Y); c.rotate(a); box(c, -S, -S * .32, S * 2, S * .64, S * .14, INK); c.fillStyle = BLUE; c.beginPath(); c.arc(0, S * .08, S * .17, 0, 7); c.fill(); c.restore();
    const fy = h * (tall ? .44 : .78), off = slip * S * 2.4; c.save(); c.beginPath(); c.rect(X - S * 1.7, fy - 12, S * 3.4, 26); c.clip(); for (let k = -14; k < 14; k++) box(c, X + k * S * .5 + off, fy - 8, S * .25, 16, 2, k % 2 ? EDGE : BLUE); c.restore();
    const x0 = tall ? 12 : w * .5, x1 = w - 12, my = h * (tall ? .76 : .5), A = h * (tall ? .17 : .34); say(c, "How far it thinks the floor slid", x0, my - A - 14, { fill: DIM }); c.strokeStyle = EDGE; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x0, my); c.lineTo(x1, my); c.stroke(); c.strokeStyle = BLUE; c.lineWidth = 3; c.beginPath(); tr.forEach((v, i) => { c.lineTo(x0 + (i / 149) * (x1 - x0), my - (v / .75) * A); }); c.stroke();
  }, .42, .95);
  const tell = readout(el), set = (v: number) => { g = v; const r = Math.abs(TRUE - v) / TRUE; tell(Math.abs(v + 1) < .03 ? `This is what the robot had. The floor slides <b>${r.toFixed(1)} times</b> as much as if we’d done nothing.` : Math.abs(v) < .03 ? "Nothing at all. Already twice as good." : r < .06 ? "<b>There.</b> The robot rocks and the floor stays put. Same size, other sign." : `The floor slides ${r.toFixed(1)} times as much as it would with no correction.`); again(); };
  slider(el, { label: "Correction", min: -1.5, max: 1.5, step: .01, value: -1, id: id(), fmt: (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(2) }, set); set(-1);
}
/** f27a747: the check ran only before arming, the number existed only after. The fix reads one that's live while disarmed. −3.1 m is a reading the barometer really gave. */
export function guard(el: HTMLElement) {
  let mode = 0, state = 0, stamp = 1; const S = ["Sensor’s fine", "Sensor thinks it’s flying", "Sensor’s unplugged"];
  const pass = () => mode === 0 || state === 0;
  const again = board(el, "A timeline: the check, then arming, then the depth control starting", ({ c, w, h, tall, dt }) => {
    stamp = still() ? 1 : ease(stamp, 1, dt, 9); const L = 12, W = w - 24, mid = L + W * .5, y1 = h * .24, y2 = h * .45, H = h * .11; say(c, "The check runs", L, y1 - H - 4, { fill: DIM }); box(c, L, y1 - H / 2, W * .5 - 8, H, 5, INK); say(c, tall ? "Depth control" : "Depth control runs", L, y2 - H * .02, { fill: DIM }); box(c, mid + 8, y2 - H / 2, W * .5 - 8, H, 5, BLUE);
    c.strokeStyle = DIM; c.lineWidth = 2; c.setLineDash([4, 6]); c.beginPath(); c.moveTo(mid, h * .1); c.lineTo(mid, h * .56); c.stroke(); c.setLineDash([]); say(c, "motors on", mid + 10, h * .1, { fill: DIM });
    if (mode) { box(c, L + W * .12, y1 - H * .2, W * .3, H * .4, 3, BLUE); }
    const ok = pass(), z = 1 + (1 - stamp) * .5, X = w / 2, Y = h * .78; c.save(); c.translate(X, Y); c.scale(z, z); c.globalAlpha = Math.min(1, stamp * 1.2); box(c, -Math.min(W, 380) / 2, -h * .11, Math.min(W, 380), h * .22, 8, ok ? undefined : INK, INK, 2.5); say(c, ok ? "Settled. Good to go." : "No.", 0, 1, { size: tall ? 20 : 24, at: "center", fill: ok ? INK : "#000" }); c.restore();
  }, .42, .8);
  const tell = readout(el), set = () => { stamp = still() ? 1 : 0; tell(mode === 0 ? (state === 0 ? "It passed. Now break the sensor." : `The sensor’s ${state === 1 ? "lying" : "not even there"}, and it <b>passed</b>. The check looks for a number that doesn’t exist until later, and “no number” counted as fine.`) : state === 0 ? "It passed, and this time that means something." : state === 1 ? "It says the robot’s 3.1 metres above the water. (It really did say that, once.) <b>The motors stay off.</b>" : "Nothing’s coming from the sensor, so <b>the motors stay off</b>. Silence isn’t a pass any more."); again(); };
  pick(el, "The depth sensor is", S, (i) => { state = i; set(); }); pick(el, "Which check?", ["The one we had", "One that can fail"], (i) => { mode = i; set(); }); set();
}
/** 60f812a: 32.5 ms (median, on the Pi) before the picture arrived, and none of it was counted. */
export function age(el: HTMLElement) {
  const HID = 32.5; let last = 8, honest = 0, m = 0;
  const again = board(el, "How old a picture is, against how old the robot thinks it is", ({ c, w, h, tall, dt }) => {
    m = still() ? honest : ease(m, honest, dt, 7); const L = 12, W = w - 24, k = W / 95, H = h * .15, y1 = h * .29, y2 = h * .7; say(c, "How old it is", L, y1 - H / 2 - 15, { fill: DIM }); say(c, "How old the robot thinks it is", L, y2 - H / 2 - 15, { fill: DIM });
    box(c, L, y1 - H / 2, HID * k, H, 4, INK); box(c, L + HID * k + 3, y1 - H / 2, Math.max(2, last * k), H, 4, BLUE); say(c, "getting here", L + 10, y1 + 1, { fill: "#000", size: 13 }); say(c, `${n1(HID + last)} ms`, L + (HID + last) * k + 14, y1 + 1, { size: 17 });
    if (m > .02) { c.globalAlpha = m; box(c, L, y2 - H / 2, HID * k * m, H, 4, INK); c.globalAlpha = 1; } box(c, L + (HID * k + 3) * m, y2 - H / 2, Math.max(2, last * k), H, 4, BLUE); say(c, `${n1(HID * honest + last)} ms`, L + (HID * m + last) * k + 14, y2 + 1, { size: 17 });
  }, .34, .66);
  const tell = readout(el), set = () => { tell(honest ? `Both say <b>${n1(HID + last)}</b>. It’s the same picture. It’s just stopped lying about its age.` : `It’s ${n1(HID + last)} milliseconds old, and the robot’s sure it’s <b>${n1(last)}</b>. So it doesn’t slow down.`); again(); };
  slider(el, { label: "The last step takes", min: 1, max: 40, step: 1, value: 8, id: id(), fmt: (v) => `${v} ms` }, (v) => { last = v; set(); }); pick(el, "Which time is written on it?", ["When it arrived", "When it was taken"], (i) => { honest = i; set(); }); set();
}
/** The 2024 gist, line for line: angle = 0.96 × (angle + gyro × dt) + 0.04 × accelerometer, with `angle` declared inside the loop. */
export function memory(el: HTMLElement) {
  let tilt = 20, junk = -35, keep = 0, est = 0, acc = 0;
  const again = board(el, "A rocket motor's real tilt, and the tilt the program believes", ({ c, w, h, dt }) => {
    if (!keep) est = .96 * junk + .04 * tilt; else if (still()) est = tilt; else { acc += dt; while (acc > .02) { acc -= .02; est = .96 * est + .04 * tilt; } }
    const S = Math.min(h * .42, w * .2); [[w * .27, tilt, "Which way it’s leaning", INK], [w * .73, est, "Which way it thinks", BLUE]].forEach(([x, a, name, col]) => { const X = x as number, Y = h * .3; say(c, name as string, X, h * .09, { at: "center", fill: DIM }); c.strokeStyle = EDGE; c.lineWidth = 1.5; c.setLineDash([3, 6]); c.beginPath(); c.moveTo(X, Y - S * .2); c.lineTo(X, Y + S * 1.1); c.stroke(); c.setLineDash([]); c.save(); c.translate(X, Y); c.rotate(((a as number) * Math.PI) / 180); c.fillStyle = col as string; box(c, -S * .17, -S * .1, S * .34, S * .62, S * .08, col as string); c.beginPath(); c.moveTo(-S * .1, S * .5); c.lineTo(S * .1, S * .5); c.lineTo(S * .26, S * .86); c.lineTo(-S * .26, S * .86); c.closePath(); c.fill(); c.restore(); say(c, `${n1(a as number)}°`, X, h * .9, { at: "center", size: 20 }); });
  }, .44, .8);
  const tell = readout(el), set = () => { tell(keep ? `It remembers its last answer, so it walks over to <b>${tilt}°</b> and stays there.`.replace("-", "−") : `Tilt the motor as much as you like. It only hears <b>4 %</b> of you. The other 96 % is whatever was in memory. (I don’t know what was in there, so you can choose.)`); again(); };
  slider(el, { label: "Tilt the motor", min: -40, max: 40, step: 1, value: 20, id: id(), fmt: (v) => `${v}°`.replace("-", "−") }, (v) => { tilt = v; set(); }); slider(el, { label: "Rubbish in memory", min: -80, max: 80, step: 1, value: -35, id: id(), fmt: (v) => `${v}`.replace("-", "−") }, (v) => { junk = v; set(); });
  pick(el, "Does it remember?", ["Forgets every time", "Remembers"], (i) => { keep = i; set(); }); set();
}
/** An 8-bit number with no minus sign: the motor hears the speed modulo 256. */
export function crawl(el: HTMLElement) {
  let v = -255, a = 0, b = 0; const heard = () => ((v % 256) + 256) % 256;
  const again = board(el, "Two wheels: the speed the program asked for, and the speed the motor heard", ({ c, w, h, dt }) => {
    a += (v / 255) * dt * 9; b += (heard() / 255) * dt * 9; const R = Math.min(h * .27, w * .16); [[w * .27, a, v, "What I said", INK], [w * .73, b, heard(), "What the motor heard", BLUE]].forEach(([x, r, n, name, col]) => { const X = x as number, Y = h * .47; say(c, name as string, X, h * .09, { at: "center", fill: DIM }); c.strokeStyle = col as string; c.lineWidth = R * .26; c.beginPath(); c.arc(X, Y, R * .86, 0, 7); c.stroke(); c.lineWidth = R * .11; for (let k = 0; k < 5; k++) { const q = (r as number) + (k * Math.PI * 2) / 5; c.beginPath(); c.moveTo(X + Math.cos(q) * R * .12, Y + Math.sin(q) * R * .12); c.lineTo(X + Math.cos(q) * R * .7, Y + Math.sin(q) * R * .7); c.stroke(); } say(c, `${n}`.replace("-", "−"), X, h * .89, { at: "center", size: 24 }); });
  }, .44, .8);
  const tell = readout(el), set = (n: number) => { v = n; const e = heard(); tell(n === -255 ? "Full speed backwards! The motor hears <b>1</b>, and doesn’t move." : n < -200 ? `The harder you reverse, the less it does. It hears ${e}.` : n < 0 ? `You want to go gently backwards. It goes <b>forwards</b>, at ${e} out of 255.` : n === 0 ? "Stop. It stops. This one it can do." : `Forwards is fine. Forwards was always fine, so I never looked.`); again(); };
  slider(el, { label: "Speed", min: -255, max: 255, step: 1, value: -255, id: id(), fmt: (n) => `${n}`.replace("-", "−") }, set); set(-255);
}
/** Five rows from Rupsha's own status list. None of them is "outdoors", which is the point. */
export function outside(el: HTMLElement) {
  const W4 = ["Outdoors", "Bench", "Built", "Blocked"], Q: [string, number, string][] = [["The real flight board passes six tests, sitting on my desk.", 1, "It’s real, and it’s on a desk."], ["In the simulator it finds a marker and drives up to it. It stops 1.69 metres away.", 1, "A simulator’s a kind of desk."], ["It knows what to do when it gets stuck.", 2, "The code’s written and tested. It’s never been stuck."], ["The real flight board, driving a pretend robot.", 3, "It boots, and then its pretend sensors never wake up."], ["Anything at all, on actual ground.", 3, "The chassis is still being built. Hard to drive."]];
  let at = 0, right = 0, done = false; const bins: number[][] = [[], [], [], []], fall: number[] = [];
  const again = board(el, "Four boxes, with everything sorted so far", ({ c, w, h, dt }) => {
    const g = 10, B = (w - 24 - g * 3) / 4, y = h * .84, r = Math.min(B * .19, h * .085); W4.forEach((n, i) => { const x = 12 + i * (B + g); c.strokeStyle = i ? DIM : INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, h * .12); c.lineTo(x, y); c.lineTo(x + B, y); c.lineTo(x + B, h * .12); c.stroke(); say(c, n, x + B / 2, h * .93, { at: "center", size: B < 80 ? 12.5 : 14 }); bins[i].forEach((q, k) => { fall[q] = still() ? 1 : ease(fall[q] ?? 0, 1, dt, 6); const Y = y - r - 5 - k * (r * 2 + 4); c.fillStyle = BLUE; c.beginPath(); c.arc(x + B / 2, -r + (Y + r) * fall[q], r, 0, 7); c.fill(); }); });
  }, .34, .62);
  const card = document.createElement("p"); card.className = "wrong-claim"; el.append(card); const tell = readout(el);
  const next = () => { card.textContent = Q[at][0]; };
  const keys = buttons(el, W4.map((label, i) => ({ label, on: () => { if (done) { at = right = 0; done = false; bins.forEach((b) => (b.length = 0)); fall.length = 0; keys.forEach((k, j) => { k.hidden = false; k.textContent = W4[j]; }); next(); tell("Which box?"); again(); return; } const [, a, why] = Q[at]; bins[a].push(at); fall[at] = 0; if (i === a) right++; const word = i === a ? "<b>Yes.</b> " : `<b>${W4[a]}.</b> `; at++; if (at < Q.length) { next(); tell(word + why); } else { done = true; card.textContent = "Outdoors: nothing. That box isn’t broken, it’s empty."; tell(`${word}${why} You got ${right} of 5.`); keys.forEach((k, j) => { k.hidden = j > 0; }); keys[0].textContent = "Again"; } again(); } })), "Which box?"); next(); tell("Which box?"); again();
}
/** 35bf33b: 98.2 a second on whichever is live, 34.7 each when they swap every picture, and a second program that never starts. */
export function rota(el: HTMLElement) {
  const R = [[98.2, 0], [34.7, 34.7], [98.2, 0]]; let k = 0, wait = 0, clock = 0; const bits: { who: number; p: number }[] = []; let due = [0, 0];
  const again = board(el, "Two cameras sending pictures to one vision chip", ({ c, w, h, tall, dt }) => {
    clock += dt; if (k === 0) wait += dt; const X = [w * .1, w * .1], Y = [h * .27, h * .73], cx = w * (tall ? .74 : .56), cy = h * .5, S = Math.min(h * .19, w * .13);
    [0, 1].forEach((i) => { due[i] += dt * R[k][i] / 14; while (due[i] > 1) { due[i]--; bits.push({ who: i, p: 0 }); } }); if (still()) { bits.length = 0; [0, 1].forEach((i) => { if (R[k][i]) for (let j = 0; j < R[k][i] / 12; j++) bits.push({ who: i, p: (j + .5) / (R[k][i] / 12) }); }); }
    [0, 1].forEach((i) => { c.strokeStyle = EDGE; c.lineWidth = 3; c.beginPath(); c.moveTo(X[i] + 24, Y[i]); c.bezierCurveTo(w * .35, Y[i], w * .35, cy, cx - S, cy); c.stroke(); });
    for (let i = bits.length - 1; i >= 0; i--) { const q = bits[i]; if (!still()) q.p += dt * .9; if (q.p > 1) { bits.splice(i, 1); continue; } const t = q.p, u = 1 - t, a = [X[q.who] + 24, w * .35, w * .35, cx - S], b = [Y[q.who], Y[q.who], cy, cy], f = (z: number[]) => u * u * u * z[0] + 3 * u * u * t * z[1] + 3 * u * t * t * z[2] + t * t * t * z[3]; box(c, f(a) - 6, f(b) - 5, 12, 10, 2, q.who ? INK : BLUE); }
    [0, 1].forEach((i) => { const on = R[k][i] > 0; box(c, X[i] - 24, Y[i] - 17, 48, 34, 7, on ? INK : EDGE); c.fillStyle = "#000"; c.beginPath(); c.arc(X[i], Y[i], 11, 0, 7); c.fill(); c.fillStyle = on ? BLUE : EDGE; c.beginPath(); c.arc(X[i], Y[i], 5, 0, 7); c.fill(); say(c, i ? "Floor camera" : "Front camera", X[i] - 24, Y[i] + (i ? 34 : -33), { fill: DIM }); });
    box(c, cx - S, cy - S, S * 2, S * 2, 8, "#101c28", DIM, 2.5); say(c, "chip", cx, cy + 1, { at: "center", size: 15 }); const nx = tall ? cx : cx + S + 16, at = tall ? "center" as const : "left" as const; say(c, `${Math.round(R[k][0])} a second`, nx, tall ? cy - S - 18 : cy - 14, { fill: tone.ink, size: tall ? 15 : 17, at }); say(c, k === 1 ? "35 a second" : k === 2 ? "asleep" : `starting… ${Math.floor(wait)} s`, nx, tall ? cy + S + 20 : cy + 14, { size: tall ? 15 : 17, at });
  }, .4, .74);
  const tell = readout(el), set = (i: number) => { k = i; wait = 0; due = [0, 0]; tell(["The front camera got there first, and it’s not letting go. The floor camera’s “starting”. <b>You can wait if you like.</b>", "They swap after every picture. A swap takes 4 milliseconds, and they get <b>about 35 each</b>.", "One works, one sleeps. Full speed, and nobody’s fighting. On a mission that’s usually what you want."][i]); again(); }; pick(el, "Who gets the chip?", ["Whoever’s first", "Take turns", "One at a time"], set); set(0);
}
