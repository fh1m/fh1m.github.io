// Turns the team's published CAD mesh into public/media/bench/arati.bin.
//   node scripts/pack-arati.mjs /path/to/arati_ws/docs/assets/cad/hull.arti
// Source: Compasless/arati_ws, docs/assets/cad/hull.arti (container version 5: 95 parts, millimetre CAD of 22 December 2026).
// Each part is thinned to within ERR of the original surface, given a job and a finish, and joined with its neighbours.
// Output is gzip: u32 header length, JSON header, u32 indices, i16 positions (1/60 mm), i8 normals.
import fs from "node:fs";
import zlib from "node:zlib";
import { MeshoptSimplifier as S } from "meshoptimizer";
const ERR = .16; // mm
const f = process.argv[2]; if (!f) throw new Error("Give the path to hull.arti");
const b = fs.readFileSync(f); if (b.toString("latin1", 0, 4) !== "ARTI" || b.readUInt16LE(4) !== 5) throw new Error("Expected ARTI version 5");
const V = b.readUInt32LE(8), T = b.readUInt32LE(12), C = [0, 1, 2].map((i) => b.readFloatLE(16 + i * 4)), K = b.readFloatLE(28); let o = 34 + 12 * b.readUInt16LE(32);
const planes = (n, w) => { const a = new Uint32Array(n); for (let k = 0; k < w; k++) for (let i = 0; i < n; i++) a[i] |= b[o + k * n + i] << (8 * k); o += n * w; return a; };
const q = planes(V * 3, 2), P = new Float32Array(V * 3), N = new Float32Array(V * 3);
for (let a = 0; a < 3; a++) for (let i = 0; i < V; i++) P[i * 3 + a] = ((q[a * V + i] << 16 >> 16) / 32767 * K + C[a]) * 1000;
o += V * 3; const part = b.subarray(o, o + V); o += V; for (let a = 0; a < 3; a++) for (let i = 0; i < V; i++) N[i * 3 + a] = b.readInt8(o + a * V + i) / 127; o += V * 3;
const code = planes(T * 3, 4), I = new Uint32Array(T * 3); for (let i = 0, next = 0; i < I.length; i++) I[i] = code[i] === 0 ? next++ : next - code[i];

// part numbers -> [group, finish]. Groups are what comes apart; "p-" groups are the propellers, which turn.
const G = {
  bow: { red: [21] }, stern: { red: [13] },
  window: { graphite: [46, 48], glass: [47], steel: [49] },
  "shell-ru": { shell: [0, 66] }, "shell-rd": { shell: [64, 65] }, "shell-lu": { shell: [69, 71] }, "shell-ld": { shell: [68, 70] },
  skids: { steel: [36, 37, 38, 40] },
  lid: { tint: [27], graphite: [24, 42], steel: [25, 63], glass: [26] },
  ends: { graphite: [17, 22, 29, 30], tint: [28] },
  inside: { board: [52, 55, 57, 60, 91], graphite: [4, 5, 10, 12, 31, 34, 41, 43, 44, 45, 50, 54, 58, 61, 80, 81], steel: [32, 33, 35, 39, 51, 53, 56, 92], rubber: [59, 62, 67] },
  "t-axial": { graphite: [14, 7], steel: [1] }, "p-axial": { signal: [86] },
  "t-vs": { graphite: [11, 8], steel: [18, 2] }, "p-vs": { signal: [84] }, "t-vb": { graphite: [20, 9], steel: [23, 3] }, "p-vb": { signal: [72] },
  "t-ls": { graphite: [6, 75], steel: [74, 76] }, "p-ls": { signal: [73] }, "t-lb": { graphite: [19, 78], steel: [77, 79] }, "p-lb": { signal: [85] },
  "t-rl": { graphite: [16, 89, 94], steel: [82] }, "p-rl": { signal: [83] }, "t-rr": { graphite: [15, 90, 93], steel: [88] }, "p-rr": { signal: [87] },
};
const named = new Set(Object.values(G).flatMap((m) => Object.values(m).flat())), n = part.reduce((a, v) => Math.max(a, v), 0) + 1; for (let i = 0; i < n; i++) if (!named.has(i)) throw new Error(`Part ${i} has no group`);
const tris = Array.from({ length: n }, () => []); for (let t = 0; t < T; t++) tris[part[I[t * 3]]].push(I[t * 3], I[t * 3 + 1], I[t * 3 + 2]);
await S.ready;
const OP = [], ON = [], OI = [], groups = [];
for (const [name, mats] of Object.entries(G)) for (const [mat, ids] of Object.entries(mats)) {
  const start = OI.length, seen = new Map();
  for (const id of ids) {
    const own = new Map(), p = [], nn = [], ix = tris[id].map((v) => { let k = own.get(v); if (k === undefined) { own.set(v, k = p.length / 3); p.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]); nn.push(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]); } return k; });
    const small = name.startsWith("p-") ? .08 : ["inside", "ends"].includes(name) ? .4 : ERR;
    const [r] = S.simplifyWithAttributes(new Uint32Array(ix), new Float32Array(p), 3, new Float32Array(nn), 3, [.6, .6, .6], null, 0, small, ["ErrorAbsolute"]);
    for (const v of r) { const key = id * 1e6 + v; let k = seen.get(key); if (k === undefined) { seen.set(key, k = OP.length / 3); for (let a = 0; a < 3; a++) { OP.push(Math.round(p[v * 3 + a] * 60)); ON.push(Math.round(nn[v * 3 + a] * 127)); } } OI.push(k); }
  }
  groups.push({ name, mat, start, count: OI.length - start });
}
let head = JSON.stringify({ v: OP.length / 3, i: OI.length, mm: 1 / 60, groups }); while (head.length % 4) head += " ";
const h = Buffer.alloc(4); h.writeUInt32LE(head.length);
const raw = Buffer.concat([h, Buffer.from(head), Buffer.from(new Uint32Array(OI).buffer), Buffer.from(new Int16Array(OP).buffer), Buffer.from(new Int8Array(ON).buffer)]), z = zlib.gzipSync(raw, { level: 9 });
fs.writeFileSync("public/media/bench/arati.bin", z);
console.log(`${T} -> ${OI.length / 3} triangles, ${OP.length / 3} vertices, ${(raw.length / 1e6).toFixed(2)} MB raw, ${(z.length / 1e3).toFixed(0)} kB sent`); for (const g of groups) console.log(g.name, g.mat, g.count / 3);
