/** Two scenes about work that looks done. Both are drawings; the counts and the two file names are from the notes. */
import { readout, buttons } from "./ui";
import { BLUE, INK, DIM, EDGE, still, board, say, box, ease, pick } from "./wrong";
const RED = "#ff5747", AMBER = "#ffb340";

/** Eight slots that always report, whether or not a motor is there, and two checks reading the same eight zeros. */
export function motors(el: HTMLElement) {
  const inn = Array<boolean>(8).fill(true), lift = Array<number>(8).fill(0), turn = Array<number>(8).fill(0); let check = 0, spin = false, clock = 0;
  const left = () => inn.filter(Boolean).length, gone = () => 8 - left();
  const lamp = (): [string, string] => check === 0 ? ["All fine", BLUE] : !spin ? ["I don’t know", AMBER] : gone() ? [`${gone()} not there`, RED] : ["All eight turning", BLUE];
  const again = board(el, "Eight motor slots on a board, the messages they send, and what the health check makes of them", ({ c, w, h, tall, dt }) => {
    clock += still() ? 0 : dt; const n = tall ? 4 : 8, bw = w - 24, cw = bw / n, r = Math.min(cw * .3, tall ? h * .085 : h * .15), rows = 8 / n, top = tall ? h * .17 : h * .3, step = h * .29, bus = tall ? h * .72 : h * .66;
    for (let i = 0; i < 8; i++) {
      const row = Math.floor(i / n), x = 12 + cw * (i % n + .5), y = top + row * step, here = inn[i]; lift[i] = still() ? (here ? 0 : 1) : ease(lift[i], here ? 0 : 1, dt, 6); if (spin && here && !still()) turn[i] += dt * 9;
      c.strokeStyle = EDGE; c.lineWidth = 2; c.setLineDash([3, 5]); c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.setLineDash([]);
      if (lift[i] < .98) { c.globalAlpha = 1 - lift[i]; c.save(); c.translate(x, y - lift[i] * r * 1.6); c.rotate(turn[i] + i * .5); for (let b = 0; b < 3; b++) { c.rotate((Math.PI * 2) / 3); c.beginPath(); c.moveTo(0, -r * .12); c.bezierCurveTo(r * .35, -r * .55, r * .95, -r * .5, r * .9, 0); c.bezierCurveTo(r * .8, r * .22, r * .4, r * .16, 0, r * .12); c.fillStyle = b ? "#c5d3df" : INK; c.fill(); } c.beginPath(); c.arc(0, 0, r * .24, 0, 7); c.fillStyle = "#31475b"; c.fill(); c.restore(); c.globalAlpha = 1; }
      const v = spin && here ? "spinning" : "0"; say(c, v, x, y + r + 20, { at: "center", size: 13, fill: v === "0" ? DIM : INK });
      const f = still() ? .5 : (clock * .55 + i * .125) % 1, y0 = y + r + 39; if (row === rows - 1 || rows === 1) { const Y = y0 + (bus - y0) * f; if (Y < bus) box(c, x - 7, Y - 4, 14, 9, 2, "#6e8ba4"); }
    }
    box(c, 12, bus, bw, tall ? 30 : 34, 6, "#101c28", EDGE); say(c, tall ? "Eight messages. They always arrive." : "The board: eight slots, so eight messages, every time", w / 2, bus + (tall ? 16 : 18), { at: "center", size: 13, fill: DIM });
    const [words, col] = lamp(), W = Math.min(bw, 230), Y = bus + (tall ? 42 : 48), H = Math.min(34, h - Y - 6); box(c, w / 2 - W / 2, Y, W, H, 7, col); say(c, words, w / 2, Y + H / 2 + 1, { at: "center", fill: col === BLUE ? "#fff" : "#0b0f14" });
  }, .42, .96);
  const tell = readout(el), words = () => {
    pull.disabled = !left(); back.disabled = !gone(); go.textContent = spin ? "Stop them" : "Tell them to spin";
    tell(check === 0 ? (left() === 8 ? "Eight messages, so eight healthy motors. Now take one away." : left() ? `${gone() === 1 ? "One’s" : `${gone()} are`} gone. Eight messages arrived. <b>All fine!</b>` : "There are no motors. <b>All fine!</b> That was my bench: 958 messages, and nothing plugged in.")
      : !spin ? "Everything says zero. That’s stopped, or missing, and you can’t tell which by looking. <b>So it says so.</b>" : gone() ? `You told eight to spin, and ${gone() === 8 ? "none of them did" : `${gone()} still ${gone() === 1 ? "says" : "say"} zero`}. <b>Now you know.</b>` : "You asked them to do something, and they did. That’s a check.");
    again();
  };
  pick(el, "What the check asks", ["Did the messages arrive?", "Did it do what I said?"], (i) => { check = i; words(); });
  const [pull, back, go] = buttons(el, [{ label: "Pull a motor out", on: () => { const i = [5, 2, 7, 0, 3, 6, 1, 4].find((k) => inn[k]); if (i !== undefined) inn[i] = false; words(); } }, { label: "Put them back", on: () => { inn.fill(true); words(); } }, { label: "Tell them to spin", on: () => { spin = !spin; words(); } }]);
  words();
}

