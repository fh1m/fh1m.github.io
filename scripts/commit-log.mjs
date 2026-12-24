// Every public commit with my name on it, for /log/. Messages only: no code is read.
// Usage: node scripts/commit-log.mjs DIR   (DIR gets a bare, tree-less clone of each repository; it can be reused)
import { execFileSync } from "node:child_process"; import { existsSync, mkdirSync, writeFileSync } from "node:fs"; import { join } from "node:path";
const dir = process.argv[2]; if (!dir) throw new Error("say where to keep the clones"); mkdirSync(dir, { recursive: true });
const run = (c, a) => execFileSync(c, a, { encoding: "utf8", maxBuffer: 1 << 28 });
const repos = ["fh1m", "Compasless"].flatMap((o) => JSON.parse(run("gh", ["repo", "list", o, "--limit", "200", "--json", "nameWithOwner,isFork,visibility"]))).filter((r) => !r.isFork && r.visibility === "PUBLIC").map((r) => r.nameWithOwner).sort();
const seen = new Set(), names = [], rows = [];
for (const r of repos) {
  const at = join(dir, r.replace("/", "_")); if (!existsSync(at)) run("gh", ["repo", "clone", r, at, "--", "--bare", "--filter=tree:0", "-q"]);
  const out = run("git", ["-C", at, "log", "--all", "--no-merges", "--format=%h%x1f%an%x1f%ae%x1f%ad%x1f%s", "--date=format:%Y-%m-%dT%H:%M"]);
  for (const line of out.split("\n")) { const [h, an, ae, t, ...s] = line.split("\x1f"); if (!t || !/fh1m|fahim/i.test(an + ae)) continue; const say = s.join(" ").trim(), key = t + say; if (seen.has(key)) continue; if (/claude|anthropic/i.test(say)) continue; // housekeeping for tools, not work seen.add(key); if (!names.includes(r)) names.push(r); rows.push([t, names.indexOf(r), h, say]); }
}
rows.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
// Minutes since the first one, as the clock on the wall had it.
const zero = Date.parse(rows[0][0] + "Z"), pack = rows.map(([t, r, h, s]) => [(Date.parse(t + "Z") - zero) / 60000, r, h, s]);
mkdirSync("public/data", { recursive: true }); writeFileSync("public/data/commits.json", JSON.stringify({ taken: new Date().toISOString().slice(0, 10), first: rows[0][0], repos: names, rows: pack }));
console.log(`${rows.length} commits, ${names.length} repositories`);
