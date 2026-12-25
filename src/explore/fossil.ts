/**
 * An idealised four-buffer host queue, based on the recorded camera-path test.
 * Later frames are unavailable to that full host queue; the model does not establish
 * what the physical sensor exposed. The measured values remain separate from its
 * zero-initial-age frame lattice and ideal reader scheduling.
 */
import data from "../data/arati.json";
import { C, s, svg, room, h, scrub, sentence, readout, choice, poke } from "./kit";

export function mount(root: HTMLElement) {
  const meas = data.prose.frameAge;
  let stall = 400, fps = 60, pol = 0;
  const N = 4;
  const { slots } = sentence(root, `The robot takes picture 31, then gets busy for {stall}. The camera carries on at {fps}. When it comes back it uses plan {policy}.`);
  const W = room(root, 860), H = 250, L = W < 560 ? 6 : 30, R = W - (W < 560 ? 6 : 20);
  h("p", { class: "x-out" }, root, "Top row: the four it kept. Bottom row: everything it threw away. The dashed line is when the robot comes back.");
  const el = svg(root, W, H, "Ideal host-buffer timeline: retained frames above, unavailable frames below, and a marker for the frame selected by the read policy");
  const g = s("g", {}, el);
  const say = readout(root);
  const pols = [
    { k: "A", name: "Just ask for one", what: "takes the oldest picture in the boxes" },
    { k: "B", name: "Empty the queue, take the last", what: "takes the newest one it kept, which isn’t the newest there was" },
    { k: "C", name: "Empty it, then wait", what: "waits for a brand new one, and everything else waits too" },
    { k: "D", name: "Somebody always emptying it", what: "has a helper who never looks away. This one’s never late, and real ones sometimes are" },
  ];

  const draw = () => {
    g.replaceChildren();
    const dt = 1000 / fps, tEnd = stall + dt * 3;
    const x = (t: number) => L + (t / tEnd) * (R - L);
    // stall band
    s("rect", { x: x(0), y: 30, width: x(stall) - x(0), height: 130, fill: C.me, opacity: 0.07 }, g);
    s("line", { x1: x(stall), x2: x(stall), y1: 30, y2: 200, stroke: C.me, "stroke-dasharray": "4 4" }, g);
    const frames = Math.floor(tEnd / dt), bar = Math.min(6, Math.max(1.5, (x(dt) - x(0)) * 0.6));
    let kept = 0;
    let firstT = 0, lastT = 0;
    for (let i = 1; i <= frames; i++) {
      const t = i * dt;
      const during = t < stall;
      let state: "kept" | "dropped" | "after" = "after";
      if (during) { if (pol === 3 || kept < N) { state = "kept"; kept++; if (kept === 1) firstT = t; lastT = t; } else state = "dropped"; }
      const col = state === "kept" ? C.medium : state === "dropped" ? C.failure : C.dim;
      const yy = state === "dropped" ? 120 : 70;
      s("rect", { x: x(t) - bar / 2, y: yy, width: bar, height: 36, rx: 1.5, fill: col, opacity: state === "dropped" ? 0.35 : 0.9 }, g);
    }
    // which frame gets used, and its age
    let usedT: number, age: number, blocked = 0;
    if (pol === 3) { usedT = Math.floor(stall / dt) * dt; age = stall - usedT; }
    else if (pol === 2 || kept === 0) { usedT = Math.ceil(stall / dt) * dt; blocked = Math.max(0, usedT - stall); age = 0; }
    else { usedT = pol === 0 ? firstT : lastT; age = stall - usedT; }
    const consumedAt = stall + blocked;
    s("circle", { cx: x(usedT), cy: 225, r: 7, fill: C.failure }, g);
    s("line", { x1: x(usedT), x2: x(consumedAt), y1: 225, y2: 225, stroke: C.failure, "stroke-width": 3 }, g);
    const p = pols[pol];
    const m = meas.policies[pol];
    const exact = Math.round(stall) === 400 && fps === 60;
    const usedSequence = 31 + Math.round(usedT / dt);
    say(`Plan ${p.k} ${p.what}. It gets picture <b>${usedSequence}</b>${usedSequence === 31 ? " again" : ""}: <b><output aria-label="Model frame age" aria-live="off">${age.toFixed(0)} ms</output></b> old, after waiting <b><output aria-label="Model blocking wait" aria-live="off">${blocked.toFixed(0)} ms</output></b>. ${exact ? `On a real camera, ten goes: <b class="k-measured">${m.ageMs} ms</b> old, after waiting <b>${m.blockedMs} ms</b>.` : "Put it back to 400 ms and 60 fps and I’ll tell you what a real camera did."}`);
  };
  scrub(slots.stall, { value: stall, min: 20, max: 800, step: 10, fmt: (v) => `${v.toFixed(0)} ms`, label: "How long the consumer is busy", tone: "me" }, (v) => { stall = v; draw(); poke(); });
  scrub(slots.fps, { value: fps, min: 15, max: 120, step: 5, fmt: (v) => `${v.toFixed(0)} fps`, label: "Camera frame rate", tone: "medium" }, (v) => { fps = v; draw(); poke(); });
  const polSpan = slots.policy;
  const setPol = (i: number) => { pol = i; polSpan.innerHTML = `<b class="k-me">${pols[i].k}</b>`; draw(); };
  choice(root, "Read policy", pols.map((p, i) => ({ label: `${p.k}. ${p.name}`, on: () => setPol(i) })), 0);
  setPol(0);
  h("p", { class: "bench-note" }, root, "An ideal camera with four boxes. The real one is a little less tidy, and those numbers are in the bars below.");
}
