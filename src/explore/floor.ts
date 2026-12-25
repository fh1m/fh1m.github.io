/**
 * A camera pointed at the floor is a speedometer, if you know one number: the height.
 *   pixels per second = v · f / h        reported v = pixels/s · h_believed / f
 * f = 513.94 px (the downward camera at the flow resolution, from the bench runs).
 * Recorded bench slides are server-rendered separately in FlowRecords.astro.
 */
import { C, s, svg, room, set, h, scrub, sentence, readout, reduced, poke } from "./kit";

/** The same scatter every time. */
const spot = (i: number, k: number) => { const v = Math.sin((i + 1) * k) * 43758.5453; return v - Math.floor(v); };

export function mount(root: HTMLElement) {
  const F = 513.94;
  let v = 0.3, hgt = 0.72, err = 0.1;
  const { slots } = sentence(root, `The robot’s doing {v}, {h} above the floor. In the picture the floor slides past at <b class="k-me">{px}</b>. Get the height wrong by {err} and it’ll swear it’s doing <b>{rep}</b>. A minute later it’s <b class="k-failure">{drift}</b> from where it thinks it is.`);
  const W = room(root, 860), H = 230, SC = W < 560 ? 140 : 260; // px per metre
  const el = svg(root, W, H, "Schematic horizontal camera span over a moving, flat floor");
  const floor = s("g", {}, el);
  const dots: { x: number; y: number }[] = Array.from({ length: 140 }, (_, i) => ({ x: spot(i, 12.9898) * W, y: 20 + spot(i, 78.233) * (H - 40) }));
  const ds = dots.map((d) => s("circle", { cx: d.x, cy: d.y, r: 2.2, fill: C.dim }, floor));
  const fp = s("rect", { y: 30, height: H - 60, fill: "none", stroke: C.me, "stroke-width": 2, rx: 4 }, el);
  const span = h("p", { class: "x-out" }, root);
  const arrow = s("path", { fill: "none", stroke: C.measured, "stroke-width": 3 }, el);
  const say = readout(root);

  let offset = 0, last = performance.now(), raf = 0;
  const draw = () => {
    const pxs = (v * F) / hgt;
    const rep = (pxs * hgt * (1 + err)) / F;
    const fpw = (640 / F) * hgt * SC;
    set(fp, { x: (W - fpw) / 2, width: fpw });
    span.textContent = `From up there it can see ${((640 / F) * hgt).toFixed(2)} m of floor, side to side, spread over 640 pixels.`;
    set(arrow, { d: `M${W / 2 - 60} ${H / 2} h${120} m-12 -8 l12 8 l-12 8` });
    slots.px.textContent = `${pxs.toFixed(0)}\u00a0px/s`;
    slots.rep.innerHTML = `<span class="${Math.abs(err) < 0.01 ? "k-measured" : "k-failure"}">${rep.toFixed(2)}\u00a0m/s</span>`;
    slots.drift.textContent = `${Math.abs((rep - v) * 60).toFixed(2)}\u00a0m`;
    say(`You think you’re ${(1 + err).toFixed(2)} times as high as you are. If you’re wrong about how high you are, you’re wrong about your speed by exactly as much. The floor here is flat and nothing’s tilting, which is generous.`);
  };
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    offset = (offset + v * SC * dt) % W;
    dots.forEach((d, i) => ds[i].setAttribute("cx", String((d.x - offset + W * 4) % W)));
    raf = requestAnimationFrame(tick);
  };
  scrub(slots.v, { value: v, min: 0, max: 1.2, step: 0.01, fmt: (x) => `${x.toFixed(2)} m/s`, label: "True speed", tone: "measured" }, (x) => { v = x; draw(); poke(); });
  scrub(slots.h, { value: hgt, min: 0.2, max: 2, step: 0.01, fmt: (x) => `${x.toFixed(2)} m`, label: "Height above the floor", tone: "medium" }, (x) => { hgt = x; draw(); poke(); });
  scrub(slots.err, { value: err, min: -0.3, max: 0.3, step: 0.01, fmt: (x) => `${x >= 0 ? "+" : "−"}${Math.round(Math.abs(x) * 100)}%`, label: "Error in the believed height", tone: "failure" }, (x) => { err = x; draw(); poke(); });
  draw();
  if (!reduced()) {
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } else if (!e.isIntersecting) { cancelAnimationFrame(raf); raf = 0; } }).observe(el);
  }
}
