/**
 * The bench: one remote, one turntable, a line-up of machines, one blue cable between them.
 * No page knowledge lives here. Pages tell it which machine, how open, and where on screen to stand (see Shot).
 */
import * as THREE from "three";
import { Paint, Build, PAINT, SIGNAL, JOBS, box, damp, group, rod, turned, type Job, type Machine, studioInSteps, breathe, sheet } from "./kit";
import { makeRemote } from "./remote";
import { LIVERY, STAGE } from "./livery";
import { eBhapa } from "./ebhapa";
import { arm } from "./arm";
import { durbin } from "./durbin";
import { arati } from "./arati";
import { gimbal } from "./gimbal";
import { rupsha } from "./rupsha";

export const LINEUP = ["e-bhapa", "arati", "arm", "durbin", "gimbal", "rupsha"] as const;
/** Degrees between two stops on the dial. */
const STEP = 360 / LINEUP.length;
/** Steps round the ring from one machine to another, the short way. */
const hop = (from: number, to: number) => { const n = LINEUP.length, d = (((to - from) % n) + n) % n; return d > n / 2 ? d - n : d; };
export type Name = (typeof LINEUP)[number];
/** Camera framing. x, y: where the turntable's centre sits, as a fraction of the canvas. size: turntable width as a fraction of canvas height. */
export interface Shot { x: number; y: number; size: number; az: number; el: number; open: Record<Job, number>; hush: Record<Job, number>; remote: number }
export const calm: Record<Job, number> = { body: 0, eye: 0, brain: 0, muscle: 0 };
export interface StageEvents { /** While a machine on its own page is apart: where each job’s piece is, 0 to 1 across the stage. Empty when it is together. */ tags?(t: Tag[]): void; drive?(x: number, y: number): void; change?(n: Name): void; said?(s: string): void; ready?(): void; /** The button went down. */ pressed?(): void; touched?(): void; /** If given, the dial calls this instead of changing machine. */ dial?(dir: number): void; /** It works, but not well enough to start with next time. */ weak?(): void; /** This computer cannot draw it at a watchable rate, even at the lowest resolution. */ slow?(): void }
export interface Stage { /** Where the stick is on screen, in px from the stage's corner. Nothing while the remote is out of the picture. */ spot(): [number, number] | null; show(n: Name): void; aim(s: Shot, now?: boolean): void; stick(x: number, y: number): void; release(): void; press(): void; key(k: string): void; dispose(): void; /** One picture on request, for recording (scripts/bench-film). dt seconds on, with the stick at x, y. */ shoot?(dt: number, x: number, y: number, s: Shot): void }

export type Tag = [Job, number, number];
export type Zone = "stick" | "dial" | "button" | "table";
/** A finger or a pointer. u, v: where on the canvas, 0 to 1. x, y: in page pixels, for how far it moved. */
export interface Hand { u: number; v: number; x: number; y: number; type: string; id: number }
/** Everything the bench needs from wherever it is running. The page is one such place (mountStage below), a worker is the other (worker.ts). */
export interface Host {
  /** A small graphics chip. It draws when somebody is playing, and rests when they stop. */ small?: boolean; /** Recording: as sharp as asked, and nothing moves by itself. */ film?: boolean; /** The machine is already standing there, because the page has been showing a film of it. */ standing?: boolean;
  canvas?: OffscreenCanvas; still: boolean; coarse: boolean; dpr: number; /** Set if the canvas should get its CSS size from three. */ styled: boolean;
  size(): { w: number; h: number }; place?(c: HTMLCanvasElement): void;
  watch(size: () => void, seen: (yes: boolean) => void): () => void;
  hands(h: { down(e: Hand): void; move(e: Hand): void; up(): void }): void;
  /** What is being held, and what the pointer should look like. */ hold(z: Zone | null, id?: number): void; cursor(c: string): void;
  /** Resolves when somebody first touches the page. */ touched(): Promise<void>;
  /** Where the grabbable things are, as [u, v, radius in canvas heights]. A page that hears from a worker needs it to decide at once whether a finger is scrolling or steering. */ zones?(z: Partial<Record<Zone, [number, number, number]>>): void;
}

