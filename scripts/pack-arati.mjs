// Turns the team's CAD into public/media/bench/arati.bin.
//   python3 arati_ws/tools/site/step_to_glb.py Arati_final.step -o final.glb      (that repo's tool; the STEP itself isn't published here)
//   node scripts/pack-arati.mjs final.glb
// Source: Arati_final.step, exported from Onshape on 22 December 2026, 74 solids, sha256 d3365e0f…
// The export merges most of the hull into one body, so touching surfaces are welded and split into the 53 pieces that really are separate.
// Each piece is thinned to within ERR of the original surface, given a job and a finish, and joined with its neighbours.
// Output is gzip: u32 header length, JSON header, u32 indices, i16 positions (1/60 mm), i8 normals.
import fs from "node:fs";
import zlib from "node:zlib";
import { MeshoptSimplifier as S } from "meshoptimizer";
const ERR = .16, MID = [11.5, -33, 22.3]; // mm; the hull's own axis, and half its length
const MARK = 2694035808;
const f = process.argv[2]; if (!f) throw new Error("Give the path to final.glb");
const b = fs.readFileSync(f), jn = b.readUInt32LE(12), J = JSON.parse(b.subarray(20, 20 + jn)), base = 28 + jn;
const read = (i, w, A) => { const a = J.accessors[i], v = J.bufferViews[a.bufferView], s = base + (v.byteOffset ?? 0) + (a.byteOffset ?? 0); return new A(b.buffer.slice(b.byteOffset + s, b.byteOffset + s + a.count * w * A.BYTES_PER_ELEMENT)); };
const mul = (a, c) => { const o = Array(16).fill(0); for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) o[i * 4 + k] += c[i * 4 + j] * a[j * 4 + k]; return o; };
const ONE = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], bodies = [];
(function walk(ids, M) { for (const i of ids) { const n = J.nodes[i], m = n.matrix ? mul(M, n.matrix) : M; if (n.mesh !== undefined) bodies.push([m, J.meshes[n.mesh].primitives]); if (n.children) walk(n.children, m); } })(J.scenes[0].nodes, ONE);

// Weld each body, then walk its triangles to find the pieces.
const pieces = [];
for (const [m, prims] of bodies) {
  const P = [], N = [], T = [];
  for (const p of prims) { const v = read(p.attributes.POSITION, 3, Float32Array), n = read(p.attributes.NORMAL, 3, Float32Array), ix = read(p.indices, 1, J.accessors[p.indices].componentType === 5125 ? Uint32Array : Uint16Array), at = P.length / 3; for (let i = 0; i < v.length; i += 3) for (let a = 0; a < 3; a++) { P.push((m[a] * v[i] + m[4 + a] * v[i + 1] + m[8 + a] * v[i + 2] + m[12 + a]) * 1000); N.push(m[a] * n[i] + m[4 + a] * n[i + 1] + m[8 + a] * n[i + 2]); } for (const k of ix) T.push(k + at); }
  const seen = new Map(), up = [], find = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, w = new Uint32Array(P.length / 3);
  for (let i = 0; i < w.length; i++) { const k = [0, 1, 2].map((a) => Math.round(P[i * 3 + a] / .002)).join(); let q = seen.get(k); if (q === undefined) { seen.set(k, q = up.length); up.push(q); } w[i] = q; }
  for (let t = 0; t < T.length; t += 3) { const a = find(w[T[t]]); up[find(w[T[t + 1]])] = a; up[find(w[T[t + 2]])] = find(a); }
  const by = new Map(); for (let t = 0; t < T.length; t += 3) { const r = find(w[T[t]]); (by.get(r) ?? by.set(r, []).get(r)).push(T[t], T[t + 1], T[t + 2]); }
  for (const tri of by.values()) { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const i of tri) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], P[i * 3 + a]); hi[a] = Math.max(hi[a], P[i * 3 + a]); } pieces.push({ P, N, tri, mid: lo.map((v, a) => (v + hi[a]) / 2), size: hi.map((v, a) => v - lo[a]).reduce((a, v) => a * (v + 1), 1) }); }
}
pieces.sort((a, c) => c.size - a.size); // biggest box first; the numbers in G are places in this order
const list = pieces, sum = pieces.map((p) => p.mid.map(Math.round).join()).join(" "); let mark = 0; for (const c of sum) mark = (mark * 31 + c.charCodeAt(0)) >>> 0;
if (pieces.length !== 53 || mark !== MARK) throw new Error(`Not the CAD this was written for (${pieces.length} pieces, mark ${mark}). Look at the pieces again before trusting G.`);

