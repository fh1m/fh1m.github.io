/** E-Bhapa, modelled from the 2024 photographs: two acrylic decks, four hobby wheels, an Arduino with a motor shield, and a face. */
import * as THREE from "three";
import { Build, Paint, box, damp, group, plate, rod, turned, wire, type Machine, breathe } from "./kit";

export async function eBhapa(paint: Paint): Promise<Machine> {
  const root = group(), body = group(root), muscle = group(root), brain = group(root), eye = group(root);
  const deck = () => { const s = new THREE.Shape(); s.moveTo(-1.32, -.52); s.lineTo(.72, -.52); s.bezierCurveTo(.78, -.52, .8, -.66, .86, -.86); s.bezierCurveTo(1.2, -.62, 1.36, -.3, 1.36, 0); s.bezierCurveTo(1.36, .3, 1.2, .62, .86, .86); s.bezierCurveTo(.8, .66, .78, .52, .72, .52); s.lineTo(-1.32, .52); s.closePath();
    const slot = (x: number, y: number, w: number, h: number) => { const q = new THREE.Path(); q.moveTo(x - w / 2, y - h / 2); q.lineTo(x + w / 2, y - h / 2); q.lineTo(x + w / 2, y + h / 2); q.lineTo(x - w / 2, y + h / 2); q.closePath(); s.holes.push(q); };
    for (let i = 0; i < 5; i++) for (const y of [-.36, .36]) slot(-1.05 + i * .24, y, .07, .17);
    for (const y of [-.42, -.21, 0, .21, .42]) slot(1.12 - Math.abs(y) * .24, y, .05, .12);
    const c = new THREE.Path(); c.absarc(.55, 0, .15, 0, Math.PI * 2, true); s.holes.push(c); return s; };
  const b = new Build(), I = paint.get("ivory"), G = paint.get("graphite"), T = paint.get("steel");
  b.add(plate(deck(), .06), I, { p: [0, .4, 0] }).add(plate(deck(), .06), paint.get("clear"), { p: [0, .9, 0] });
  for (const [x, z] of [[-1.2, -.42], [-1.2, .42], [.62, -.4], [.62, .4], [1.12, 0]]) b.add(rod(.034, .44, 6), T, { p: [x, .68, z] }).add(rod(.06, .035, 6), T, { p: [x, .975, z] }).add(rod(.055, .03, 6), T, { p: [x, .385, z] });
  b.add(box(.95, .3, .5, .03), G, { p: [-.72, 1.11, 0] }); for (const z of [-.12, .12]) b.add(rod(.105, .8, 28), paint.get("rubber"), { p: [-.72, 1.21, z], r: [0, 0, Math.PI / 2] });
  b.into(body);

  await breathe();
  // Motors stay put; wheels turn.
  const mm = new Build(), Y = paint.get("signal", "muscle"), wheels: THREE.Group[] = [];
  const hub = new Build(), tread = paint.get("rubber", "muscle"); const W = [[-.78, -1], [-.78, 1], [.5, -1], [.5, 1]];
  for (const [x, s] of W) mm.add(box(.62, .3, .3, .05), Y, { p: [x - .1, .62, s * .36] }).add(rod(.13, .34, 24), paint.get("steel", "muscle"), { p: [x - .5, .62, s * .36], r: [0, 0, Math.PI / 2] }).add(rod(.05, .3, 16), paint.get("steel", "muscle"), { p: [x, .54, s * .6], r: [Math.PI / 2, 0, 0] });
  mm.into(muscle);
  await breathe();
  const tyre = turned([[.4, -.17], [.5, -.19], [.54, -.13], [.54, .13], [.5, .19], [.4, .17], [.4, -.17]], 64, .02), rim = turned([[.4, -.15], [.4, .13], [.345, .13], [.33, .04], [.13, .04], [.12, .14], [0, .14]], 56);
  for (const [x, s] of W) {
    const w = group(muscle, [x, .54, s * .8]), face = s > 0 ? Math.PI / 2 : -Math.PI / 2; hub.add(tyre, tread, { r: [face, 0, 0] }).add(rim, Y, { r: [face, 0, 0] });
    for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; for (const k of [-1, 1]) hub.add(box(.045, .05, .15, .008, 1), tread, { p: [Math.cos(a + k * .06) * .545, Math.sin(a + k * .06) * .545, k * .085], r: [0, k * .35, a] }); }
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; hub.add(box(.22, .05, .05, .012), Y, { p: [Math.cos(a) * .235, Math.sin(a) * .235, s * .075], r: [0, 0, a] }); }
    hub.into(w); wheels.push(w);
  }

  await breathe();
  const c = new Build(), BB = paint.get("board", "brain"), K = paint.get("graphite", "brain"), S = paint.get("steel", "brain"), V = paint.get("ivory", "brain");
  c.add(box(.92, .04, .7, .012), BB, { p: [.18, 1.06, 0] }).add(box(.22, .15, .16, .012), S, { p: [-.24, 1.15, .2] }).add(box(.2, .13, .14, .012), K, { p: [-.26, 1.15, -.22] });
  for (const z of [-.3, .3]) c.add(box(.74, .1, .05, .008), K, { p: [.24, 1.13, z] });
  c.add(box(.88, .04, .7, .012), BB, { p: [.2, 1.2, 0] }); for (const [x, z] of [[.1, -.08], [.1, .1], [.36, .01]]) c.add(box(.24, .07, .1, .01), K, { p: [x, 1.255, z] });
  for (const z of [-.27, .27]) for (let i = 0; i < 4; i++) c.add(box(.12, .12, .11, .012), V, { p: [-.04 + i * .13, 1.28, z] }).add(rod(.026, .02, 12), S, { p: [-.04 + i * .13, 1.345, z] });
  for (const [x, z] of [[.56, -.14], [.56, .14]]) c.add(rod(.06, .13, 20), S, { p: [x, 1.285, z] });
  c.into(brain);
  await breathe();
  const loom = new Build();
  loom.add(wire([[.02, 1.34, .27], [.0, 1.62, .5], [-.3, 1.4, .72], [-.5, .9, .6], [-.5, .66, .45]], .02), paint.get("red", "brain")).add(wire([[.15, 1.34, .27], [.24, 1.7, .56], [.5, 1.36, .74], [.4, .9, .6], [.32, .66, .46]], .02), K).add(wire([[.02, 1.34, -.27], [-.05, 1.6, -.5], [-.34, 1.4, -.7], [-.5, .9, -.6], [-.5, .66, -.45]], .02), paint.get("red", "brain"));
  loom.into(brain);

  await breathe();
  // The face. The post is 3D printed and slightly too confident.
  const e = new Build(), EI = paint.get("ivory", "eye"), ES = paint.get("steel", "eye"), EG = paint.get("graphite", "eye");
  e.add(turned([[.2, .96], [.2, 1.0], [.075, 1.06], [.06, 1.62], [.1, 1.68], [0, 1.7]], 32), EI, { p: [.98, 0, 0] }); e.into(eye);
  const head = group(eye, [.98, 1.76, 0]); e.add(new THREE.SphereGeometry(.1, 28, 18), EG).add(box(.05, .48, 1.02, .02), paint.get("board", "eye"), { p: [.08, .27, 0] });
  const can = turned([[.2, 0], [.2, .27], [.225, .27], [.225, .33], [.165, .33], [.155, .25], [0, .25]], 56);
  for (const z of [-.265, .265]) { e.add(can, ES, { p: [.1, .28, z], r: [0, 0, -Math.PI / 2] }); e.add(new THREE.SphereGeometry(.16, 36, 18, 0, Math.PI * 2, 0, 1.0), paint.get("lens", "eye"), { p: [.292, .28, z], r: [0, 0, -Math.PI / 2] }); }
  e.add(box(.05, .06, .12, .015), ES, { p: [.12, .47, 0] }); for (let i = 0; i < 4; i++) e.add(box(.03, .1, .02, .004), ES, { p: [.1, -.0, -.06 + i * .04] }); e.into(head);
  const nerves = new Build(); nerves.add(wire([[1.04, 1.74, .05], [.82, 1.5, .12], [.74, 1.22, .1], [.5, 1.3, .14]], .018), EI).add(wire([[1.04, 1.74, -.05], [.88, 1.42, -.14], [.76, 1.2, -.1], [.52, 1.3, -.14]], .018), EG).into(eye);

  // What the sensor does: a click spreads out in front, again and again. Four arcs, one behind the other.
  const waves = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .008, 6, 40, 1.1), new THREE.MeshBasicMaterial({ color: "#ffb055", transparent: true, depthWrite: false })); m.rotation.set(Math.PI / 2, 0, -.55); m.visible = false; const g = group(eye, [1.24, 2.04, 0]); g.add(m); return { g, m }; });
  let ping = -1, next = 2.2;
  let spin = 0, v = 0, hop = 0, vh = 0, lean = 0;
  return {
    root, paint, tall: 2.4, foot: [3.1, 2.6],
    parts: [{ g: body, job: "body", to: [0, 0, 0] }, { g: muscle, job: "muscle", to: [0, 0, 0] }, { g: brain, job: "brain", to: [-.1, .85, 0] }, { g: eye, job: "eye", to: [.55, .6, 0] }],
    move({ x, y, t, dt, still, open }) {
      if (ping < 0 && !still && t > next) ping = 0; if (ping >= 0) { ping += dt; if (ping > 1.5) { ping = -1; next = t + (open.eye > .3 ? .5 : 3.4); } }
      waves.forEach(({ g, m }, i) => { const q = ping < 0 ? 0 : (ping - i * .13) / 1.05; m.visible = q > 0 && q < 1; if (m.visible) { g.scale.setScalar(.12 + q * 1.5); g.rotation.y = head.rotation.y; m.material.opacity = (1 - q) * .95; } });
      v = damp(v, y * 9, 5, dt); spin -= v * dt; wheels.forEach((w, i) => { w.rotation.z = spin + (i % 2 ? x : -x) * .8; });
      vh += (-hop * 120 - vh * 9) * dt; hop += vh * dt; lean = damp(lean, y, 8, dt); root.position.y = Math.max(-.02, hop) + Math.abs(Math.sin(t * 17)) * .006 * Math.min(1, Math.abs(v)); root.rotation.z = -lean * .035 + hop * .3;
      head.rotation.y = damp(head.rotation.y, -x * .7 + Math.sin(t * .7) * .1, 7, dt); head.rotation.z = damp(head.rotation.z, y * .16, 7, dt);
    },
    press() { vh = 3.4; },
    key(k) { if (k === "ping") ping = 0; if (k === "hop") vh = 3.4; },
  };
}
