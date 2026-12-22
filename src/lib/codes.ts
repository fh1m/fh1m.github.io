import type { Project } from "@/data/elements";

/** Element (old taxonomy) → the medium label shown on the sheet. */
export const DOMAIN: Record<string, { key: string; label: string }> = {
  water: { key: "water", label: "Water" },
  air: { key: "air", label: "Air" },
  earth: { key: "ground", label: "Ground" },
  fire: { key: "silicon", label: "Silicon" },
};
const PREFIX: Record<string, string> = { water: "UW", air: "AIR", earth: "GND", fire: "SIL" };

/** A stable sheet code per project, numbered in data order within its medium. */
export function codeFor(p: Project, all: Project[]) {
  const same = all.filter((x) => x.element === p.element);
  return `${PREFIX[p.element]}-${String(same.indexOf(p) + 1).padStart(2, "0")}`;
}

/** The evidence tier a status string implies, for the tag colour. */
export function tierFor(status: string) {
  const s = status.toLowerCase();
  if (s.includes("water")) return "water";
  if (s.includes("team")) return "team";
  if (s.includes("sim")) return "sim";
  if (s.includes("paused")) return "paused";
  if (s.includes("private")) return "private";
  if (s.includes("bench")) return "bench";
  return "measured";
}
