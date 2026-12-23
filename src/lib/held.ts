/** xy_held from arati_ws@e47dd387, ported line for line for the parts that commit added, with the same five test inputs. */
export const MAX_AGE = 0.4;
export interface Report { t: number; kind: string; capture: number }
export type Line = "kind" | "back" | "starved" | "held";
export function held(r: Report[]): { ok: boolean; line: Line; why: string } {
  if (r.some((x) => x.kind !== "hold_move")) return { ok: false, line: "kind", why: "Someone else is holding it. That isn’t this pause." };
  const seen: number[] = []; let last: number | null = null;
  for (const x of r) { if (last !== null && x.capture < last) return { ok: false, line: "back", why: "The camera’s clock went backwards. The board restarted." }; if (x.capture !== last) { seen.push(x.t); last = x.capture; } }
  const gaps = seen.slice(1).map((b, i) => b - seen[i]), starved = Math.max(...gaps, r[r.length - 1].t - seen[seen.length - 1], seen[0] - r[0].t);
  if (starved > MAX_AGE) return { ok: false, line: "starved", why: `No new picture for ${starved.toFixed(1)} s. The limit is ${MAX_AGE} s.` };
  return { ok: true, line: "held", why: "Fresh pictures the whole way. It held." };
}
const span = (camera = .12, kind = "hold_move"): Report[] => Array.from({ length: 31 }, (_, i) => ({ t: i * .1, kind, capture: 1000 + camera * Math.floor(i * .1 / camera + 1e-9) }));
export const runs: { id: string; label: string; test: string; r: Report[] }[] = [
  { id: "good", label: "A normal pause", test: "one anchor throughout", r: span() },
  { id: "frozen", label: "The camera freezes", test: "test_a_frozen_camera_capture_is_not_held", r: span().map((x) => ({ ...x, capture: 1000 })) },
  { id: "stall", label: "It freezes for 0.6 s", test: "test_a_camera_stall_inside_the_pause_is_not_held", r: span().map((x, i, a) => i > 9 && i < 16 ? { ...x, capture: a[9].capture } : x) },
  { id: "slow", label: "A slow camera", test: "test_a_slower_camera_than_the_reports_still_holds", r: span(1 / 7.5) },
  { id: "pilot", label: "The pilot takes over", test: "test_the_pilot_s_hold_or_an_unknown_kind_is_not_the_pause", r: span(.12, "pos_hold") },
  { id: "back", label: "The board restarts", test: "test_a_capture_time_going_back_is_not_held", r: span().map((x, i) => i === 20 ? { ...x, capture: 999 } : x) },
];
