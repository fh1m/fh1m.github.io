/** Shared materials and small shapes. Every machine is built from these, which is why they look like one collection. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export type Job = "body" | "eye" | "brain" | "muscle";
export const JOBS: Job[] = ["body", "eye", "brain", "muscle"];
export type Finish = "ivory" | "graphite" | "rubber" | "steel" | "signal" | "clear" | "lens" | "glass" | "board" | "red" | "shell" | "tint";
/** The blue of everything that moves, or makes something move. Same value as --signal in system.css. */
export const SIGNAL = "#0a68ff";
/** The same blue as paint under the lamps. Tone mapping adds red to a bright blue and turns it violet, so the paint starts greener; on screen it lands on hue 210. */
export const PAINT = "#0077d8";
const SPEC: Record<Finish, THREE.MeshStandardMaterialParameters> = {
  ivory: { color: "#dfe3ea", roughness: .42, metalness: 0 },
  graphite: { color: "#23272f", roughness: .38, metalness: .35 },
  rubber: { color: "#0d0f13", roughness: .82, metalness: 0 },
  steel: { color: "#b9c0cc", roughness: .26, metalness: .95 },
  signal: { color: PAINT, roughness: .36, metalness: 0 },
  clear: { color: "#dfe9ff", roughness: .08, metalness: 0, transparent: true, opacity: .26, depthWrite: false },
  lens: { color: "#05070d", roughness: .06, metalness: .4 },
  glass: { color: "#121826", roughness: .05, metalness: .5 },
  board: { color: "#103a63", roughness: .5, metalness: .15 },
  // Arati's own livery.
  red: { color: "#cf2413", roughness: .34, metalness: 0 },
  shell: { color: "#191e26", roughness: .26, metalness: .2 },
  tint: { color: "#8cc0ea", roughness: .08, metalness: 0, transparent: true, opacity: .3, depthWrite: false },
};
/** A surface you could name with your eyes shut. print: the layers of a 3D print. brush: metal that has been rubbed one way. hide: dimpled leather. */
export type Grain = "print" | "brush" | "hide";
type Look = THREE.MeshStandardMaterialParameters & { grain?: Grain };
/** What one machine is made of, where that differs from the shared kit: by finish, or by finish and job ("ivory/eye"). */
export type Livery = Partial<Record<Finish | `${Finish}/${Job}`, Look>>;
const GRAIN: Record<Grain, number> = { print: 1, brush: 2, hide: 3 };
/** One shader for all three, so a new surface never costs a new compile. It fades out before it gets finer than a pixel. */
const texture = (m: THREE.MeshStandardMaterial, g: Grain) => {
  m.customProgramCacheKey = () => "grain"; m.onBeforeCompile = (sh) => { sh.uniforms.uGrain = { value: GRAIN[g] };
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vG;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvG = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vG; uniform float uGrain;\nfloat gHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }").replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
      if (uGrain < 1.5) { float y = vG.y * 34., k = 1. - clamp(fwidth(y) * 1.6, 0., 1.), l = smoothstep(.2, .95, abs(fract(y) - .5) * 2.); diffuseColor.rgb *= 1. - .2 * l * k; roughnessFactor = min(1., roughnessFactor + .3 * l * k); }
      else if (uGrain < 2.5) { vec2 q = vec2(vG.y * 90., vG.z * 90.); float k = 1. - clamp(fwidth(q.x) + fwidth(q.y), 0., 1.), n = gHash(floor(q)); roughnessFactor *= 1. + (n - .5) * .9 * k; diffuseColor.rgb *= 1. + (n - .5) * .14 * k; }
      else { vec3 q = vG * 26.; float k = 1. - clamp((fwidth(q.y) + fwidth(q.z)) * .8, 0., 1.), d = length(fract(vec2(q.z + floor(q.y) * .5, q.y)) - .5); diffuseColor.rgb *= 1. + (smoothstep(.18, .42, d) - .6) * .55 * k; roughnessFactor = clamp(roughnessFactor + (.4 - d) * .5 * k, .2, 1.); }`); };
};
const QUIET = new THREE.Color("#12151b");
const BOTH = new Set<Finish>(["ivory", "graphite", "red", "shell", "steel"]);

/** One set of materials per job, so a machine can go quiet except for the part being talked about. */
export class Paint {
  constructor(private livery: Livery = {}) {}
  private made = new Map<string, { m: THREE.MeshStandardMaterial; base: THREE.Color; job: Job }>();
  get(f: Finish, job: Job = "body") {
    const k = f + job; let e = this.made.get(k);
    if (!e) { const { grain, ...own } = { ...this.livery[f], ...this.livery[`${f}/${job}`] } as Look, m = new THREE.MeshStandardMaterial({ ...SPEC[f], side: BOTH.has(f) ? THREE.DoubleSide : THREE.FrontSide, ...own }); if (grain) texture(m, grain); e = { m, base: m.color.clone(), job }; this.made.set(k, e); }
    return e.m;
  }
  /** 0 = its own colour, 1 = in the background. */
  hush(q: Record<Job, number>) { for (const e of this.made.values()) e.m.color.copy(e.base).lerp(QUIET, q[e.job] * .9); }
  dispose() { for (const e of this.made.values()) e.m.dispose(); }
}

/** Rounded box. Small ones get fewer facets: nobody can count them and there are hundreds. */
const boxes = new Map<string, THREE.BufferGeometry>();
export const box = (w: number, h: number, d: number, r = .04, s = Math.max(w, h, d) < .25 ? 1 : 3) => { const k = [w, h, d, r, s].join(); let g = boxes.get(k); if (!g) boxes.set(k, g = new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001))); return g; }; // the same box is asked for up to two hundred times: treat it as read-only
/** A turned part: outline points are [radius, height]; edges get a small chamfer so they catch the light. */
export function turned(pts: [number, number][], seg = 56, c = .012) {
  const v: THREE.Vector2[] = [];
  pts.forEach(([x, y], i) => {
    const a = pts[i - 1], b = pts[i + 1]; if (!a || !b || x < c) { v.push(new THREE.Vector2(x, y)); return; }
    const la = Math.hypot(a[0] - x, a[1] - y), lb = Math.hypot(b[0] - x, b[1] - y), k = Math.min(c, la / 2.2, lb / 2.2);
    v.push(new THREE.Vector2(x + (a[0] - x) / la * k, y + (a[1] - y) / la * k), new THREE.Vector2(x + (b[0] - x) / lb * k, y + (b[1] - y) / lb * k));
  });
  // Split at every corner so faces stay flat instead of smearing into each other.
  const out: THREE.BufferGeometry[] = []; for (let i = 0; i < v.length - 1; i++) if (v[i].distanceTo(v[i + 1]) > 1e-5) out.push(new THREE.LatheGeometry([v[i], v[i + 1]], seg));
  return merge(out);
}
export const rod = (r: number, h: number, seg = 40, c = .012) => turned([[0, -h / 2], [r, -h / 2], [r, h / 2], [0, h / 2]], seg, c);
export const plate = (shape: THREE.Shape, t: number, bevel = .012) => { const g = new THREE.ExtrudeGeometry(shape, { depth: t - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 28 }); g.translate(0, 0, bevel); g.rotateX(-Math.PI / 2); return g; };
export const wire = (pts: number[][], r = .018, seg = 40) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p as [number, number, number]))), seg, r, 7);
export function rounded(w: number, d: number, r: number) { const s = new THREE.Shape(), x = w / 2, y = d / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2, false); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false); return s; }
export function merge(gs: THREE.BufferGeometry[]) {
  const flat = gs.map((g) => { const f = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(f.attributes)) if (k !== "position" && k !== "normal") f.deleteAttribute(k); f.clearGroups(); return f; });
  return mergeGeometries(flat)!;
}
type At = { p?: number[]; r?: number[]; s?: number };
/** Collects shapes and hands back one mesh per material: a machine is a dozen draw calls, not two hundred.
 *  Shapes are kept as they are and written once, straight into the finished mesh, so nothing is copied on the way. */
export class Build {
  private lots = new Map<THREE.Material, { g: THREE.BufferGeometry; m: THREE.Matrix4 }[]>();
  add(g: THREE.BufferGeometry, m: THREE.Material, { p = [0, 0, 0], r = [0, 0, 0], s = 1 }: At = {}) {
    const at = new THREE.Matrix4().compose(new THREE.Vector3(...p as [number, number, number]), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r as [number, number, number])), new THREE.Vector3(s, s, s));
    (this.lots.get(m) ?? this.lots.set(m, []).get(m)!).push({ g, m: at }); return this;
  }
  into(o: THREE.Object3D) { for (const [m, l] of this.lots) { const mesh = new THREE.Mesh(gather(l), m); mesh.castShadow = !m.transparent; mesh.receiveShadow = true; o.add(mesh); } this.lots.clear(); return o; }
}
function gather(l: { g: THREE.BufferGeometry; m: THREE.Matrix4 }[]) {
  let n = 0; for (const { g } of l) n += (g.index ?? g.attributes.position).count;
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; let o = 0;
  for (const { g, m } of l) {
    const p = g.attributes.position.array, q = g.attributes.normal.array, ix = g.index?.array, c = ix ? ix.length : p.length / 3, e = m.elements, k = Math.hypot(e[0], e[1], e[2]) || 1;
    for (let i = 0; i < c; i++, o += 3) {
      const a = (ix ? ix[i] : i) * 3, x = p[a], y = p[a + 1], z = p[a + 2], u = q[a], v = q[a + 1], w = q[a + 2];
      for (let d = 0; d < 3; d++) { const at = e[d] * x + e[d + 4] * y + e[d + 8] * z + e[d + 12]; P[o + d] = at; if (at < lo[d]) lo[d] = at; if (at > hi[d]) hi[d] = at; N[o + d] = (e[d] * u + e[d + 4] * v + e[d + 8] * w) / k; }
    }
  }
  const out = new THREE.BufferGeometry(); out.setAttribute("position", new THREE.BufferAttribute(P, 3)); out.setAttribute("normal", new THREE.BufferAttribute(N, 3));
  // The box is already known, so the first picture needn't walk every point again to find the size.
  const mid = new THREE.Vector3((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2); out.boundingSphere = new THREE.Sphere(mid, Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2); return out;
}
export const group = (parent?: THREE.Object3D, p: number[] = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(p[0], p[1], p[2]); parent?.add(g); return g; };

/** Short blue strokes: water leaving a thruster, sound leaving a sensor. One draw call however many there are. */
export class Dashes {
  mesh: THREE.InstancedMesh; private n = 0; private o = new THREE.Object3D(); private u = new THREE.Vector3(); private w = new THREE.Vector3();
  constructor(m: THREE.Material, private max: number) { this.mesh = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.011, .15, 3, 8), m, max); this.mesh.frustumCulled = false; this.mesh.count = 0; }
  begin() { this.n = 0; }
  /** `d` along the direction from the origin, `a` and `b` to the sides of it. */
  put(from: THREE.Vector3, dir: THREE.Vector3, d: number, a: number, b: number, size: number) {
    if (this.n >= this.max || size < .02) return; const { o, u, w } = this; u.set(dir.y, dir.z, dir.x); w.crossVectors(dir, u);
    o.position.copy(from).addScaledVector(dir, d).addScaledVector(u, a).addScaledVector(w, b); o.quaternion.setFromUnitVectors(THREE.Object3D.DEFAULT_UP, dir); o.scale.set(size, .4 + size, size); o.updateMatrix(); this.mesh.setMatrixAt(this.n++, o.matrix);
  }
  end() { this.mesh.count = this.n; this.mesh.visible = this.n > 0; this.mesh.instanceMatrix.needsUpdate = true; }
}

/** What a machine is told each frame. `open` is how far each job is lifted out. */
export interface Drive { x: number; y: number; t: number; dt: number; still: boolean; open: Record<Job, number> }
/** What every machine on the turntable promises. Local axes: +x is forwards, +y is up, 0 is the turntable's top. */
export interface Machine {
  root: THREE.Group; paint: Paint; tall: number; /** Width and depth of the soft shadow where it touches down. */ foot: [number, number];
  /** Groups that come apart, which job each does, and where it goes when lifted out. */
  /** `when` lists the jobs that move it, if they are not just its own. */
  parts: { g: THREE.Group; job: Job; to: [number, number, number]; when?: Job[] }[];
  move(d: Drive): void; press?(): void; key?(k: string): void; said?: string;
}
export const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));

/** A scrap of canvas to paint a texture on. Works on the page and on a worker, which has no document. */
export const sheet = (w: number, h: number) => { const c = typeof document === "undefined" ? new OffscreenCanvas(w, h) as unknown as HTMLCanvasElement : document.createElement("canvas"); c.width = w; c.height = h; return c; };

/** Lets the page answer whoever is touching it before the next piece of work. */
export const breathe = () => new Promise<void>((ok) => { setTimeout(ok); });

/** What the paint reflects. Black and steel are nothing without it, so every place that draws a machine uses the same room. */
function room() {
  // A black room with three softboxes: a neutral one overhead, a tall cold strip behind, a low card in front.
  const s = new THREE.Scene(), card = (w: number, h: number, p: [number, number, number], c: string, k: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  s.background = new THREE.Color("#04060b"); card(9, 5, [-2, 8, 1], "#f4f7ff", 6.5); card(1.6, 9, [-8, 3, -5], "#b4c9ff", 9); card(2.2, 7, [8, 3, -3], "#6f93ff", 4); card(10, 1.2, [0, 1.2, 9], "#dfe8ff", 1);
  return s;
}
export function studio(r: THREE.WebGLRenderer) { const g = new THREE.PMREMGenerator(r), t = g.fromScene(room(), .035); g.dispose(); return t; }
/** The same reflections in three sittings: photograph the room, soften it, then blur it for the rougher paints. The page can answer in between.
 *  It holds back two of three's own steps. If a new version of three renames them, this quietly does it all at once again. */
export async function studioInSteps(r: THREE.WebGLRenderer) {
  const g = new THREE.PMREMGenerator(r), inner = g as unknown as { _applyPMREM?: (t: unknown) => void; _blur?: (t: unknown, s: number) => void }, finish = inner._applyPMREM, soften = inner._blur; if (!finish || !soften) { g.dispose(); return studio(r); }
  inner._applyPMREM = inner._blur = () => {}; const t = g.fromScene(room(), .035); await breathe(); soften.call(g, t, .035); await breathe(); finish.call(g, t); r.setRenderTarget(null); g.dispose(); return t;
}
