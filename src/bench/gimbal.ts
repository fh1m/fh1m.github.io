/** The thrust-vector gimbal, as an illustration: a motor tube in two nested rings, one servo per axis. No drawing of the lab's mount survives, so this shows how it works and not what it looked like. */
import * as THREE from "three";
import { Build, Dashes, Paint, box, damp, group, rod, turned, wire, type Machine, breathe } from "./kit";

export async function gimbal(paint: Paint): Promise<Machine> {
  const root = group(), body = group(root), muscle = group(root), brain = group(root), eye = group(root);
  const I = paint.get("ivory"), G = paint.get("graphite"), S = paint.get("steel"), b = new Build(), H = 1.34;
  // Stand: a heavy foot and two uprights that carry the outer ring.
  b.add(turned([[1.2, 0], [1.24, .04], [1.24, .1], [1.14, .15], [0, .15]], 96), G);
  for (const s of [-1, 1]) { b.add(box(.3, 1.34, .1, .03), I, { p: [0, .8, s * 1.14] }).add(rod(.17, .14, 40), I, { p: [0, H, s * 1.14], r: [Math.PI / 2, 0, 0] }).add(rod(.06, .24, 24), S, { p: [0, H, s * 1.13], r: [Math.PI / 2, 0, 0] }); for (const x of [-.09, .09]) b.add(rod(.024, .02, 12), S, { p: [x, .3, s * 1.2], r: [Math.PI / 2, 0, 0] }); }
  b.into(body);
  const MI = paint.get("ivory", "muscle"), MG = paint.get("graphite", "muscle"), MS = paint.get("steel", "muscle"), Y = paint.get("signal", "muscle");
  const ring = (r: number, w: number, h: number) => turned([[r - w, -h / 2], [r, -h / 2], [r, h / 2], [r - w, h / 2], [r - w, -h / 2]], 96, .014);
  const outer = group(muscle, [0, H, 0]), inner = group(outer), m = new Build();
  m.add(ring(.98, .1, .2), MI).add(rod(.05, .2, 24), MS, { p: [.9, 0, 0], r: [0, 0, Math.PI / 2] }).add(rod(.05, .2, 24), MS, { p: [-.9, 0, 0], r: [0, 0, Math.PI / 2] }).add(box(.34, .3, .2, .03), Y, { p: [-1.1, .0, .0] }).add(rod(.1, .06, 32), MG, { p: [-1.1, .18, 0] }).into(outer);
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; if (Math.abs(Math.cos(a)) > .95) continue; m.add(box(.03, .01, .012, .003, 1), MG, { p: [Math.cos(a) * .93, .102, Math.sin(a) * .93], r: [0, -a, 0] }); } m.into(outer);
  m.add(ring(.72, .09, .18), Y);
  await breathe();
  // Motor: case, retaining rings, nozzle.
  m.add(turned([[0, 1.02], [.3, 1.02], [.36, .98], [.36, -.42], [.3, -.48], [0, -.48]], 72), MI).add(ring(.4, .05, .1), MS, { p: [0, .78, 0] }).add(ring(.4, .05, .1), MS, { p: [0, -.3, 0] }).add(turned([[.2, -.46], [.13, -.6], [.16, -.7], [.3, -.96], [.32, -.96], [.19, -.68], [.17, -.6], [.24, -.46]], 72, .006), MG);
  for (const a of [0, 1, 2, 3]) { const q = a * Math.PI / 2 + Math.PI / 4; m.add(box(.34, .06, .05, .01), MS, { p: [Math.cos(q) * .5, 0, Math.sin(q) * .5], r: [0, -q, 0] }); }
  for (let i = 0; i < 6; i++) { const q = i / 6 * Math.PI * 2; m.add(rod(.022, .03, 10), MG, { p: [Math.cos(q) * .22, 1.03, Math.sin(q) * .22] }); } m.into(inner);
  // The outer axis has its servo on the upright, with a horn and a push rod that really follow.
  const fixed = new Build(); fixed.add(box(.36, .3, .22, .03), Y, { p: [.42, .86, 1.12] }).add(rod(.09, .05, 32), MG, { p: [.42, .9, 1.25], r: [Math.PI / 2, 0, 0] }).into(muscle);
  const horn = group(muscle, [.42, .9, 1.29]); new Build().add(box(.34, .07, .04, .015), MI, { p: [.12, 0, 0] }).into(horn); const link = group(muscle); new Build().add(rod(.018, 1, 12), MS).into(link);
  const c = new Build(), BB = paint.get("board", "brain"), K = paint.get("graphite", "brain"), BS = paint.get("steel", "brain");
  c.add(box(.62, .05, .46, .012), BB, { p: [-.62, .22, .62] }).add(box(.18, .06, .18, .01), K, { p: [-.62, .27, .6] }).add(box(.14, .1, .16, .01), BS, { p: [-.86, .28, .62] }); for (const z of [.44, .8]) c.add(box(.46, .08, .05, .008), K, { p: [-.6, .27, z] });
  c.add(wire([[-.4, .28, .8], [-.1, .2, 1.0], [.2, .3, 1.24], [.36, .72, 1.18]], .02), paint.get("signal", "brain")).add(wire([[-.7, .28, .44], [-1.1, .3, .4], [-1.42, .8, .2], [-1.24, 1.3, .06]], .02), paint.get("ivory", "brain")).into(brain);
  const e = new Build(), nose = group(eye, [0, H, 0]); e.add(box(.3, .06, .3, .012), paint.get("board", "eye"), { p: [0, 1.09, 0] }).add(box(.11, .05, .11, .008), paint.get("graphite", "eye"), { p: [0, 1.14, 0] }).add(box(.04, .06, .2, .006), paint.get("steel", "eye"), { p: [-.11, 1.14, 0] }).into(nose);
  const jets = new Dashes(paint.get("signal", "muscle"), 46); inner.add(jets.mesh);
  const from = new THREE.Vector3(0, -.98, 0), dir = new THREE.Vector3(0, -1, 0), A = new THREE.Vector3(), B = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  let ax = 0, ay = 0, vx = 0, vy = 0, kick = 0, burn = 0;
  return {
    root, paint, tall: 2.5, foot: [3.2, 3.2],
    parts: [{ g: body, job: "body", to: [0, 0, 0] }, { g: muscle, job: "muscle", to: [0, .55, 0] }, { g: brain, job: "brain", to: [-.55, .5, .35] }, { g: eye, job: "eye", to: [0, .85, 0], when: ["eye", "muscle"] }],
    move({ x, y, t, dt, still }) {
      // A small spring on each axis: it overshoots, then settles, like a loop that has just about been tuned.
      kick = damp(kick, 0, 1.4, dt); const gx = -x * .34 + kick * Math.sin(t * 9) * .3, gy = y * .3 + kick * Math.cos(t * 7.3) * .26;
      vx += ((gx - ax) * 90 - vx * 9) * dt; ax += vx * dt; vy += ((gy - ay) * 90 - vy * 9) * dt; ay += vy * dt; outer.rotation.z = ax; inner.rotation.x = ay;
      nose.rotation.set(0, 0, ax); nose.rotation.order = "ZXY"; nose.rotation.x = ay; horn.rotation.z = -ax * 1.4 + .2;
      A.set(.42 + Math.cos(horn.rotation.z) * .28, .9 + Math.sin(horn.rotation.z) * .28, 1.29); B.set(.62 * Math.cos(ax), H + .62 * Math.sin(ax), 1.02); link.position.copy(A).add(B).multiplyScalar(.5); link.scale.y = A.distanceTo(B); link.quaternion.setFromUnitVectors(up, B.sub(A).normalize());
      burn = damp(burn, still ? 0 : .35 + Math.min(1, Math.hypot(x, y)) * .65, 4, dt); jets.begin(); for (let i = 0; i < 40; i++) { const q = (t * 1.9 + i * .618) % 1, w = i * 2.4; jets.put(from, dir, q * .5 * burn, Math.cos(w) * .12 * (1 - q * .5), Math.sin(w) * .12 * (1 - q * .5), (1 - q) * burn * 1.1); } jets.end();
    },
    press() { kick = 1; }, key(k) { if (k === "wind") kick = 1; if (k === "gust") { vx += 5; vy -= 4; } },
  };
}
