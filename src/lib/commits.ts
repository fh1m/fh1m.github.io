import { readFileSync } from "node:fs";
/** The log as the pages use it while they are built. The words are always the ones in the file: nothing here is retyped (scripts/commit-log.mjs). */
interface File { taken: string; first: string; repos: string[]; rows: [number, number, string, string][] }
export const log = JSON.parse(readFileSync("public/data/commits.json", "utf8")) as File;
export interface Commit { hash: string; repo: string; says: string; at: Date; href: string }
const zero = Date.parse(log.first + "Z"), byHash = new Map(log.rows.map((r) => [r[2], r]));
export const commit = (hash: string): Commit => { const r = byHash.get(hash) ?? log.rows.find((x) => x[2].startsWith(hash) || hash.startsWith(x[2])); if (!r) throw new Error(`no public commit ${hash}`); return { hash: r[2], repo: log.repos[r[1]], says: r[3], at: new Date(zero + r[0] * 60000), href: `https://github.com/${log.repos[r[1]]}/commit/${r[2]}` }; };
/** Dates are kept as the clock on the wall had them, so they are read back in UTC. */
const D = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }), T = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
export const day = (c: Commit) => D.format(c.at), time = (c: Commit) => T.format(c.at);
const NUM = ["no", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"], w = (n: number, unit: string) => `${NUM[n] ?? n} ${unit}${n === 1 ? "" : "s"} later`;
export const gap = (a: Commit, b: Commit) => { const m = Math.round((+b.at - +a.at) / 60000); return m < 90 ? w(m, "minute") : m < 60 * 36 ? w(Math.round(m / 60), "hour") : m < 1440 * 45 ? w(Math.round(m / 1440), "day") : m < 1440 * 700 ? w(Math.round(m / 1440 / 30.4), "month") : w(Math.round(m / 1440 / 365), "year"); };
/** For quoting: without the "fix(vision):" in front, and without the pull request number behind. Nothing else is touched, spelling included. */
export const bare = (s: string) => s.replace(/^[a-z]+(\([^)]*\))?!?:\s*/, "").replace(/^B-?\d+ -- /, "").replace(/(\s*\((#\d+|B-?\d+)\))+$/g, "").replace(/ -- /g, " – ");
export const hours = Array.from({ length: 24 }, (_, h) => log.rows.filter((r) => new Date(zero + r[0] * 60000).getUTCHours() === h).length);
