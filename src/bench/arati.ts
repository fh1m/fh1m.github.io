/** Arati: the team's final hull, straight from the CAD of 22 December 2026 (scripts/pack-arati.mjs). Nothing here is modelled by hand; the colours are ours. */
import * as THREE from "three";
import { Dashes, Paint, damp, group, type Finish, type Job, type Machine } from "./kit";

export const K = .0053; // bench units per millimetre
interface Head { v: number; i: number; mm: number; groups: { name: string; mat: Finish; start: number; count: number }[] }
/** Reads the packed CAD into one group per thing that comes off. CAD axes: x across, y up, z towards the stern. Here the bow is +x. */
export async function loadHull(paint: Paint, jobOf: (name: string) => Job) {
  const get = () => fetch("/media/bench/arati.bin").catch(() => null); let res = await get(); if (!res?.ok) { await new Promise((ok) => { setTimeout(ok, 1500); }); res = await get(); } if (!res?.ok || !res.body) throw new Error("hull missing");
  const buf = await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(), n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))) as Head;
  let o = 4 + n; const idx = new Uint32Array(buf, o, head.i); o += head.i * 4;
  const p = new THREE.BufferAttribute(new Int16Array(buf, o, head.v * 3), 3), nr = new THREE.BufferAttribute(new Int8Array(buf, o + head.v * 6, head.v * 3), 3, true), out: Record<string, THREE.Group> = {};
  for (const g of head.groups) {
    const geo = new THREE.BufferGeometry(), ix = idx.subarray(g.start, g.start + g.count); geo.setAttribute("position", p); geo.setAttribute("normal", nr); geo.setIndex(new THREE.BufferAttribute(ix, 1)); geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 420 / head.mm);
    const m = new THREE.Mesh(geo, paint.get(g.mat, jobOf(g.name))); m.castShadow = g.mat !== "tint" && g.mat !== "glass"; m.receiveShadow = true; m.rotation.y = -Math.PI / 2; m.scale.setScalar(K * head.mm); (out[g.name] ??= group()).add(m);
  }
  return out;
}
/** Hub positions in the CAD, millimetres, and which way each one pushes water when it is asked for more. */
const HUBS = { axial: [0, 0, 326.5], vs: [0, 4.2, 258.2], vb: [0, 4.2, -260.8], ls: [4.6, -1.1, 177.1], lb: [4.6, -1.1, -176], rl: [-116.4, 2.2, 1.1], rr: [118.8, 2.2, 1.1] } as const;
const jobOf = (n: string): Job => n === "nose" ? "eye" : /^(box|inside)$/.test(n) ? "brain" : /^[tp]-/.test(n) ? "muscle" : "body";

export async function arati(paint: Paint): Promise<Machine> {
  const bin = await loadHull(paint, jobOf), root = group(), sway = group(root, [0, 1.22, 0]);
  const at = ([x, y, z]: readonly number[]): [number, number, number] => [-z * K, y * K, x * K];
  const parts: Machine["parts"] = [], put = (name: string, job: Job, to: [number, number, number], when?: Job[]) => { const g = group(sway); g.add(bin[name]); parts.push({ g, job, to, when }); return g; };
  put("hull", "body", [0, 0, 0]); put("frames", "body", [0, 0, 0]); put("belly", "body", [0, -.3, 0], ["muscle"]); put("nose", "eye", [.7, 0, 0]);
  put("wing-l", "body", [0, 0, -.95], ["brain", "muscle"]); put("wing-r", "body", [0, 0, .95], ["brain", "muscle"]);
  put("box", "brain", [0, 1.4, 0]); put("inside", "brain", [0, .72, 0]);
  // Each propeller hangs on its own hub so it can turn; the duct and motor it belongs to travel with it.
  const spin: Record<string, { g: THREE.Group; axis: THREE.Vector3; v: number }> = {}, dashes = new Dashes(paint.get("signal", "muscle"), 7 * 9);
  const TO: Record<string, [number, number, number]> = { axial: [-.55, 0, 0], vs: [0, .8, 0], vb: [0, .8, 0], ls: [0, 0, .8], lb: [0, 0, -.8], rl: [0, .45, -.95], rr: [0, .45, .95] };
  const home: Record<string, THREE.Group> = {};
  for (const [k, h] of Object.entries(HUBS)) { const g = home[k] = put("t-" + k, "muscle", TO[k]), hub = group(g, at(h)), blades = bin["p-" + k]; blades.position.set(...at(h)).negate(); hub.add(blades); spin[k] = { g: hub, axis: new THREE.Vector3(...(k === "axial" ? [1, 0, 0] : k[0] === "l" ? [0, 0, 1] : [0, 1, 0]) as [number, number, number]), v: 0 }; }
  sway.add(dashes.mesh);

  let shove = 0, vs = 0, dive = 0, demo = "", left = 0; const from = new THREE.Vector3(), dir = new THREE.Vector3();
  return {
    root, paint, tall: 1.9, foot: [3.9, 2.4], parts,
    move({ x, y, t, dt, still }) {
      vs += (-shove * 34 - vs * 3.2) * dt; shove += vs * dt; dive = damp(dive, 0, 1.6, dt);
      // One pushes, two steer, two hold depth, two keep it level. Positive is the direction the water leaves.
      if (demo && (left -= dt) <= 0) demo = ""; if (demo) { x = demo === "turn" ? 1 : 0; y = demo === "forward" ? 1 : 0; if (demo === "dive") dive = 1; }
      const roll = demo === "roll" ? Math.sin(t * 5) * .9 : Math.sin(t * .7 + 1) * .12, want: Record<string, number> = { axial: y, ls: x * .9, lb: -x * .9, vs: -.16 + dive, vb: -.16 + dive, rl: -roll, rr: roll };
      dashes.begin();
      for (const [k, h] of Object.entries(HUBS)) {
        const s = spin[k]; s.v = damp(s.v, want[k], 5, dt); s.g.rotateOnAxis(s.axis, s.v * 34 * dt);
        const a = Math.abs(s.v); if (a < .13 || still) continue;
        const side = k === "axial" ? -Math.sign(s.v) : Math.sign(s.v), reach = k === "axial" ? .2 : k[0] === "l" ? .43 : k[0] === "r" ? .3 : .38;
        from.set(...at(h)); if (k[0] === "l") from.z = 0; from.add(home[k].position); dir.copy(s.axis).multiplyScalar(side);
        for (let i = 0; i < 9; i++) { const q = (t * (.9 + a) * .9 + i * .618) % 1, r = .13 * Math.sqrt((i + .5) / 9), th = i * 2.4; dashes.put(from, dir, reach + q * (.35 + a * .75), r * Math.cos(th), r * Math.sin(th), Math.sin(q * Math.PI) * Math.min(1, (a - .1) * 2.4)); }
      }
      dashes.end();
      sway.rotation.z = damp(sway.rotation.z, y * .1 + Math.sin(t * .9) * .014 + shove * .3, 5, dt); sway.rotation.x = damp(sway.rotation.x, x * .2 + roll * .14 - shove * .3, 5, dt); sway.rotation.y = damp(sway.rotation.y, -x * .16, 4, dt);
      sway.position.y = 1.22 + Math.sin(t * 1.1) * .025 + shove * .28;
    },
    press() { vs = -2.6; dive = 1.1; },
    key(k) { if (k === "dive") vs = -2; if (/^(forward|turn|dive|roll)$/.test(k)) { demo = k; left = 2.8; } },
  };
}