/** The bench in the page itself. */
export function mountStage(el: HTMLElement, first: Name, ev: StageEvents = {}, how: { small?: boolean; standing?: boolean } = {}): Promise<Stage> {
  let cvs: HTMLCanvasElement, held: Zone | null = null;
  const at = (e: PointerEvent): Hand => { const q = cvs.getBoundingClientRect(); return { u: (e.clientX - q.left) / q.width, v: (e.clientY - q.top) / q.height, x: e.clientX, y: e.clientY, type: e.pointerType, id: e.pointerId }; };
  return buildStage({
    ...how, still: matchMedia("(prefers-reduced-motion: reduce)").matches, coarse: matchMedia("(pointer: coarse)").matches, dpr: devicePixelRatio || 1, styled: true,
    size: () => ({ w: el.clientWidth, h: el.clientHeight }), place(c) { cvs = c; el.append(c); },
    watch(size, seen) { const ro = new ResizeObserver(size), io = new IntersectionObserver(([e]) => seen(e.isIntersecting)); ro.observe(el); io.observe(el); return () => { ro.disconnect(); io.disconnect(); }; },
    hands(h) { cvs.addEventListener("pointerdown", (e) => h.down(at(e))); cvs.addEventListener("pointermove", (e) => h.move(at(e))); cvs.addEventListener("pointerup", h.up); cvs.addEventListener("pointercancel", h.up); cvs.addEventListener("touchmove", (e) => { if (held && held !== "table") e.preventDefault(); }, { passive: false }); },
    hold(z, id) { held = z; if (z && id !== undefined) cvs.setPointerCapture(id); }, cursor(c) { cvs.style.cursor = c; },
    touched: () => new Promise((ok) => { addEventListener("pointerdown", () => ok(), { once: true, passive: true }); }),
  }, first, ev);
}

