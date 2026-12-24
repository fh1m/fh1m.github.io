/**
 * Sets pictures in rows the way a printer would: every row runs from one edge to the other, everything in it is the same height, and nothing is left over on a line of its own.
 * `r` is width over height, `h` the picture's own height in pixels. `aim` is the height a row should have, as a share of the width it fills.
 */
export interface Shape { r: number; h: number }
/** The widest a row gets, on a 1920 screen. */
const WIDEST = 1813;
export function rows<T extends Shape>(items: T[], aim: number, most = 5): T[][] {
  const n = items.length; if (n < 2) return items.length ? [items] : [];
  const cost = (from: number, to: number) => {
    const row = items.slice(from, to), high = 1 / row.reduce((s, x) => s + x.r, 0), soft = Math.max(0, high * WIDEST / Math.min(...row.map((x) => x.h)) - 1); // prefers company to being stretched
    return Math.log(high / aim) ** 2 + soft * 3 + (row.length === 1 && row[0].r < 3 ? 4 : 0) // a long strip can have a row to itself;
  };
  const best = [0, ...Array(n).fill(Infinity)] as number[], cut = Array(n + 1).fill(0) as number[];
  for (let to = 1; to <= n; to++) for (let from = Math.max(0, to - most); from < to; from++) { const c = best[from] + cost(from, to); if (c < best[to]) { best[to] = c; cut[to] = from; } }
  const out: T[][] = []; for (let to = n; to > 0; to = cut[to]) out.unshift(items.slice(cut[to], to)); return out;
}
/** Two upright pictures can't fill a page without towering over it. Such a row keeps its height and puts its words beside it. */
export const narrow = (row: Shape[], tallest = .36) => { const high = 1 / row.reduce((s, x) => s + x.r, 0); return high > tallest || high * 1360 > Math.min(...row.map((x) => x.h)) * 1.01; };
