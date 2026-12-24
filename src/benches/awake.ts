/**
 * Fahim's drowsiness alarm from September 2023, run again in December 2026. awake.json is his own model's answer for each of the 541 pictures in his own
 * 18-second test clip (1: drowsy), once with the colours in the order his code gave them (blue first) and once red first. The clip is a stock video of an
 * actor, so it isn't shown. The rule is his: three seconds of "drowsy" in a row, and one "awake" starts the clock again. "Forgive" is new: an "awake"
 * shorter than half a second stops the clock instead of clearing it.
 */
import data from "./awake.json";
import { slider, readout, buttons } from "./ui";
import { BLUE, INK, DIM, EDGE, still, board, say, box, id } from "./wrong";
const RED = "#ff5747", NEED = 3, GAP = .5, N = data.asWritten.length, FPS = data.fps;
/** The clock after each picture, and the picture the alarm first went on (or -1). */
export function clock(bits: string, forgive: number) {
  const at: number[] = []; let run = 0, start = 0, gone = -1, first = -1;
  for (let i = 0; i < bits.length; i++) {
    const t = i / FPS;
    if (bits[i] === "1") { if (gone >= 0 && run) start += t - gone; gone = -1; if (!run) start = t; run++; at.push(t - start); if (first < 0 && run >= 3 && t - start >= NEED) first = i; }
    else { if (gone < 0) gone = t; if (t - gone >= forgive) run = 0; at.push(run ? gone - start : 0); }
  }
  return { at, first };
}
export function mount(el: HTMLElement) {
  let red = false, kind = false, p = still() ? N - 1 : 0, hold = false, rang = 0; const bits = () => (red ? data.redFirst : data.asWritten); let k = clock(bits(), 0);
  const again = board(el, "Eighteen seconds of a man nodding off. Each picture is marked drowsy or awake, and a clock underneath has to reach three seconds before the alarm goes", ({ c, w, h, tall, dt }) => {
    if (dt && !hold && !still()) { p += dt * FPS; if (p >= N + 40) { p = 0; } scrub.value = String(Math.min(N - 1, Math.floor(p))); if (num) num.textContent = `${(+scrub.value / FPS).toFixed(1)} s`; }
    const i = Math.min(N - 1, Math.floor(p)), b = bits(), L = 12, W = w - 24, top = h * .17, H = h * .26, ringing = k.first >= 0 && i >= k.first; rang = ringing ? Math.min(1, rang + dt * 4) : 0;
    say(c, "What the model says, picture by picture", L, h * .085, { fill: DIM, size: 13 });
    c.fillStyle = "#101a24"; c.fillRect(L, top, W, H);
    for (let j = 0; j < N;) { let e = j; while (e < N && b[e] === b[j]) e++; if (b[j] === "1") for (const [s0, e0, al] of [[j, Math.min(e, i + 1), 1], [Math.max(j, i + 1), e, .32]] as const) if (e0 > s0) { c.fillStyle = BLUE; c.globalAlpha = al; c.fillRect(L + s0 / N * W, top, (e0 - s0) / N * W, H); } j = e; } c.globalAlpha = 1;
    c.fillStyle = INK; c.fillRect(L + i / N * W - 1, top - 7, 2.5, H + 14); say(c, b[i] === "1" ? "drowsy" : "awake", Math.max(L + 30, Math.min(L + W - 30, L + i / N * W)), top + H + 18, { size: 13, at: "center", fill: b[i] === "1" ? BLUE : DIM });
    const y = h * .70, bh = h * .13, bw = W - (tall ? 0 : 128), v = k.at[i]; say(c, "How long he’s been asleep, it thinks", L, y - h * .065, { fill: DIM, size: 13 });
    box(c, L, y, bw, bh, 5, "#0c141c", EDGE, 1.5); const f = Math.min(1, v / NEED); if (f > .004) box(c, L, y, Math.max(6, bw * f), bh, 5, ringing ? RED : BLUE); c.strokeStyle = INK; c.lineWidth = 2; for (const s of [1, 2]) { c.globalAlpha = .28; c.beginPath(); c.moveTo(L + bw * s / 3, y); c.lineTo(L + bw * s / 3, y + bh); c.stroke(); } c.globalAlpha = 1;
    say(c, `${v.toFixed(1)} s`, L + 12, y + bh / 2, { size: tall ? 16 : 19, fill: f * bw > 58 && !ringing ? "#0b0a02" : INK }); say(c, "3 s", L + bw - 10, y + bh / 2, { size: 13, at: "right", fill: DIM });
    const bx = tall ? L + W - 40 : L + W - 56, by = tall ? h * .93 : y + bh / 2; if (ringing) { c.fillStyle = RED; for (let r = 0; r < 2; r++) { c.globalAlpha = .28 * (1 - ((p / 14 + r / 2) % 1)); c.beginPath(); c.arc(bx, by, 14 + 26 * ((p / 14 + r / 2) % 1), 0, 7); c.fill(); } c.globalAlpha = 1; } say(c, ringing ? "WAKE UP" : "quiet", bx, by, { size: ringing ? 17 : 14, at: "center", fill: ringing ? INK : DIM });
  }, .46, 1.02);
  const scrub = slider(el, { label: "Where in the clip", min: 0, max: N - 1, step: 1, value: Math.floor(p), id: id(), fmt: (v) => `${(v / FPS).toFixed(1)} s` }, (v) => { hold = true; p = v; again(); }) as unknown as HTMLInputElement;
  const num = scrub.parentElement?.querySelector("output"); const tell = readout(el), words = () => {
    row?.forEach((x, j) => x.setAttribute("aria-pressed", String([red, kind][j]))); const [a, b] = [red, kind]; k = clock(bits(), b ? GAP : 0); rang = 0; if (!still()) { p = 0; hold = false; }
    tell(a && b ? `<b>It goes off at ${(k.first / FPS).toFixed(1)} seconds.</b> Two small changes. Neither one did anything by itself.` : a ? "<b>Still quiet.</b> It’s right far more often now. The longest it can go without changing its mind is 2.7 seconds, and it needs three." : b ? "<b>Still quiet.</b> It’s allowed to blink now, but half the time it’s sure he’s awake." : "<b>It never goes off.</b> He’s nodding, yawning and holding his head up, and in eighteen seconds the model changes its mind 83 times. Each time, the clock starts again."); again();
  };
  let row: HTMLButtonElement[] | undefined; row = buttons(el, [{ label: "Give it the colours the right way round", pressed: false, on: () => { red = !red; words(); } }, { label: "Forgive a blink", pressed: false, on: () => { kind = !kind; words(); } }], "Two repairs") as HTMLButtonElement[];
  words();
}