// piece numbers -> [group, finish]. Groups are what comes apart; "p-" groups are the propellers, which turn.
const G = {
  hull: { red: [0] }, nose: { graphite: [14] },
  "wing-l": { shell: [1], steel: [11, 45] }, "wing-r": { shell: [2], steel: [10, 12] },
  box: { tint: [3], graphite: [31, 51] }, frames: { graphite: [23, 24, 47, 48, 49, 50] }, belly: { graphite: [13, 46] },
  inside: { board: [15, 32, 44], graphite: [4, 5, 37, 38], steel: [6, 52] },
  "t-axial": { graphite: [9], steel: [39] }, "p-axial": { signal: [18] },
  "t-vs": { graphite: [28, 33], steel: [42] }, "p-vs": { signal: [22] }, "t-vb": { graphite: [27, 34], steel: [43] }, "p-vb": { signal: [21] },
  "t-ls": { graphite: [25, 36], steel: [40] }, "p-ls": { signal: [20] }, "t-lb": { graphite: [26, 35], steel: [41] }, "p-lb": { signal: [19] },
  "t-rl": { graphite: [8], steel: [30] }, "p-rl": { signal: [16] }, "t-rr": { graphite: [7], steel: [29] }, "p-rr": { signal: [17] },
};
const named = Object.values(G).flatMap((m) => Object.values(m).flat()); for (let i = 0; i < list.length; i++) if (named.filter((v) => v === i).length !== 1) throw new Error(`Piece ${i} needs exactly one group`);
await S.ready;
const OP = [], ON = [], OI = [], groups = [];
for (const [name, mats] of Object.entries(G)) for (const [mat, ids] of Object.entries(mats)) {
  const start = OI.length, seen = new Map();
  for (const id of ids) {
    const { P, N, tri } = list[id], own = new Map(), p = [], nn = [], ix = tri.map((v) => { let k = own.get(v); if (k === undefined) { own.set(v, k = p.length / 3); for (let a = 0; a < 3; a++) { p.push(P[v * 3 + a] - MID[a]); nn.push(N[v * 3 + a]); } } return k; });
    const small = name.startsWith("p-") ? .1 : /^(inside|t-|box|belly)/.test(name) ? .35 : name === "hull" ? .24 : ERR;
    const [r] = S.simplifyWithAttributes(new Uint32Array(ix), new Float32Array(p), 3, new Float32Array(nn), 3, [.6, .6, .6], null, 0, small, ["ErrorAbsolute"]);
    for (const v of r) { const key = id * 1e6 + v; let k = seen.get(key); if (k === undefined) { seen.set(key, k = OP.length / 3); for (let a = 0; a < 3; a++) { OP.push(Math.round(p[v * 3 + a] * 60)); ON.push(Math.round(nn[v * 3 + a] * 127)); } } OI.push(k); }
  }
  groups.push({ name, mat, start, count: OI.length - start });
}
let head = JSON.stringify({ v: OP.length / 3, i: OI.length, mm: 1 / 60, groups }); while (head.length % 4) head += " ";
const h = Buffer.alloc(4); h.writeUInt32LE(head.length);
const raw = Buffer.concat([h, Buffer.from(head), Buffer.from(new Uint32Array(OI).buffer), Buffer.from(new Int16Array(OP).buffer), Buffer.from(new Int8Array(ON).buffer)]), z = zlib.gzipSync(raw, { level: 9 });
fs.writeFileSync("public/media/bench/arati.bin", z);
console.log(`${OI.length / 3} triangles, ${OP.length / 3} vertices, ${(raw.length / 1e6).toFixed(2)} MB raw, ${(z.length / 1e3).toFixed(0)} kB sent`); for (const g of groups) console.log(g.name, g.mat, g.count / 3);
