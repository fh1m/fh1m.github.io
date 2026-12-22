/** Decoder for hull.arti, the Arati CAD packed by arati_ws tools/site/pack_hull.py (format documented in src/benches/hull.ts). */
export function parseHull(buf: ArrayBuffer) {
  const dv = new DataView(buf);
  if (String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3)) !== "ARTI") throw new Error("not a hull container");
  const version = dv.getUint16(4, true), idxBytes = dv.getUint16(6, true);
  const nv = dv.getUint32(8, true), nt = dv.getUint32(12, true);
  let off = 32, dirs = new Float32Array(0);
  if (version >= 3) { const n = dv.getUint16(off, true); off += 2; dirs = new Float32Array(buf.slice(off, off + n * 12)); off += n * 12; }
  const pos = new Int16Array(buf.slice(off, off + nv * 6)); off += nv * 6;
  const col = version >= 2 ? new Uint8Array(buf.slice(off, off + nv * 3)) : null; if (col) off += nv * 3;
  const parts = version >= 3 ? new Uint8Array(buf.slice(off, off + nv)) : new Uint8Array(nv); if (version >= 3) off += nv;
  const idx = idxBytes === 2 ? new Uint16Array(buf.slice(off, off + nt * 6)) : new Uint32Array(buf.slice(off, off + nt * 12));
  const base = new Float32Array(nv * 3);
  for (let i = 0; i < nv * 3; i++) base[i] = pos[i] / 32767;
  return { base, col, parts, dirs: dirs.length ? dirs : new Float32Array(3), idx };
}