/** One command, two start-up files, and a feature that only the other file knows about. */
export function wired(el: HTMLElement) {
  const PARTS = ["perception", "control", "estimation", "loop closure"]; let file = 0, plugged = false, run = 0, going = false, sure = 0, lit = [0, 0, 0, 0];
  const reach = (i: number) => (i < 3 ? true : file === 1 || plugged);
  const again = board(el, "A start command, the start-up file it opens, and which parts of the robot that file reaches", ({ c, w, h, tall, dt }) => {
    if (going) { run = still() ? 1 : Math.min(1, run + dt * .75); if (run === 1) { going = false; words(); } }
    const bh = tall ? 34 : 36, A = tall ? { x: 10, y: 14, w: w - 20 } : { x: 12, y: h / 2 - bh / 2, w: w * .2 }, F = tall ? { x: 10, y: 82, w: w - 20 } : { x: w * .31, y: h / 2 - bh / 2, w: w * .27 }, pw = tall ? w * .62 : w * .24, px = tall ? w - 10 - pw : w - 12 - pw, py = (i: number) => tall ? 156 + i * ((h - 156 - 8) / 4) : 14 + i * ((h - 28 - bh) / 3);
    const wire = (P: [number, number][], from: number, to: number, on: boolean) => { const len = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), all = len.reduce((a, b) => a + b, 0), f = Math.max(0, Math.min(1, (run - from) / (to - from))); const line = (k: number, col: string, lw: number) => { let d = all * k; c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(...P[0]); for (let i = 0; i < len.length && d > 0; i++) { const g = Math.min(1, d / len[i]); c.lineTo(P[i][0] + (P[i + 1][0] - P[i][0]) * g, P[i][1] + (P[i + 1][1] - P[i][1]) * g); d -= len[i]; } c.stroke(); }; if (on) { line(1, "#33495d", 2); if (f > 0) line(f, BLUE, 4); } };
    const node = (x: number, y: number, W: number, name: string, k: number, dead = false) => { box(c, x, y, W, bh, 6, "#0e1823", dead ? RED : EDGE); if (k > .01) { c.globalAlpha = k; box(c, x, y, W, bh, 6, BLUE); c.globalAlpha = 1; } say(c, name, x + 12, y + bh / 2 + 1, { size: 14, fill: k > .5 ? "#fff" : INK }); };
    if (tall) wire([[w / 2, A.y + bh], [w / 2, F.y]], 0, .3, true); else wire([[A.x + A.w, h / 2], [F.x, h / 2]], 0, .3, true);
    PARTS.forEach((_, i) => { const y = py(i) + bh / 2; wire(tall ? [[30, F.y + bh], [30, y], [px, y]] : [[F.x + F.w, h / 2], [F.x + F.w + (px - F.x - F.w) / 2, h / 2], [F.x + F.w + (px - F.x - F.w) / 2, y], [px, y]], .35, .9, reach(i)); });
    node(A.x, A.y, A.w, "you press go", run > 0 ? 1 : 0); node(F.x, F.y, F.w, file ? "vision_pi.launch.py" : "vision.launch.py", run > .3 ? 1 : 0);
    PARTS.forEach((p, i) => { lit[i] = still() ? +(run === 1 && reach(i)) : ease(lit[i], run > .88 && reach(i) ? 1 : 0, dt, 9); node(px, py(i), pw, p, lit[i], i === 3 && run === 1 && !reach(3)); });
  }, .36, 1.22);
  const tell = readout(el), start = () => { run = 0; going = false; lit = [0, 0, 0, 0]; }, words = () => {
    plug.disabled = file === 1 || plugged;
    tell(run === 1 ? (reach(3) ? (file ? "There it is! In the file nobody was told to use." : "One more line in the file, and <b>it runs</b>.") : "The robot’s up. Everything’s blue but one, and <b>nothing told you</b>.") : sure === 1 ? "Yes. Here’s the file. It’s good code." : sure === 2 ? "Yes. All green.." : "Have we got loop closure? Ask, or press go and look."); again();
  };
  pick(el, "Which start-up file?", ["The one in the instructions", "The other one"], (i) => { file = i; sure = 0; start(); words(); });
  const [, , , plug] = buttons(el, [{ label: "Is it written?", on: () => { sure = 1; start(); words(); } }, { label: "Do its tests pass?", on: () => { sure = 2; start(); words(); } }, { label: "Press go", on: () => { start(); going = true; sure = 0; tell("Starting…"); again(); } }, { label: "Plug it in", on: () => { plugged = true; sure = 0; start(); words(); } }]);
  words();
}
