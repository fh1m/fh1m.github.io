/** Arati's shell hull, the same CAD and the same parts as on the bench (src/bench/arati.ts), on its own. Drag the fader to take it apart, drag the picture to turn it. */
import * as THREE from "three";
import { arati } from "@/bench/arati";
import { Paint } from "@/bench/kit";
import { slider, readout, emit } from "./ui";

const STOPS = [
  [0, "Assembled: 702 mm long, 410 mm across the shell, 171 mm high. Ninety-five parts."],
  [0.2, "The white shell comes off first. It shapes the flow and holds nothing dry."],
  [0.45, "The clear box is the only dry part. The computer and the control board live in there."],
  [0.75, "Seven thrusters: one pushes, two steer, two hold depth, two keep it level."],
] as const;

export function mount(el: HTMLElement, bus: EventTarget) {
  const say = readout(el), holder = document.createElement("div");
  holder.style.cssText = "position:relative;aspect-ratio:16/9;overflow:hidden;background:#000;cursor:grab;touch-action:pan-y"; el.prepend(holder);
  let r: THREE.WebGLRenderer;
  try { r = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" }); } catch {
    holder.innerHTML = `<img src="/media/bench/arati.webp" alt="Arati's shell hull, drawn from its CAD" style="width:100%;height:100%;object-fit:contain" />`; say("This browser can't draw in 3D, so here is the same CAD as a picture."); return;
  }
  r.toneMapping = THREE.NeutralToneMapping; r.setPixelRatio(Math.min(devicePixelRatio, 1.25)); r.domElement.setAttribute("role", "img"); r.domElement.setAttribute("aria-label", "Arati's hull, drawn from its CAD, coming apart as the fader moves"); holder.append(r.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 16 / 9, .1, 40), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x0a1230, 1.6)); const key = new THREE.DirectionalLight(0xffffff, 3); key.position.set(-3, 6, 4); const rim = new THREE.DirectionalLight(0x6d92ff, 4); rim.position.set(4, 2, -6); scene.add(key, rim);
  const paint = new Paint(), pivot = new THREE.Group(); scene.add(pivot); let hull: Awaited<ReturnType<typeof arati>> | null = null, open = 0, yaw = .5, t = 0, last = 0, raf = 0, seen = false, held = false, px = 0;
  const draw = () => {
    if (!hull) return; for (const p of hull.parts) p.g.position.set(p.to[0] * open, p.to[1] * open, p.to[2] * open);
    pivot.rotation.y = yaw; const d = 9.4 + open * 2.6; cam.position.set(0, 1.3 + d * .34, d * .94); cam.lookAt(0, 1.25 + open * .35, 0); r.render(scene, cam);
  };
  const size = () => { r.setSize(holder.clientWidth, holder.clientHeight, false); r.domElement.style.cssText = "width:100%;height:100%"; cam.aspect = holder.clientWidth / holder.clientHeight; cam.updateProjectionMatrix(); draw(); };
  const none = { body: 0, eye: 0, brain: 0, muscle: 0 };
  const loop = (n: number) => { raf = seen ? requestAnimationFrame(loop) : 0; const dt = Math.min(.05, (n - last) / 1000); last = n; t += dt; if (!held) yaw += dt * .16; hull?.move({ x: 0, y: .35, t, dt, still: false, open: none }); draw(); };
  const set = (v: number) => { open = v; say([...STOPS].reverse().find(([a]) => v >= a)![1]); emit(bus, "hull", v); draw(); };
  holder.onpointerdown = (e) => { held = true; px = e.clientX; holder.setPointerCapture(e.pointerId); }; holder.onpointermove = (e) => { if (!held) return; yaw += (e.clientX - px) * .008; px = e.clientX; draw(); }; holder.onpointerup = holder.onpointercancel = () => { held = false; };
  void arati(paint).then((m) => { hull = m; pivot.add(m.root); if (still) m.move({ x: 0, y: 0, t: 0, dt: 0, still, open: none }); new ResizeObserver(size).observe(holder); size(); set(0); new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !still && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }).observe(holder); }).catch(() => say("The model didn't load. Reload to try again."));
  slider(el, { label: "pull it apart", min: 0, max: 1, step: 0.01, value: 0, fmt: (v) => `${Math.round(v * 100)} %`, id: "hull-x" }, set);
}