/** Sets the scene in short steps, so whatever it runs on keeps answering while it is built. */
export async function buildStage(host: Host, first: Name, ev: StageEvents = {}): Promise<Stage> {
  const still = host.still;
  const r = new THREE.WebGLRenderer({ canvas: host.canvas, antialias: true, alpha: false, powerPreference: "high-performance" }), cvs = r.domElement; r.debug.checkShaderErrors = process.env.NODE_ENV !== "production"; /* asking for the log makes the page wait for every shader */ r.setClearColor(0x000000, 1);
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  r.shadowMap.autoUpdate = false; /* An ordinary screen gets more pixels than it has, and shrinks them: that is what takes the stair-steps off the edges. But a wide window on a laptop chip once asked for eight million of them while the page was opening, so the total is counted too, and it opens at the screen's own sharpness and works up. */ const area = (() => { const q = host.size(); return Math.max(1, q.w * q.h); })(), least = host.coarse ? .75 : Math.min(1, host.dpr), top = Math.max(least, Math.min(host.coarse ? Math.min(host.dpr, 1.5) : Math.min(2, Math.max(1.75, host.dpr)), Math.sqrt((host.film ? 4e7 : host.small || host.coarse ? 1.8e6 : 4.2e6) / area))); /* Never softer than the screen itself: a slow chip gives up frames first. */ let dpr = host.film ? host.dpr : Math.max(least, Math.min(top, host.dpr)); r.setPixelRatio(dpr);
  await breathe();
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 1, 60); const env = await studioInSteps(r); await breathe(); scene.environment = env.texture; scene.environmentIntensity = .75;
  const key = new THREE.DirectionalLight("#f6f8ff", 3.3); key.position.set(-4.5, 8.5, 3.2); key.castShadow = true; key.shadow.mapSize.setScalar(host.coarse ? 1024 : 1536); key.shadow.radius = 4; key.shadow.bias = -.0004; key.shadow.normalBias = .025; Object.assign(key.shadow.camera, { left: -5.4, right: 3.2, top: 4, bottom: -3.6, near: 2, far: 18 }); scene.add(key);
  const rim = new THREE.DirectionalLight("#5aaaf5", 3.6); rim.position.set(5, 3.5, -6); scene.add(rim);

  // Table: a pool of light that runs out before the page does. It is solid, because it is also what hides a machine waiting underneath.
  const fade = sheet(256, 256); { const c = fade.getContext("2d")!, g = c.createRadialGradient(128, 128, 8, 128, 128, 128); g.addColorStop(0, "#1b202b"); g.addColorStop(.35, "#11151d"); g.addColorStop(.7, "#05070a"); g.addColorStop(1, "#000"); c.fillStyle = "#000"; c.fillRect(0, 0, 256, 256); c.fillStyle = g; c.fillRect(0, 0, 256, 256); } const pool = new THREE.CanvasTexture(fade); pool.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(13, 8.6), new THREE.MeshLambertMaterial({ map: pool })); const under = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ color: "#000" })); under.rotation.x = -Math.PI / 2; under.position.y = -.004; scene.add(under); floor.rotation.x = -Math.PI / 2; floor.position.set(-1.2, 0, 0); floor.receiveShadow = true; scene.add(floor);

  const fixed = new Paint(), TOP = .2, table = group(scene), spinner = group(table), b = new Build();
  b.add(turned([[1.92, 0], [1.96, .04], [1.96, .1], [1.86, .14], [0, .14]], 120, .015), fixed.get("graphite")).into(table);
  b.add(turned([[1.8, .12], [1.8, TOP], [1.7, TOP], [1.7, TOP - .015], [1.66, TOP - .015], [1.66, TOP], [0, TOP]], 120, .008), fixed.get("graphite"));
  for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, big = i % 18 === 0; b.add(box(big ? .1 : .05, .006, big ? .03 : .012, .002, 1), big ? fixed.get("signal") : fixed.get("ivory"), { p: [Math.cos(a) * 1.75, TOP + .001, Math.sin(a) * 1.75], r: [0, -a, 0] }); } b.into(spinner);
  await breathe();
  const rig = group(scene), remote = await makeRemote(fixed, LINEUP.length); remote.root.position.set(-3.05, 0, 1.15); remote.root.rotation.set(.0, .3, 0); rig.add(remote.root);
  await breathe();
  const curve = new THREE.CatmullRomCurve3([[-2.35, .3, .28], [-2.2, .22, -.15], [-2.3, .05, -.75], [-3.0, .045, -1.35], [-2.75, .045, -1.95], [-2.0, .05, -1.7], [-1.75, .06, -1.1], [-1.72, .07, -.85]].map((p) => new THREE.Vector3(...p as [number, number, number])), false, "centripetal");
  // The cable carries what your hand does: light runs down it as fast as the stick is pushed, and stops when you let go.
  const wireMat = new THREE.MeshStandardMaterial({ color: PAINT, roughness: .36 }), pulse = { at: { value: 0 }, on: { value: 0 } };
  wireMat.onBeforeCompile = (sh) => { sh.uniforms.uAt = pulse.at; sh.uniforms.uOn = pulse.on; sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying float vRun;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvRun = uv.x;"); sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vRun; uniform float uAt; uniform float uOn;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nfloat run = fract(vRun * 3. - uAt); totalEmissiveRadiance += vec3(.62, .76, 1.) * smoothstep(.72, .9, run) * smoothstep(1., .96, run) * uOn;"); };
  wireMat.defines = { USE_UV: "" };
  const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 160, .042, 12), wireMat); cable.castShadow = cable.receiveShadow = true; rig.add(cable);
  new Build().add(rod(.09, .2, 24), fixed.get("graphite"), { p: [-1.75, .08, -.86], r: [Math.PI / 2, 0, -.9] }).into(rig);

  const soft = sheet(128, 128); { const c = soft.getContext("2d")!, g = c.createRadialGradient(64, 64, 10, 64, 64, 64); g.addColorStop(0, "rgba(0,0,0,.85)"); g.addColorStop(.55, "rgba(0,0,0,.5)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); } const softMap = new THREE.CanvasTexture(soft);
  type Slot = { m: Machine; shade: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>; up: number; to: number; hush: Record<Job, number>; open: Record<Job, number> };
  const slots: Partial<Record<Name, Slot>> = {}; let current = first, waiting: Name | null = null, closed = false;
  const MAKE: Record<Name, (p: Paint) => Machine | Promise<Machine>> = { "e-bhapa": eBhapa, arati, arm, durbin, gimbal, rupsha };
  /** Reads each new shader's inputs one at a time. The first picture would otherwise read them all at once and hold the page still. */
  const primed = new WeakSet<object>(), prime = async () => { for (const p of [...(r.info.programs ?? [])]) { if (closed) return; if (primed.has(p)) continue; primed.add(p); p.getUniforms(); await breathe(); } };
  const load = async (n: Name) => { const done = () => closed || !!slots[n]; if (done()) return; await breathe(); const m = await MAKE[n](new Paint(LIVERY[n])); await breathe(); if (done()) return; await r.compileAsync(m.root, cam, scene); await prime(); if (done()) return; m.root.visible = false; const g = group(spinner, [0, TOP, 0]); g.add(m.root); const shade = new THREE.Mesh(new THREE.PlaneGeometry(...m.foot), new THREE.MeshBasicMaterial({ map: softMap, transparent: true, depthWrite: false, opacity: 0 })); shade.rotation.x = -Math.PI / 2; shade.position.y = .006; g.add(shade); slots[n] = { m, shade, up: host.standing && n === first ? 1.45 : 0, to: 0, hush: { ...calm }, open: { ...calm } }; };

  const shot: Shot = { x: .66, y: .72, size: .62, az: .5, el: .36, open: { ...calm }, hush: { ...calm }, remote: 1 }; let goal: Shot = { ...shot };
  let sx = 0, sy = 0, held: "stick" | "dial" | "table" | null = null, keyed = false, free = 0, spin = -.5, vs = 0, clock = 0, slot = LINEUP.indexOf(first), nudge = 0, said = "";
  const W = { w: 1, h: 1 };
  const frame = () => {
    // Perspective camera on a sphere around the turntable, then shifted so the turntable lands where the page asked.
    const s = shot, dist = 3.92 / (2 * Math.tan(cam.fov * Math.PI / 360) * Math.max(.05, s.size)); cam.position.set(Math.sin(s.az) * Math.cos(s.el) * dist, .7 + Math.sin(s.el) * dist, Math.cos(s.az) * Math.cos(s.el) * dist); cam.lookAt(0, .7, 0);
    cam.aspect = W.w / W.h; cam.setViewOffset(W.w, W.h, (.5 - s.x) * W.w, (.5 - s.y) * W.h, W.w, W.h);
  };
  const HOPS: Record<Job, number> = { body: 0, muscle: .12, brain: .26, eye: .4 }, back = (k: number) => { const c = 1.35, q = k - 1; return 1 + (c + 1) * q * q * q + c * q * q; };
  /** Everything you hold, and the light behind, follows the machine on the table. */
  const hue = new THREE.Color(STAGE[first]), hueTo = new THREE.Color(), pale = new THREE.Color("#dfeaff"), controls = fixed.get("signal"); controls.color.copy(hue); wireMat.color.copy(hue); rim.color.copy(hue).lerp(pale, .35);
  const tint = (dt: number) => { hueTo.set(STAGE[waiting ?? current]); if (Math.abs(hue.r - hueTo.r) + Math.abs(hue.g - hueTo.g) + Math.abs(hue.b - hueTo.b) < .002) return; hue.lerp(hueTo, still ? 1 : 1 - Math.exp(-5 * dt)); controls.color.copy(hue); wireMat.color.copy(hue); rim.color.copy(hue).lerp(pale, .35); };
  /** Nothing is moving and nobody is asking, so the picture already on the screen is the right one. */
  const REST = 9, resting = () => !!host.small && !held && !keyed && !waiting && free > REST + 1.5 && SK.every((p) => Math.abs(goal[p] - shot[p]) < .001) && JOBS.every((j) => Math.abs(goal.open[j] - shot.open[j]) < .001) && (slots[current]?.up ?? 0) >= 1.45;
  const step = (dt: number) => {
    tint(dt);
    clock += dt; if (!held && !keyed) free += dt; else free = 0;
    // Left alone, the machine shows you what it does. The stick really moves; you can take it at any time.
    if (!still && free > (clock < 6 ? 0 : 2.4)) { const k = Math.min(1, clock < 6 ? clock / 1.6 : (free - 2.4) / 2) * (host.small ? Math.max(0, Math.min(1, (REST - free) / 2)) : 1), tx = Math.sin(clock * .62) * .62 + Math.sin(clock * 1.7) * .2, ty = Math.sin(clock * .83 + .6) * .55 + .25; sx = damp(sx, tx * k, 3, dt); sy = damp(sy, ty * k, 3, dt); }
    else if (!held && !keyed) { sx = damp(sx, 0, 9, dt); sy = damp(sy, 0, 9, dt); }
    if (held !== "table") { vs = damp(vs, current === "arm" ? 0 : sx * .5, 3, dt); if (free > 1) vs += ((current === "arm" ? -.62 : -.62) - Math.atan2(Math.sin(spin + .0), Math.cos(spin))) * .35 * dt * 3; }
    spin += vs * dt; spinner.rotation.y = spin; { const push = Math.min(1, Math.hypot(sx, sy)); pulse.on.value = damp(pulse.on.value, push > .06 ? .35 + push * .65 : 0, 6, dt); pulse.at.value = (pulse.at.value + dt * (.35 + push * 1.5)) % 1; } remote.move(sx, sy, slot, dt, nudge); ev.drive?.(sx, sy);
    for (const n of LINEUP) {
      const q = slots[n]; if (!q) continue; const up = n === current && !waiting; q.to = up ? 1 : 0; q.up = still ? q.to : Math.max(0, Math.min(1.45, q.up + (up ? dt * 1.15 : -dt * 2.6))); if (up && q.up > 1.4) q.up = 1.45; if (!up && q.up > 1) q.up = 1;
      q.m.root.visible = q.up > .001; q.shade.material.opacity = Math.max(0, Math.min(1, q.up * 1.6 - .5)); q.shade.visible = q.shade.material.opacity > .01; if (!q.m.root.visible) continue;
      q.m.move({ x: sx, y: sy, t: clock, dt, still, open: shot.open });
      for (const j of JOBS) { q.open[j] = shot.open[j]; q.hush[j] = shot.hush[j]; } q.m.paint.hush(q.hush);
      for (const p of q.m.parts) { const k = still ? 1 : Math.max(0, Math.min(1, (q.up - HOPS[p.job]) / .85)), e = up ? back(k) : k * k, o = p.when ? Math.max(...p.when.map((j) => q.open[j])) : q.open[p.job], low = -(q.m.tall + .4); p.g.position.set(p.to[0] * o, p.to[1] * o + low * (1 - e), p.to[2] * o); }
      if (n === current && q.m.said !== undefined && q.m.said !== said) { said = q.m.said; ev.said?.(said); }
    }
    under.visible = LINEUP.some((n) => { const u = slots[n]?.up ?? 0; return u > .001 && u < 1.3; }); // only needed while something comes up through the floor, and it costs a whole screen of pixels
    if (waiting) { const old = slots[current]; if (!old || old.up <= .001) { if (slots[waiting]) { current = waiting; waiting = null; } } }
  };
  const SK = ["x", "y", "size", "az", "el", "remote"] as const;
  const ease = (dt: number, now = false) => { const k = now ? 1 : 1 - Math.exp(-7 * dt); for (const p of SK) shot[p] += (goal[p] - shot[p]) * k; for (const j of JOBS) { shot.open[j] += (goal.open[j] - shot.open[j]) * k; shot.hush[j] += (goal.hush[j] - shot.hush[j]) * k; } };
  const draw = () => {  if (!lit) return; frame(); rig.visible = shot.remote > .02; rig.position.x = -(1 - shot.remote) * 7; r.render(scene, cam); if (host.zones) tell(); if (ev.tags) name(); };
  /** The middle of each piece, measured once at rest, then followed. */
  const mids = new WeakMap<object, THREE.Vector3>(), at3 = new THREE.Vector3(); let named = "";
  const name = () => {
    const q = slots[current], out: Tag[] = [], far = Math.max(...JOBS.map((j) => shot.open[j])); if (q && far > .12) for (const j of JOBS) { const p = q.m.parts.find((v) => v.job === j); if (!p) continue; let m = mids.get(p.g); if (!m) { const box = new THREE.Box3().setFromObject(p.g, true); if (box.isEmpty()) continue; m = p.g.worldToLocal(box.getCenter(new THREE.Vector3())); mids.set(p.g, m); } at3.copy(m); p.g.localToWorld(at3).project(cam); out.push([j, (at3.x + 1) / 2, (1 - at3.y) / 2]); }
    const s = out.map((o) => `${o[0]}${o[1].toFixed(3)}${o[2].toFixed(3)}`).join(); if (s !== named) { named = s; ev.tags!(out); }
  };

  const handheld = host.coarse; let lit = false; let raf = 0, last = 0, seen = false, count = 0, late = 0, drops = 0, raises = 0, stuck = 0, spent = 0, beat = 0, skip = 1, turn = 0, soft60 = 1 / 60;
  /** How long one picture takes at best, in ms. It asks the graphics chip whether it has finished between other work, so the page never stands still for it; the best of a few ignores whatever else is going on. */
  const cost = async (n = 4) => {
    const gl = r.getContext() as WebGL2RenderingContext, ch = new MessageChannel(), turn = () => new Promise<void>((ok) => { ch.port1.onmessage = () => ok(); ch.port2.postMessage(0); }); let best = 1e3;
    for (let i = 0; i < n && !closed; i++) {
      const t = performance.now(); r.shadowMap.needsUpdate = i % 2 === 0; draw(); const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); if (!f) return 10;
      while (!closed && !gl.isContextLost() && gl.getSyncParameter(f, gl.SYNC_STATUS) !== gl.SIGNALED && performance.now() - t < 400) await turn();
      gl.deleteSync(f); best = Math.min(best, performance.now() - t); await new Promise((ok) => setTimeout(ok));
    } ch.port1.close(); return best;
  };
  /** Picks the sharpness once, before anything is shown, so it never has to change under someone's hand. */
  const tune = async () => {
    if (host.small) { skip = 2; return; } // it would only tell us what we know, by doing the thing that hurts
    await cost(1); let c = await cost(1); if (c > 80) c = Math.min(c, await cost(2)); // one slow answer may only mean the page is still loading
    if (c <= 80) { // one sum, one change, one check: the page is opening, and every picture drawn here is one it has to wait behind
      const next = Math.max(least, Math.min(top, dpr * Math.sqrt(11 / Math.max(1, c)))); if (Math.abs(next / dpr - 1) > .1) { dpr = next; r.setPixelRatio(dpr); size(); c = await cost(1); } skip = c > 9 ? 2 : 1; if (c > 18 && dpr <= least + .01) ev.weak?.(); return;
    }
    dpr = least; r.setPixelRatio(dpr); size(); skip = 2; // no point measuring a crawl more carefully
  };
  /** The first guess is made while the page is still loading, so it can come out blurry. Once things have run smoothly for two seconds, see if there is room for a sharper picture. */
  const sharpen = async () => { const c = await cost(4), next = Math.min(top, dpr * Math.sqrt(11 / c)); if (closed || held) return; if (c < 8) skip = 1; if (next < dpr * 1.12) return; dpr = next; r.setPixelRatio(dpr); size(); };
  /** Whoever has scrolled on is reading something else. Leave the computer to them. */
  const inView = async () => { while (!seen && !closed) await new Promise((ok) => { setTimeout(ok, 200); }); };
  /** Loads the other machines while nobody is waiting, and draws each once into a single pixel so its first entrance doesn't stutter. */
  const warm = async () => {
    if (ev.dial || host.small) return; // a project page has one machine, and its dial pulls it apart
    await host.touched(); // the other five wait until somebody is playing: loading them held the page up while people were reading
    for (const n of LINEUP) { await inView(); if (closed) return; if (n in slots) continue; await new Promise<void>((ok) => { const f = () => ok(); if (typeof requestIdleCallback === "function") setTimeout(() => requestIdleCallback(f, { timeout: 2500 }), 700); else setTimeout(f, 1100); }); await load(n).catch(() => {}); const q = slots[n]; if (closed || !q || n === current) continue; const was = q.m.root.visible; q.m.root.visible = true; r.setScissor(0, 0, 1, 1); r.setScissorTest(true); r.render(scene, cam); r.setScissorTest(false); q.m.root.visible = was; draw(); } };
  /** Never more than two pictures waiting on the graphics chip. Without this a busy chip collects a queue of them, then the page freezes for half a second while it clears. */
  const gl2 = r.getContext() as WebGL2RenderingContext, queue: WebGLSync[] = [];
  const busy = () => { while (queue.length && gl2.getSyncParameter(queue[0], gl2.SYNC_STATUS) === gl2.SIGNALED) gl2.deleteSync(queue.shift()!); return queue.length > 1 && !gl2.isContextLost(); };
  /** Waits for the chip to finish what it has, without holding up the page. Two seconds at most. */
  const settled = () => new Promise<void>((ok) => { const f = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0), t = performance.now(); gl2.flush(); const look = () => { if (!f || closed || gl2.isContextLost() || performance.now() - t > 2000 || gl2.getSyncParameter(f, gl2.SYNC_STATUS) === gl2.SIGNALED) { if (f) gl2.deleteSync(f); ok(); } else setTimeout(look, 12); }; look(); });
  const loop = (n: number) => {
    raf = seen ? requestAnimationFrame(loop) : 0; const gap = n - last;
    // Fast screens on slow chips: an even half rate looks smoother than an uneven full one.
    if (skip === 2 && gap < 14 && (turn ^= 1)) return;
    // On a phone the page comes first. Unless somebody has hold of the remote, thirty pictures a second is plenty, and the rest of the chip is left for scrolling.
    const calm = handheld && !held && free > 1.2; if (calm && gap < 24) return;
    if (busy()) return;
    if (resting()) { last = n; return; }
    last = n; const dt = Math.min(.05, gap / 1000); soft60 += (dt - soft60) * .25; const d = Math.abs(dt - soft60) < .006 ? soft60 : dt;
    const sub = d > .02 ? 2 : 1; for (let i = 0; i < sub; i++) step(d / sub); ease(d); if (++beat % (calm || host.small ? 3 : 2) === 0) r.shadowMap.needsUpdate = true; draw(); { const f = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0); if (f) queue.push(f); gl2.flush(); }
    // The last resort, twice at most: a chip that was quick while loading and isn't now.
    if (clock > 2 && gap < 1000) { count++; spent += calm ? gap / 2 : gap; if (gap > (calm ? 52 : 34)) late++; if (gap > 110) stuck++; if (count >= 120) { if (stuck > 60 && dpr <= least) { ev.slow?.(); return; } if (late < 6 && dpr < top - .05 && raises < 6 && !held) { raises++; void sharpen(); } if ((late > 70 || spent > 3400) && drops < 3) { drops++; if (dpr > least + .01) { dpr = Math.max(least, dpr * .84); r.setPixelRatio(dpr); size(); } else skip = 2; } count = late = stuck = spent = 0; } }
  };
  const settle = () => { if (!still) return; r.shadowMap.needsUpdate = true; for (let i = 0; i < 90; i++) step(1 / 60); ease(1, true); draw(); };
  const size = () => { const q = host.size(); W.w = Math.max(1, q.w); W.h = Math.max(1, q.h); r.setSize(W.w, W.h, host.styled); r.shadowMap.needsUpdate = true; draw(); };
  const start = () => { if (!raf && seen && !still) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  // Hands. Only the controls and the turntable can be grabbed; everywhere else the page scrolls as usual.
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), sph = new THREE.Sphere(), hit = new THREE.Vector3(); let px = 0, py = 0, ax = 0, ay = 0, moved = 0;
  const pick = (e: Hand): Zone | null => {
    ndc.set(e.u * 2 - 1, 1 - e.v * 2); ray.setFromCamera(ndc, cam);
    if (rig.visible) for (const z of ["button", "stick", "dial"] as const) { const [c, rad] = remote.zones[z]; sph.center.copy(c); remote.root.localToWorld(sph.center); sph.radius = rad * (e.type === "touch" ? 1.45 : 1); if (ray.ray.intersectSphere(sph, hit)) return z; }
    sph.center.set(0, 1.05, 0); sph.radius = 1.5; return ray.ray.intersectSphere(sph, hit) ? "table" : null;
  };
  const show = (n: Name) => { if (n === current && !waiting) return; if (n === waiting) return; waiting = n; slot += hop(slot, LINEUP.indexOf(n)); ev.change?.(n); void load(n).then(settle).catch(() => { waiting = null; ev.change?.(current); }); settle(); start(); };
  const turnDial = (d: number) => { if (ev.dial) { slot += d; ev.dial(d); settle(); start(); } else show(LINEUP[(LINEUP.indexOf(waiting ?? current) + d + LINEUP.length) % LINEUP.length]); };
  const down = (e: Hand) => { const z = pick(e); if (!z) return; ev.touched?.(); px = e.x; py = e.y; ax = sx * 90; ay = -sy * 90; moved = 0; if (z === "button") { remote.push(); ev.pressed?.(); slots[current]?.m.press?.(); settle(); return; } held = z; host.hold(z, e.id); host.cursor("grabbing"); };
  const move = (e: Hand) => {
    if (!held) { if (e.type === "mouse") { const z = pick(e); host.cursor(z === "button" ? "pointer" : z ? "grab" : ""); } return; }
    const dx = e.x - px, dy = e.y - py; px = e.x; py = e.y; moved += Math.abs(dx) + Math.abs(dy);
    if (held === "stick") { ax += dx; ay += dy; const m = Math.max(1, Math.hypot(ax, ay) / 72); sx = Math.max(-1, Math.min(1, ax / m / 72)); sy = Math.max(-1, Math.min(1, -ay / m / 72)); }
    else if (held === "dial") { nudge += (dx + dy * .3) * .9; if (Math.abs(nudge) > STEP * .55) { const s = Math.sign(nudge); nudge -= s * STEP; turnDial(s); } }
    else { spin += dx * .009; vs = Math.max(-6, Math.min(6, dx * .5)); }
    if (still) settle();
  };
  const up = () => { if (held === "dial" && moved < 5) turnDial(1); held = null; nudge = 0; host.hold(null); host.cursor(""); settle(); };
  /** Tells a far-away page where things can be grabbed. */
  const rad3 = new THREE.Vector3(), mid3 = new THREE.Vector3(); let told = "";
  const tell = () => {
    if (!host.zones || !lit) return; const z: Partial<Record<Zone, [number, number, number]>> = {};
    const put = (n: Zone, c: THREE.Vector3, rad: number) => { rad3.set(rad, 0, 0).applyQuaternion(cam.quaternion).add(c).project(cam); const m = c.project(cam); z[n] = [(m.x + 1) / 2, (1 - m.y) / 2, Math.abs(rad3.x - m.x) / 2 * W.w / W.h]; };
    if (shot.remote >= .9) for (const n of ["button", "stick", "dial"] as const) put(n, remote.root.localToWorld(mid3.copy(remote.zones[n][0])), remote.zones[n][1] * 1.45);
    put("table", mid3.set(0, 1.05, 0), 1.5); const s = Object.values(z).flat().map((v) => v.toFixed(2)).join(); if (s !== told) { told = s; host.zones(z); }
  };
  host.place?.(cvs); size(); const unwatch = host.watch(size, (yes) => { seen = yes; start(); }); host.hands({ down, move, up });
  // Nothing is drawn until the shaders are ready, so they can be built in the background instead of freezing the page.
  void load(first).then(() => r.compileAsync(scene, cam)).then(prime).then(inView).then(() => { if (closed) return; lit = true; slots[first]!.m.root.visible = true; draw(); return settled(); }).then(async () => { await inView(); if (closed) return; if (!still) await tune(); if (closed) return; ev.ready?.(); settle(); start(); void warm(); });
  return {
    spot() { if (!lit || shot.remote < .9) return null; const v = remote.root.localToWorld(remote.zones.stick[0].clone()).project(cam); return [(v.x + 1) / 2 * W.w, (1 - v.y) / 2 * W.h]; },
    shoot(dt, x, y, s) { const q = slots[first]; if (!q) throw new Error("not built yet"); lit = keyed = true; free = 0; sx = x; sy = y; goal = s; ease(1, true); step(dt); q.m.root.visible = true; r.shadowMap.needsUpdate = true; draw(); },
    show, aim(s, now) { goal = s; if (now || still) { ease(1, true); draw(); } },
    stick(x, y) { keyed = true; sx = x; sy = y; ev.touched?.(); settle(); }, release() { keyed = false; settle(); },
    press() { remote.push(); ev.pressed?.(); slots[current]?.m.press?.(); settle(); }, key(k) { slots[current]?.m.key?.(k); },
    dispose() { closed = true; seen = false; cancelAnimationFrame(raf); unwatch(); scene.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); fixed.dispose(); for (const q of Object.values(slots)) q?.m.paint.dispose(); env.dispose(); r.dispose(); if (host.styled) cvs.remove(); },
  };
}
