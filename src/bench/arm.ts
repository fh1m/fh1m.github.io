/** The typing arm: two links in their real proportion (15.5 and 14 inches), real two-link inverse kinematics, a threaded rod for a finger. */
import * as THREE from "three";
import { Build, Paint, box, damp, group, plate, rod, turned, wire, type Machine, breathe } from "./kit";

const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"], U = .068, L1 = 15.5 * U, L2 = 14 * U, PITCH = .2, KX = .62, SAY = ["SALAM ", "DHAKA ", "HELLO "];
export async function arm(paint: Paint): Promise<Machine> {
  const root = group(), body = group(root), muscle = group(root), brain = group(root), eye = group(root), I = paint.get("ivory"), G = paint.get("graphite");
  // Keyboard: rows run across z, far row nearest the base's opposite side.
  const spot = new Map<string, [number, number]>(); ROWS.forEach((r, i) => [...r].forEach((c, j) => spot.set(c, [KX + (1 - i) * -PITCH + .1, (4.5 - j) * PITCH - i * .06])));
  spot.set(" ", [KX + PITCH * 2 + .1, 0]);
  const kb = new Build(); kb.add(box(1.06, .12, 2.26, .05), G, { p: [KX + .2, .07, 0] }).into(body);
  const caps = [...spot.keys()], capG = [box(.17, .11, .17, .03), box(.17, .11, 1.1, .03)], key = new Map<string, THREE.Group>();
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 256; const cx = cv.getContext("2d")!; cx.fillStyle = "#1b1916"; cx.font = "600 44px Archivo, Helvetica, Arial"; cx.textAlign = "center"; cx.textBaseline = "middle"; caps.forEach((c, i) => cx.fillText(c, (i % 8) * 64 + 32, Math.floor(i / 8) * 64 + 34));
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4; const ink = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, clippingPlanes: paint.get("ivory").clippingPlanes, polygonOffset: true, polygonOffsetFactor: -2 });
  caps.forEach((c, i) => {
    const [x, z] = spot.get(c)!, g = group(body, [x, .17, z]), m = new THREE.Mesh(capG[c === " " ? 1 : 0], I); m.castShadow = m.receiveShadow = true; g.add(m); key.set(c, g); if (c === " ") return;
    const f = new THREE.PlaneGeometry(.13, .13), uv = f.attributes.uv as THREE.BufferAttribute, u = i % 8, v = Math.floor(i / 8); for (let k = 0; k < 4; k++) uv.setXY(k, (u + uv.getX(k)) / 8, 1 - (v + 1 - uv.getY(k)) / 4);
    f.rotateX(-Math.PI / 2); f.rotateY(Math.PI / 2); const l = new THREE.Mesh(f, ink); l.position.y = .0565; g.add(l);
  });

  await breathe();
  const BX = -1.16, H = .86; new Build().add(turned([[.42, 0], [.42, .1], [.2, .14], [.19, .62], [.25, .66], [.25, .74], [0, .74]], 56), G, { p: [BX, 0, 0] }).into(body);
  const link = (l: number, w: number) => { const s = new THREE.Shape(), a = w, c = w * .74; s.absarc(0, 0, a, Math.PI / 2, Math.PI * 1.5, false); s.lineTo(l, -c); s.absarc(l, 0, c, -Math.PI / 2, Math.PI / 2, false); s.closePath(); const h = new THREE.Path(), q = c * .42; h.absarc(l * .3, 0, q, Math.PI * 1.5, Math.PI / 2, true); h.lineTo(l * .7, q); h.absarc(l * .7, 0, q, Math.PI / 2, -Math.PI / 2, true); h.closePath(); s.holes.push(h); return plate(s, .1, .016); };
  const MI = paint.get("ivory", "muscle"), MS = paint.get("steel", "muscle"), MG = paint.get("graphite", "muscle"), Y = paint.get("signal", "muscle");
  const j1 = group(muscle, [BX, H - .1, 0]), j2 = group(j1, [L1, .13, 0]); const m = new Build();
  m.add(link(L1, .22), MI, { p: [0, 0, 0] }).add(rod(.15, .3, 40), MG, { p: [0, .2, 0] }).add(rod(.055, .34, 20), Y, { p: [0, .21, 0] }).add(box(.3, .24, .26, .04), MG, { p: [-.0, -.02, 0] }).into(j1);
  m.add(link(L2, .18), MI).add(rod(.12, .24, 40), MG, { p: [0, .18, 0] }).add(rod(.045, .28, 20), Y, { p: [0, .19, 0] }).add(rod(.1, .2, 32), MG, { p: [L2, .06, 0] }).into(j2);
  const tip = group(j2, [L2, 0, 0]); { const t = new Build(); t.add(rod(.034, .86, 20), MS, { p: [0, .1, 0] }); for (let i = 0; i < 26; i++) t.add(new THREE.TorusGeometry(.036, .007, 5, 18), MS, { p: [0, -.24 + i * .028, 0], r: [Math.PI / 2, 0, 0] }); t.add(rod(.062, .1, 6), Y, { p: [0, -.31, 0] }).add(rod(.075, .06, 6), Y, { p: [0, .54, 0] }).into(tip); }
  await breathe();
  const e = new Build(), EG = paint.get("graphite", "eye"); e.add(box(.22, .16, .24, .04), paint.get("ivory", "eye"), { p: [BX + .28, 1.52, 0] }).add(turned([[.085, 0], [.085, .12], [.065, .12], [.06, .09], [0, .09]], 36), EG, { p: [BX + .39, 1.5, 0], r: [0, 0, -2.0] }).add(new THREE.SphereGeometry(.058, 24, 12, 0, 6.3, 0, 1.1), paint.get("lens", "eye"), { p: [BX + .47, 1.465, 0], r: [0, 0, -2.0] }).add(rod(.028, 1.4, 14), paint.get("steel", "eye"), { p: [BX - .32, .78, 0] }).add(rod(.026, .56, 14), paint.get("steel", "eye"), { p: [BX - .05, 1.5, 0], r: [0, 0, Math.PI / 2] }).into(eye);
  const br = new Build(); br.add(box(.5, .22, .62, .04), paint.get("ivory", "brain"), { p: [BX - .1, .14, .78] }).add(box(.36, .03, .46, .01), paint.get("board", "brain"), { p: [BX - .1, .27, .78] }).add(box(.13, .05, .13, .01), paint.get("graphite", "brain"), { p: [BX - .12, .3, .74] }).add(box(.1, .07, .12, .01), paint.get("steel", "brain"), { p: [BX, .31, .92] }).add(wire([[BX - .1, .2, .5], [BX - .2, .1, .4], [BX - .1, .2, .24], [BX, .3, .19]], .022), paint.get("signal", "brain")).into(brain);

  let tx = KX, tz = 0, down = 0, a1 = 0, a2 = 0, queue: string[] = [], cur = "", phase = 0, hold = 0, say = 0, idle = 0; const out: Machine = {
    root, paint, tall: 1.9, foot: [3.3, 2.9], said: "",
    parts: [{ g: body, job: "body", to: [0, 0, 0] }, { g: muscle, job: "muscle", to: [0, .5, 0] }, { g: brain, job: "brain", to: [0, .8, .25] }, { g: eye, job: "eye", to: [-.1, .6, 0] }],
    move({ x, y, dt }) {
      const driven = Math.hypot(x, y) > .3 && !cur;
      if (driven) { tx = damp(tx, KX + .15 + y * .55, 6, dt); tz = damp(tz, x * 1.05, 6, dt); idle = 0; }
      else if (!cur) { idle += dt; if (!queue.length && idle > 1.1) { queue = [...SAY[say++ % SAY.length]]; } if (queue.length) { cur = queue.shift()!; phase = 0; idle = 0; } }
      if (cur) { const [kx, kz] = spot.get(cur) ?? [KX, 0]; tx = damp(tx, kx, 11, dt); tz = damp(tz, kz, 11, dt); if (phase === 0 && Math.hypot(tx - kx, tz - kz) < .012) { phase = 1; hold = 0; } if (phase === 1) { hold += dt; down = damp(down, 1, 26, dt); if (hold > .14) { phase = 2; out.said = (out.said + cur).slice(-14); } } if (phase === 2) { down = damp(down, 0, 22, dt); if (down < .08) cur = ""; } } else down = damp(down, 0, 20, dt);
      for (const [c, g] of key) g.position.y = .17 - (c === cur ? Math.max(0, down - .3) * .07 : 0);
      // The archived controller's geometry: law of cosines, elbow one way only.
      const X = tx - BX, Z = tz, d = Math.min(L1 + L2 - .002, Math.hypot(X, Z)), c2 = Math.max(-1, Math.min(1, (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2))), t2 = Math.acos(c2), t1 = Math.atan2(Z, X) - Math.atan2(L2 * Math.sin(t2), L1 + L2 * c2);
      a1 = t1; a2 = t2; j1.rotation.y = -a1; j2.rotation.y = -a2; tip.position.y = .02 - down * .25;
    },
    press() { if (!cur) queue.unshift([...spot].sort((p, q) => Math.hypot(p[1][0] - tx, p[1][1] - tz) - Math.hypot(q[1][0] - tx, q[1][1] - tz))[0][0]); },
    key(k) { const c = k.toUpperCase(); if (spot.has(c) && queue.length < 24) { if (idle > 0 || SAY.some((s) => s.includes(queue.join("")) && queue.length)) queue = queue.filter(() => false); queue.push(c); idle = 0; } },
  }; return out;
}
