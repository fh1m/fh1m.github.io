/**
 * The hull you can grab: real CAD, a depth-and-attitude loop, and water with nothing else in it.
 * The loop is the shape of the real one (position asks for a rate, the rate loop asks for thrust,
 * thrust saturates and arrives late), with made-up masses. Two lags of 94 ms give a rate loop that
 * rings at about 1.7 Hz once its gain is past ~21, which is the first night's failure in miniature.
 */
import * as THREE from "three";
import { parseHull } from "./hull-data";

export interface HullApi { mode(m: "tuned" | "first" | "cut"): void; open(o: boolean): void; push(): void; dispose(): void }
const LAG = 0.094, SAT = 9, KP = 2.6, VMAX = 1.5;

export async function mountHull(el: HTMLElement): Promise<HullApi> {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const res = await fetch("/media/hull.arti"); if (!res.ok) throw new Error("hull model missing");
  const { base, col, parts, dirs, idx } = parseHull(await res.arrayBuffer());

  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .1, 60); cam.position.set(0, .5, 7.4); cam.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight("#bfe6df", "#0a1413", 1.5));
  const key = new THREE.DirectionalLight("#fff3dc", 4.2); key.position.set(-2.5, 6, 4); scene.add(key);
  const rim = new THREE.DirectionalLight("#6fd3c4", 3); rim.position.set(4, 1.5, -5); scene.add(rim);

  // CAD axes: the long axis is whichever has the largest extent; stand it along x.
  const pos = new Float32Array(base), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1));
  const c = new Float32Array(pos.length); const tmp = new THREE.Color();
  for (let i = 0; i < pos.length / 3; i++) {
    if (col) tmp.setRGB(col[i * 3] / 255, col[i * 3 + 1] / 255, col[i * 3 + 2] / 255, THREE.SRGBColorSpace); else tmp.set("#8d9490");
    const l = tmp.r * .3 + tmp.g * .59 + tmp.b * .11, f = l < .09 ? .09 - l : 0; c[i * 3] = tmp.r + f; c[i * 3 + 1] = tmp.g + f; c[i * 3 + 2] = tmp.b + f;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(c, 3));
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: .25, flatShading: true, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, mat), hull = new THREE.Group(), pose = new THREE.Group();
  geo.computeBoundingBox(); const s = geo.boundingBox!.getSize(new THREE.Vector3()), o = geo.boundingBox!.getCenter(new THREE.Vector3());
  mesh.position.copy(o).negate(); const scale = 3.3 / Math.max(s.x, s.y, s.z); pose.scale.setScalar(scale);
  if (s.y >= s.x && s.y >= s.z) pose.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); else if (s.z > s.x) pose.rotation.y = Math.PI / 2; else pose.rotation.x = -Math.PI / 2;
  pose.add(mesh); hull.add(pose); scene.add(hull);

  // Where it has been, in depth: the last few seconds drawn off to the left.
  const N = 260, tp = new Float32Array(N * 3), tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.BufferAttribute(tp, 3));
  const trail = new THREE.Line(tg, new THREE.LineBasicMaterial({ color: "#efe9dd", transparent: true, opacity: .55 })); trail.frustumCulled = false; scene.add(trail);
  const hist = new Float32Array(N);
  const want = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-9, 0, -1.2), new THREE.Vector3(9, 0, -1.2)]), new THREE.LineDashedMaterial({ color: "#efe9dd", dashSize: .06, gapSize: .1, transparent: true, opacity: .3 })); want.computeLineDistances(); scene.add(want);

  let mode: "tuned" | "first" | "cut" = "tuned", z = 0, v = 0, ve = 0, thrust = 0, held = false, ex = 0, exTo = 0, wide = 1;
  const rot = { yaw: -.62, vy: 0, roll: 0, vr: 0, pitch: 0, vp: 0 }, HOME = -.62; const floor = -1.15;
  const step = (dt: number) => {
    const wn = 5, ze = .42;
    if (!held) {
      if (mode === "cut") { thrust += (0 - thrust) * dt / LAG; v += (-.55 - v * 1.4) * dt; if (z < floor && v < 0) { v = 0; z = floor; } rot.vr += (-rot.vr * 1.2 - (rot.roll - .22) * 1.5) * dt; rot.vp += (-rot.vp * 1.2 - (rot.pitch + .1) * 1.5) * dt; rot.vy += -rot.vy * dt; }
      else {
        const kv = mode === "first" ? 27 : 9; ve += (v - ve) * dt / LAG;
        const ask = Math.max(-VMAX, Math.min(VMAX, -z * KP)), u = Math.max(-SAT, Math.min(SAT, kv * (ask - ve)));
        thrust += (u - thrust) * dt / LAG; v += (thrust - v * .3) * dt;
        const couple = mode === "first" ? thrust * .55 : thrust * .04;
        rot.vr += (-wn * wn * rot.roll - 2 * ze * wn * rot.vr + couple) * dt; rot.vp += (-wn * wn * rot.pitch - 2 * ze * wn * rot.vp - couple * .6) * dt; rot.vy += (-6 * (rot.yaw - HOME) - 2.6 * rot.vy) * dt;
      }
      z += v * dt; rot.yaw += rot.vy * dt; rot.roll += rot.vr * dt; rot.pitch += rot.vp * dt;
    }
    ex += (exTo - ex) * Math.min(1, dt * 5);
  };
  let exShown = -1;
  const paint = () => {
    if (Math.abs(ex - exShown) > .0008) { const a = geo.attributes.position.array as Float32Array; for (let i = 0; i < parts.length; i++) { const p = parts[i] * 3; for (let j = 0; j < 3; j++) a[i * 3 + j] = base[i * 3 + j] + dirs[p + j] * ex; } geo.attributes.position.needsUpdate = true; exShown = ex; }
    hull.position.set(wide > 1 ? .35 : 0, z, 0); hull.rotation.set(rot.roll, rot.yaw, rot.pitch, "YXZ"); hull.scale.setScalar(1 - ex * .22);
    for (let i = 0; i < N; i++) { tp[i * 3] = hull.position.x - i * .024 * wide; tp[i * 3 + 1] = hist[i]; tp[i * 3 + 2] = -1.2; } tg.attributes.position.needsUpdate = true;
    renderer.render(scene, cam);
  };
  let raf = 0, last = 0, seen = false, acc = 0;
  const loop = (n: number) => { const dt = Math.min(.05, (n - last) / 1000); last = n; acc += dt; while (acc > 0) { step(1 / 480); acc -= 1 / 480; } hist.copyWithin(1, 0); hist[0] = z; paint(); raf = seen ? requestAnimationFrame(loop) : 0; };
  const now = () => { if (still) { for (let i = 0; i < 4800; i++) step(1 / 480); paint(); } };
  const size = () => { const w = el.clientWidth, h = el.clientHeight; wide = w / h; renderer.setSize(w, h); cam.aspect = wide; cam.position.z = wide > 1.2 ? 7.4 : 7.4 * Math.min(2, Math.max(1, .98 / wide)); cam.updateProjectionMatrix(); paint(); };
  const ro = new ResizeObserver(size); el.append(renderer.domElement); ro.observe(el); size();
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf && !still) { last = performance.now(); raf = requestAnimationFrame(loop); } }); io.observe(el);

  // Taking hold: only the robot itself is grabbable, so a finger on open water still scrolls the page.
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ball = new THREE.Sphere(new THREE.Vector3(), 1.15), hit = new THREE.Vector3(), cvs = renderer.domElement;
  let px = 0, py = 0, pt = 0;
  const over = (e: PointerEvent) => { const r = cvs.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(ndc, cam); ball.center.copy(hull.position); return !!ray.ray.intersectSphere(ball, hit); };
  const down = (e: PointerEvent) => { if (!over(e)) return; held = true; px = e.clientX; py = e.clientY; pt = e.timeStamp; v = ve = thrust = 0; cvs.setPointerCapture(e.pointerId); cvs.style.cursor = "grabbing"; e.preventDefault(); };
  const move = (e: PointerEvent) => {
    if (!held) { cvs.style.cursor = over(e) ? "grab" : ""; return; }
    const dx = e.clientX - px, dy = e.clientY - py, dt = Math.max(.008, (e.timeStamp - pt) / 1000), k = 3.7 / el.clientHeight; px = e.clientX; py = e.clientY; pt = e.timeStamp;
    z = Math.max(floor, Math.min(1.5, z - dy * k)); v = Math.max(-3, Math.min(3, -dy * k / dt)); rot.yaw += dx * .006; rot.vy = Math.max(-5, Math.min(5, dx * .006 / dt)); rot.pitch = Math.max(-.6, Math.min(.6, rot.pitch - dy * .002)); rot.roll = Math.max(-.7, Math.min(.7, rot.roll + dx * .0016)); if (still) paint();
  };
  const up = () => { if (!held) return; held = false; cvs.style.cursor = "grab"; now(); };
  const touch = (e: TouchEvent) => { if (held) e.preventDefault(); };
  cvs.addEventListener("pointerdown", down); cvs.addEventListener("pointermove", move); cvs.addEventListener("pointerup", up); cvs.addEventListener("pointercancel", up); cvs.addEventListener("touchmove", touch, { passive: false });
  return {
    mode(m) { mode = m; if (m === "first") v += .5; now(); },
    open(o2) { exTo = o2 ? .42 : 0; now(); },
    push() { v -= 3.2; rot.vp -= 2; rot.vr += 1.6; if (mode === "cut") v = -1; now(); },
    dispose() { seen = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); geo.dispose(); mat.dispose(); renderer.dispose(); cvs.remove(); },
  };
}
