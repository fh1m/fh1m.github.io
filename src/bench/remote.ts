/** The remote: a stick, a dial with one stop per machine, a button and an aerial. The one thing on the site you hold. */
import * as THREE from "three";
import { Build, Paint, box, damp, group, plate, rod, rounded, turned, breathe } from "./kit";

/** One stop for each machine, evenly round the dial. */
export async function makeRemote(paint: Paint, stops: number) {
  const STEP = 360 / stops, HOME = -90 - STEP / 2;
  const root = group(), I = paint.get("ivory"), G = paint.get("graphite"), S = paint.get("steel"), Y = paint.get("signal"), R = paint.get("rubber"), b = new Build();
  const shell = plate(rounded(2.5, 1.5, .3), .34, .05), base = plate(rounded(2.42, 1.42, .28), .16, .03);
  b.add(base, G, { p: [0, .02, 0] }).add(shell, I, { p: [0, .16, 0] });
  await breathe();
  b.add(turned([[.5, .49], [.5, .535], [.43, .535], [.36, .47], [0, .47]], 72), G, { p: [-.62, 0, .08] });                       // stick well
  b.add(turned([[.47, .49], [.47, .52], [.42, .52], [.42, .5], [0, .5]], 72), G, { p: [.66, 0, .1] });                          // dial seat
  for (let i = 0; i < stops; i++) { const a = (HOME + i * STEP) * Math.PI / 180; b.add(box(.13, .012, .035, .005, 1), G, { p: [.66 + Math.cos(a) * .56, .502, .1 + Math.sin(a) * .56], r: [0, -a, 0] }); }
  for (const [x, z] of [[-1.1, -.6], [1.1, -.6], [-1.1, .6], [1.1, .6]]) b.add(rod(.042, .02, 24), S, { p: [x, .503, z] });
  await breathe();
  for (let i = 0; i < 5; i++) b.add(box(.035, .012, .2, .006, 1), G, { p: [-.12 + i * .075, .502, -.52] });
  b.add(turned([[.13, .49], [.13, .53], [.1, .53], [.1, .51], [0, .51]], 40), G, { p: [.03, 0, .5] });
  b.add(rod(.1, .16, 32), S, { p: [-1.0, .36, -.78], r: [Math.PI / 2, 0, 0] });
  const aerial = group(root, [-1.0, .36, -.84]); aerial.rotation.set(-.5, 0, .62); aerial.scale.setScalar(.72); b.into(root);
  b.add(rod(.06, .16, 28), G, { p: [0, .06, 0] }); [[.036, .8, .5], [.028, .7, 1.2], [.02, .6, 1.8]].forEach(([r, h, y]) => b.add(rod(r, h, 20), S, { p: [0, y, 0] })); b.add(new THREE.SphereGeometry(.045, 20, 14), S, { p: [0, 2.12, 0] }); b.into(aerial);

  await breathe();
  const stick = group(root, [-.62, .4, .08]);
  b.add(new THREE.SphereGeometry(.3, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2.4), R).add(rod(.075, .34, 28), S, { p: [0, .42, 0] }).add(turned([[.07, .52], [.27, .57], [.31, .62], [.31, .67], [.27, .7], [.2, .672], [0, .655]], 64, .02), Y);
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; b.add(box(.02, .05, .03, .005, 1), Y, { p: [Math.cos(a) * .312, .645, Math.sin(a) * .312], r: [0, -a, 0] }); } b.into(stick);
  await breathe();
  const dial = group(root, [.66, .5, .1]); b.add(turned([[.36, 0], [.36, .22], [.33, .27], [.16, .27], [.12, .24], [0, .24]], 72, .02), G);
  await breathe();
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; b.add(box(.02, .19, .024, .006, 1), G, { p: [Math.cos(a) * .362, .115, Math.sin(a) * .362], r: [0, -a, 0] }); } b.add(box(.22, .03, .05, .012), Y, { p: [.24, .272, 0] }); b.into(dial);
  const button = group(root, [.03, .52, .5]); b.add(turned([[.088, 0], [.088, .06], [.07, .075], [0, .08]], 40), Y); b.into(button);

  let turn = HOME, vt = 0, press = 0;
  return {
    root, stick, dial, button,
    /** Where to grab, in the remote's own space: centre, radius. */
    zones: { stick: [new THREE.Vector3(-.62, .8, .08), .5], dial: [new THREE.Vector3(.66, .62, .1), .48], button: [new THREE.Vector3(.03, .56, .5), .19] } as Record<"stick" | "dial" | "button", [THREE.Vector3, number]>,
    push() { press = 1; },
    move(x: number, y: number, slot: number, dt: number, nudge = 0) {
      stick.rotation.z = damp(stick.rotation.z, -x * .42, 26, dt); stick.rotation.x = damp(stick.rotation.x, -y * .42, 26, dt);
      const want = HOME + slot * STEP + nudge; vt += ((want - turn) * 420 - vt * 26) * dt; turn += vt * dt; dial.rotation.y = -turn * Math.PI / 180;
      press = damp(press, 0, 9, dt); button.position.y = .52 - press * .04;
    },
  };
}
