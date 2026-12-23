#!/usr/bin/env node
/** Count each project's commits on GitHub, merges left out, into src/data/commits.json with the date. Everyone's commits, not only mine. Needs `gh`: node scripts/count-commits.mjs */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const at = new URL("../src/data/commits.json", import.meta.url), was = JSON.parse(readFileSync(at, "utf8")).projects, projects = {};
for (const [key, { repo }] of Object.entries(was)) {
  const n = execFileSync("gh", ["api", "--paginate", `repos/${repo}/commits?per_page=100`, "-q", ".[] | select((.parents | length) < 2) | .sha"], { encoding: "utf8", maxBuffer: 64 << 20 }).trim().split("\n").filter(Boolean).length;
  projects[key] = { repo, commits: n }; console.log(key, repo, n);
}
writeFileSync(at, JSON.stringify({ taken: new Date().toISOString().slice(0, 10), projects }, null, 2) + "\n");
