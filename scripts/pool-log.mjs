// Cuts the six armed runs out of the public recording, with a few seconds either side. The rows are copied as they are, not rounded or smoothed.
// node scripts/pool-log.mjs path/to/2026-12-15-untethered-auto.csv
import fs from "node:fs";
const rows = fs.readFileSync(process.argv[2], "utf8").trim().split("\n").slice(1), runs = []; let from = -1;
rows.forEach((r, i) => { const on = r.includes(",ARMED,"); if (on && from < 0) from = i; if (from >= 0 && (!on || i === rows.length - 1)) { runs.push(rows.slice(Math.max(0, from - 4), i + 6)); from = -1; } });
fs.writeFileSync("src/data/pool-log.json", JSON.stringify(runs)); console.log(runs.map((r) => r.length).join(" "), "of", rows.length, "rows");
