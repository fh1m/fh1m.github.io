/** Durbin, drawn from its wiring: two global-shutter cameras, one small board, one motion sensor. The housing here is an illustration. */
import * as THREE from "three";
import { Build, Paint, box, damp, group, rod, turned, wire, type Machine } from "./kit";

export function durbin(paint: Paint): Machine {
  const root = group(), body = group(root), headB = group(root, [0, 1.5, 0]), eye = group(headB), brain = group(headB), muscle = group(headB), I = paint.get("ivory"), G = paint.get("graphite"), S = paint.get("steel");
  const b = new Build(); b.add(turned([[.62, 0], [.62, .07], [.12, .11], [.09, .16], [.075, 1.16], [.13, 1.2], [.13, 1.3], [0, 1.3]], 56), G).add(rod(.16, .12, 40), S, { p: [0, 1.32, 0] }).into(body);
  const bar = group(headB); b.add(box(.16, .16, 2.5, .05), G, { p: [-.12, 0, 0] }).add(rod(.1, .2, 32), S, { p: [-.1, -.12, 0] }); for (const z of [-1.12, -.86, .86, 1.12]) b.add(rod(.03, .02, 6), S, { p: [-.03, 0, z], r: [0, 0, Math.PI / 2] }); b.into(bar);
  const lids: THREE.Group[] = [], cams: THREE.Group[] = [];
  for (const z of [-.86, .86]) {
    const c = group(eye, [.04, .1, z]); cams.push(c); const e = new Build(), EI = paint.get("ivory", "eye"), EG = paint.get("graphite", "eye"), ES = paint.get("steel", "eye");
    e.add(box(.36, .66, .66, .07, 4), EI).add(turned([[.29, 0], [.29, .1], [.25, .12], [.25, .3], [.27, .32], [.27, .44], [.2, .44], [.17, .34], [0, .34]], 64), EG, { p: [.17, 0, 0], r: [0, 0, -Math.PI / 2] }).add(turned([[.255, .19], [.262, .19], [.262, .23], [.255, .23]], 64, .002), ES, { p: [.17, 0, 0], r: [0, 0, -Math.PI / 2] }).add(new THREE.SphereGeometry(.19, 40, 20, 0, Math.PI * 2, 0, 1.15), paint.get("lens", "eye"), { p: [.43, 0, 0], r: [0, 0, -Math.PI / 2] });
    for (const [y, q] of [[.26, .26], [-.26, .26], [.26, -.26], [-.26, -.26]]) e.add(rod(.026, .02, 6), ES, { p: [.185, y, q], r: [0, 0, Math.PI / 2] }); e.into(c);
    // Eyelid: a blue shell that closes over the lens. The real shutters are electronic and far less charming.
    const l = group(c, [.4, 0, 0]); new Build().add(new THREE.SphereGeometry(.285, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), paint.get("signal", "muscle")).into(l); (l.children[0] as THREE.Mesh).material = paint.get("signal", "muscle"); lids.push(l);
  }
  const c = new Build(), BB = paint.get("board", "brain"), K = paint.get("graphite", "brain"), BS = paint.get("steel", "brain"), V = paint.get("ivory", "brain");
  c.add(box(.06, .34, .46, .02), BB, { p: [.0, .14, -.16] }).add(box(.05, .2, .2, .015), BS, { p: [.05, .16, -.18] }).add(box(.06, .3, .3, .02), V, { p: [0, .12, .26] }).add(box(.05, .12, .12, .012), K, { p: [.045, .12, .26] }).into(brain);
  const Y = paint.get("signal", "muscle"); c.add(wire([[.03, -.02, -.12], [.1, -.22, -.3], [.02, -.26, -.62], [0, -.2, -.8]], .024), Y).add(wire([[.03, -.02, -.12], [.12, -.26, .1], [.02, -.28, .6], [0, -.2, .8]], .024), Y).into(muscle);
  // The pulse that fires both shutters: two beads leave the board together and arrive together.
  const beads = [-1, 1].map((k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 12), new THREE.MeshBasicMaterial({ color: "#a9c0ff" })); m.visible = false; muscle.add(m); const path = new THREE.CatmullRomCurve3((k < 0 ? [[.03, -.02, -.12], [.1, -.22, -.3], [.02, -.26, -.62], [0, -.2, -.8]] : [[.03, -.02, -.12], [.12, -.26, .1], [.02, -.28, .6], [0, -.2, .8]]).map((q) => new THREE.Vector3(q[0], q[1], q[2]))); return { m, path }; }); let run = -1;
  let shut = 0, want = 0, next = 1.6, clock = 0;
  return {
    root, paint, tall: 2.3, foot: [1.8, 1.8],
    parts: [{ g: body, job: "body", to: [0, 0, 0] }, { g: bar, job: "body", to: [0, 0, 0] }, { g: muscle, job: "muscle", to: [.5, -.3, 0] }, { g: brain, job: "brain", to: [.1, .75, 0] }, { g: eye, job: "eye", to: [.6, 0, 0] }],
    move({ x, y, dt, still }) {
      clock += dt; if (!still && clock > next) { run = 0; next = clock + 2.4 + (Math.sin(clock * 9) + 1) * .9; } if (run >= 0 && (run += dt / .32) >= 1) { run = -1; want = 1; } for (const q of beads) { q.m.visible = run >= 0 && !still; if (q.m.visible) q.path.getPointAt(Math.min(1, run), q.m.position); } if (want && shut > .97) want = 0; shut = damp(shut, want, want ? 34 : 20, dt);
      for (const l of lids) { l.rotation.z = 1.45 - shut * 3.0; }
      headB.rotation.y = damp(headB.rotation.y, -x * .75, 6, dt); headB.rotation.z = damp(headB.rotation.z, y * .3, 6, dt); cams.forEach((q, i) => { q.rotation.y = damp(q.rotation.y, (i ? 1 : -1) * .1 * (1 + y), 5, dt); });
    },
    press() { run = 0; },
    key(k) { if (k === "fire") run = 0; },
  };
}
