/** Rupsha's chassis as planned: one driven rear axle, front wheels that steer on their own pivots at their own angles, a camera pitched up at the marker, GPS and two computers. The real one is still being built. */
import * as THREE from "three";
import { Build, Paint, box, damp, group, plate, rod, rounded, turned, wire, type Machine, breathe } from "./kit";

const L = 1.9, W = 1.5, R = .44;
export async function rupsha(paint: Paint): Promise<Machine> {
  const root = group(), body = group(root), muscle = group(root), brain = group(root), eye = group(root), G = paint.get("graphite"), I = paint.get("ivory"), S = paint.get("steel"), b = new Build();
  const deck = rounded(2.66, 1.02, .16); for (const [x, y, w, h] of [[-.62, 0, .5, .2], [.16, 0, .36, .16]]) { const q = new THREE.Path(); q.moveTo(x - w / 2, y - h / 2); q.lineTo(x - w / 2, y + h / 2); q.lineTo(x + w / 2, y + h / 2); q.lineTo(x + w / 2, y - h / 2); q.closePath(); deck.holes.push(q); }
  b.add(plate(deck, .07), I, { p: [0, .5, 0] }).add(plate(rounded(1.7, .92, .14), .06), G, { p: [-.24, 1.0, 0] }); for (const [x, z] of [[-1.0, -.38], [-1.0, .38], [.5, -.38], [.5, .38]]) b.add(rod(.04, .44, 6), S, { p: [x, .79, z] }).add(rod(.06, .03, 6), S, { p: [x, 1.075, z] });
  b.add(turned([[0, -.52], [.05, -.52], [.05, .52], [0, .52]], 20), S, { p: [1.38, .5, 0], r: [Math.PI / 2, 0, 0] }).add(box(.08, .16, .8, .03), G, { p: [1.36, .52, 0] }); b.into(body);
  // Drive: motor, gear case, one axle. Steering: a servo, a rack and two pivots.
  const MG = paint.get("graphite", "muscle"), MS = paint.get("steel", "muscle"), Y = paint.get("signal", "muscle"), T = paint.get("rubber", "muscle"), m = new Build();
  m.add(rod(.17, .62, 40), MS, { p: [-.42, .42, 0], r: [0, 0, Math.PI / 2] }).add(rod(.175, .12, 40), Y, { p: [-.14, .42, 0], r: [0, 0, Math.PI / 2] }).add(box(.34, .36, .3, .06), MG, { p: [-L / 2, R, 0] }).add(rod(.06, W - .2, 24), MS, { p: [-L / 2, R, 0], r: [Math.PI / 2, 0, 0] }).add(box(.34, .3, .2, .03), Y, { p: [.56, .38, 0] });
  for (const z of [-1, 1]) m.add(box(.5, .05, .06, .015), MG, { p: [L / 2 - .2, R - .1, z * .32], r: [0, z * .5, 0] }).add(rod(.05, .3, 20), MS, { p: [L / 2, R, z * (W / 2 - .2)] }); m.into(muscle);
  await breathe();
  const rack = group(muscle, [L / 2 - .3, R - .02, 0]); new Build().add(rod(.026, W - .5, 14), MS, { r: [Math.PI / 2, 0, 0] }).into(rack);
  const tyre = turned([[.3, -.16], [R - .04, -.18], [R, -.12], [R, .12], [R - .04, .18], [.3, .16], [.3, -.16]], 60, .02), rim = turned([[.31, -.14], [.31, .1], [.26, .1], [.24, .02], [.1, .02], [.09, .12], [0, .12]], 48), hub = new Build();
  const wheel = (x: number, s: number) => { const st = group(muscle, [x, R, s * W / 2]), w = group(st), face = s > 0 ? Math.PI / 2 : -Math.PI / 2; hub.add(tyre, T, { r: [face, 0, 0] }).add(rim, paint.get("ivory", "muscle"), { r: [face, 0, 0] });
    for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; for (const k of [-1, 1]) hub.add(box(.05, .06, .15, .01, 1), T, { p: [Math.cos(a + k * .07) * R, Math.sin(a + k * .07) * R, k * .085], r: [0, k * .3, a] }); } for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; hub.add(box(.16, .06, .05, .012), Y, { p: [Math.cos(a) * .17, Math.sin(a) * .17, s * .06], r: [0, 0, a] }); } hub.into(w); return { st, w }; };
  const rear = [wheel(-L / 2, -1), wheel(-L / 2, 1)], front = [wheel(L / 2, -1), wheel(L / 2, 1)];
  await breathe();
  const c = new Build(), BB = paint.get("board", "brain"), K = paint.get("graphite", "brain"), BS = paint.get("steel", "brain");
  c.add(box(.85, .05, .56, .012), BB, { p: [-.5, 1.16, 0] }).add(box(.2, .07, .2, .01), BS, { p: [-.46, 1.21, .04] }); for (const z of [-.18, .02, .2]) c.add(box(.2, .17, .16, .01), BS, { p: [-.86, 1.26, z] }); c.add(box(.6, .07, .05, .006), K, { p: [-.44, 1.21, -.24] }).add(box(.5, .05, .42, .012), BB, { p: [.3, 1.16, 0] }).add(box(.2, .06, .26, .01), BS, { p: [.34, 1.21, 0] }).add(wire([[-.1, 1.2, .26], [.0, 1.38, .4], [.14, 1.34, .36], [.18, 1.2, .2]], .022), paint.get("signal", "brain")).into(brain);
  const e = new Build(), EG = paint.get("graphite", "eye"), EI = paint.get("ivory", "eye"), ES = paint.get("steel", "eye"); e.add(rod(.05, .62, 20), ES, { p: [.98, .86, 0] }).add(rod(.035, .9, 16), ES, { p: [-1.12, 1.3, -.3] }).add(turned([[.2, 0], [.22, .03], [.2, .1], [.06, .14], [0, .14]], 48), EI, { p: [-1.12, 1.74, -.3] }).into(eye);
  const cam = group(eye, [.98, 1.26, 0]); cam.rotation.z = 17 * Math.PI / 180; e.add(box(.2, .24, .44, .05), EI).add(turned([[.12, 0], [.12, .12], [.09, .12], [.08, .08], [0, .08]], 40), EG, { p: [.09, 0, 0], r: [0, 0, -Math.PI / 2] }).add(new THREE.SphereGeometry(.078, 28, 14, 0, 6.3, 0, 1.1), paint.get("lens", "eye"), { p: [.135, 0, 0], r: [0, 0, -Math.PI / 2] }).into(cam);
  let spin = 0, v = 0, steer = 0, roll = 0, bob = 0, vb = 0;
  return {
    root, paint, tall: 1.95, foot: [3.5, 2.6],
    parts: [{ g: body, job: "body", to: [0, 0, 0] }, { g: muscle, job: "muscle", to: [0, 0, 0] }, { g: brain, job: "brain", to: [-.1, .8, 0] }, { g: eye, job: "eye", to: [.3, .55, 0] }],
    move({ x, y, t, dt }) {
      v = damp(v, y * 8, 4, dt); steer = damp(steer, -x * .52, 8, dt); spin -= v * dt;
      // Ackermann: both front wheels aim at the same turning centre, so the inner one turns further.
      const r = Math.abs(steer) < .004 ? 1e6 : L / Math.tan(steer); front.forEach((f, i) => { const z = i ? 1 : -1; f.st.rotation.y = Math.atan(L / (r + z * W / 2)); f.w.rotation.z = spin * (1 + z * W / 2 / r * .6); }); rear.forEach((f, i) => { f.w.rotation.z = spin * (1 + (i ? 1 : -1) * W / 2 / r * .6); }); rack.position.z = -steer * .16;
      roll = damp(roll, -steer * v * .018, 5, dt); vb += (-bob * 140 - vb * 10) * dt; bob += vb * dt; body.rotation.x = brain.rotation.x = roll; root.position.y = Math.max(-.02, bob) + Math.abs(Math.sin(t * 15)) * .004 * Math.min(1, Math.abs(v)); cam.rotation.y = -steer * .3;
    },
    press() { vb = 2.6; }, key(k) { if (k === "bump") vb = 3; },
  };
}
