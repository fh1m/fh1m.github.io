/**
 * comma.ai's calibration puzzle, answered. still.json is the real thing: for each of the five marked videos, what each pair of frames voted for (up to
 * 260 of them), comma's own answer and the solver's, every 12th frame, and the score from comma's eval.py. "flip" is the same votes with pitch counted
 * the wrong way up, which is how they were on the first try. Nothing here is modelled.
 */
import { readout, slider } from "./ui";
import { BLUE, INK, DIM, EDGE, board, say, still, ease, pick, id } from "./wrong";
import data from "./still.json";
const RED = "#ff5747", V = data as unknown as { n: number; votes: [number, number][]; mid: [number, number]; truth: ([number, number] | null)[]; mine: [number, number][]; err: number; flip: number }[];

export function mount(el: HTMLElement) {
  let k = 0, right = false, at = 30, turn = -1;   // turn: −1 upside down, 1 the right way up, and it swings between them
  const again = board(el, "Degrees up and across from straight ahead. A cloud of votes, a white ring where the car was really going, and a dot where the solver says", ({ c, w, h, tall, dt }) => {
    turn = still() ? (right ? 1 : -1) : ease(turn, right ? 1 : -1, dt, 6); const v = V[k], i = Math.min(v.mine.length - 1, Math.round(at / 60 * (v.mine.length - 1)));
    const X0 = -3, X1 = tall ? 8.5 : 11, s = Math.min((w - 24) / (X1 - X0), (h - 20) / 9.6), ox = (w - s * (X1 - X0)) / 2 - X0 * s, oy = h * .53, X = (y: number) => ox + y * s, Y = (p: number) => oy - p * s;
    c.strokeStyle = "#ffffff10"; c.lineWidth = 1; c.beginPath(); for (let g = Math.ceil(-ox / s); X(g) < w; g++) { c.moveTo(X(g), 0); c.lineTo(X(g), h); } for (let g = Math.ceil((oy - h) / s); Y(g) > 0; g++) { c.moveTo(0, Y(g)); c.lineTo(w, Y(g)); } c.stroke();
    c.strokeStyle = EDGE; c.lineWidth = 2; c.beginPath(); c.moveTo(0, oy); c.lineTo(w, oy); c.moveTo(ox, 0); c.lineTo(ox, h); c.stroke(); say(c, "straight ahead", tall ? ox + 8 : ox - 8, oy + 16, { at: tall ? "left" : "right", size: 12, fill: DIM }); say(c, "each square is 1°", w - 12, h - 14, { at: "right", size: 12, fill: DIM });
    c.fillStyle = BLUE; c.globalAlpha = .38; for (const [p, y] of v.votes) { c.beginPath(); c.arc(X(y), Y(p * turn), 2.6, 0, 7); c.fill(); } c.globalAlpha = 1;
    c.strokeStyle = "#ffffff75"; c.lineWidth = 1.5; c.beginPath(); let pen = false; for (const q of v.truth) { if (!q) { pen = false; continue; } if (pen) c.lineTo(X(q[1]), Y(q[0])); else c.moveTo(X(q[1]), Y(q[0])); pen = true; } c.stroke();
    const t = v.truth[i], m = v.mine[i]; if (t) { c.strokeStyle = right ? "#ffffff40" : RED; c.lineWidth = 2; c.beginPath(); c.moveTo(X(t[1]), Y(t[0])); c.lineTo(X(m[1]), Y(m[0] * turn)); c.stroke(); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(X(t[1]), Y(t[0]), 11, 0, 7); c.stroke(); }
    c.fillStyle = right ? BLUE : RED; c.strokeStyle = "#04080c"; c.lineWidth = 2; c.beginPath(); c.arc(X(m[1]), Y(m[0] * turn), 6.5, 0, 7); c.fill(); c.stroke();
  }, .56, .92);
  const tell = readout(el), pc = (n: number) => `${n < 1 ? n.toFixed(2) : n < 10 ? n.toFixed(1) : Math.round(n)} %`, words = () => {
    const v = V[k], i = Math.min(v.truth.length - 1, Math.round(at / 60 * (v.mine.length - 1)));
    tell(!right ? `<b>${pc(v.flip)} wrong</b>. Saying “straight ahead” every time scores 100, so ${v.flip > 100 ? "this is worse than not trying" : "this is barely trying"}. Look where the dot is, and look where the ring is.` : `<b>${pc(v.err)} wrong</b>. ${k === 3 ? "The car’s going round corners, and mine hardly moves. This is the bad one." : v.err < 1 ? "The dot’s in the ring. I’d stop there." : "Near enough to steer by."}${v.truth[i] ? "" : " (No ring: the car’s going too slowly to say, and the puzzle doesn’t ask.)"}`); again();
  };
  pick(el, "Which video", V.map((_, i) => `Video ${i + 1}`), (i) => { k = i; words(); });
  pick(el, "Which try", ["First try", "One minus sign later"], (i) => { right = !!i; words(); });
  slider(el, { label: "Into the video", min: 0, max: 60, step: .6, value: at, fmt: (v) => `${Math.round(v)} s`, id: id() }, (v) => { at = v; words(); }); words();
}
