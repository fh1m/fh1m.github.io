/**
 * A flat port shrinks the field of view. Snell: n_w·sin θ_w = sin θ_a.
 * The air FOV is computed from each camera's real calibration matrix (arati_ws config/calibration).
 * Ranging comparisons live in the article's native table: ray-traced model tests, not pool measurements.
 */
import data from "../data/arati.json";
import { C, s, svg, room, set, scrub, sentence, readout, choice, poke } from "./kit";

const deg = (r: number) => (r * 180) / Math.PI, rad = (d: number) => (d * Math.PI) / 180;
const hfov = (c: { w: number; K: number[][] }) => 2 * deg(Math.atan(c.w / 2 / c.K[0][0]));

export function mount(root: HTMLElement) {
  const cams = [
    { name: "downward camera", fov: hfov(data.calibration.downward) },
    { name: "forward camera", fov: hfov(data.calibration.forward) },
  ];
  let cam = 0, n = 1.333, range = 3, prop = 1.5;
  const { slots } = sentence(root, `The {cam} sees <b>{air}</b> across in air. Put it behind a flat window in something that bends light by {n} (water’s about 1.33) and it sees <b class="k-medium">{water}</b>. At {range}, a gate {prop} wide {fits}.`);
  const W = room(root, 860), small = W < 560, H = 340, PX = small ? 78 : 140, CY = 170, SC = small ? (W - PX - 14) / 4 : 110, far = small ? W - PX : 660;
  const el = svg(root, W, H, "A camera behind a flat port: its field of view in air, dashed, and in water, solid");
  s("rect", { x: PX, y: 20, width: W - PX - 20, height: H - 40, fill: C.medium, opacity: 0.05 }, el);
  s("line", { x1: PX, x2: PX, y1: 30, y2: H - 30, stroke: C.chalk, "stroke-width": 3 }, el);
  s("text", { x: PX - 8, y: 40, "text-anchor": "end", class: "x-lbl" }, el).textContent = "window";
  s("text", { x: PX + 10, y: 40, class: "x-lbl", fill: C.medium }, el).textContent = "water";
  s("rect", { x: PX - 70, y: CY - 22, width: 50, height: 44, rx: 4, fill: "none", stroke: C.dim }, el);
  s("circle", { cx: PX - 20, cy: CY, r: 9, fill: "none", stroke: C.dim }, el);
  const airL = s("path", { fill: "none", stroke: C.dim, "stroke-dasharray": "6 6" }, el);
  const watL = s("path", { fill: C.medium, "fill-opacity": 0.12, stroke: C.medium, "stroke-width": 2.5 }, el);
  const gate = s("line", { stroke: C.estimate, "stroke-width": 5, "stroke-linecap": "round" }, el);
  const gateL = s("text", { class: "x-lbl", fill: C.estimate }, el);
  const say = readout(root);

  const draw = () => {
    const fa = cams[cam].fov / 2;
    const fw = deg(Math.asin(Math.sin(rad(fa)) / n));
    const cone = (half: number, len: number) => { const dx = len, dy = Math.tan(rad(half)) * len; return `M${PX - 20} ${CY} L${PX - 20 + dx} ${CY - dy} M${PX - 20} ${CY} L${PX - 20 + dx} ${CY + dy}`; };
    set(airL, { d: cone(fa, Math.min(far, 140 / Math.tan(rad(fa)))) });
    const len = Math.min(far, 130 / Math.tan(rad(fw))), dy = Math.tan(rad(fw)) * len; // stay inside the frame
    set(watL, { d: `M${PX - 20} ${CY} L${PX - 20 + len} ${CY - dy} L${PX - 20 + len} ${CY + dy} Z` });
    const gx = PX - 20 + range * SC, half = (prop / 2) * SC; // one scale for both axes, so the cone and the gate agree
    const visHalf = Math.tan(rad(fw)) * range;
    set(gate, { x1: Math.min(gx, W - 30), x2: Math.min(gx, W - 30), y1: CY - half, y2: CY + half });
    const room4 = gx < W - 100; set(gateL, { x: room4 ? gx + 10 : W - 30, y: room4 ? CY + 5 : Math.max(16, CY - half - 10), "text-anchor": room4 ? "start" : "end" }); gateL.textContent = `gate ${prop.toFixed(1)} m`;
    const fits = prop / 2 <= visHalf;
    slots.cam.textContent = cams[cam].name;
    slots.air.textContent = `${cams[cam].fov.toFixed(1)}°`;
    slots.water.textContent = `${(2 * fw).toFixed(1)}°`;
    slots.fits.innerHTML = fits ? `<b class="k-measured">fits, with ${(2 * visHalf - prop).toFixed(2)} m to spare</b>` : `<b class="k-failure">doesn’t fit. It sees only ${(2 * visHalf).toFixed(2)} m of it</b>`;
    const calibration = cam === 0 ? data.calibration.downward : data.calibration.forward;
    say(`How wide a strip it sees, compared with air: <b>${Math.round((Math.tan(rad(fw)) / Math.tan(rad(fa))) * 100)}%</b> from the same distance. The air one’s measured. The water one’s worked out.`);
  };
  scrub(slots.n, { value: n, min: 1, max: 1.4, step: 0.001, fmt: (v) => v.toFixed(3), label: "Refractive index of the medium", tone: "medium" }, (v) => { n = v; draw(); poke(); });
  scrub(slots.range, { value: range, min: 0.5, max: 4, step: 0.1, fmt: (v) => `${v.toFixed(1)} m`, label: "Range to the gate", tone: "estimate" }, (v) => { range = v; draw(); poke(); });
  scrub(slots.prop, { value: prop, min: 0.3, max: 3, step: 0.1, fmt: (v) => `${v.toFixed(1)} m`, label: "Gate width", tone: "estimate" }, (v) => { prop = v; draw(); poke(); });
  choice(root, "Camera", cams.map((c, i) => ({ label: i === 0 ? "The one looking down" : "The one looking ahead", on: () => { cam = i; draw(); } })), 0);
  draw();
}
