// The pictures shown when a browser has no WebGL: taken from the live bench, so they can't drift from it.
// Usage: node scripts/bench-stills.mjs http://localhost:3000   (a running site)
import { chromium } from "@playwright/test"; import { mkdtempSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path"; import { execFileSync } from "node:child_process";
const at = process.argv[2] ?? "http://localhost:3000", tmp = mkdtempSync(join(tmpdir(), "stills-"));
const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=gl", "--enable-gpu", "--ignore-gpu-blocklist"] }), p = await b.newPage({ viewport: { width: 1920, height: 1120 } });
await p.goto(at); await p.waitForSelector('.bench[data-state="ready"]'); await p.addStyleTag({ content: ".bar, .bench-flow, nextjs-portal { visibility: hidden !important }" });
for (const id of ["e-bhapa", "arati", "arm", "durbin", "gimbal", "rupsha"]) { await p.click(`[data-id="${id}"]`); await p.waitForTimeout(4200); const f = join(tmp, `${id}.png`); await p.locator(".stage-view").screenshot({ path: f }); execFileSync("magick", [f, "-quality", "84", `public/media/bench/${id}.webp`]); execFileSync("magick", [f, "-gravity", "NorthWest", "-crop", "1020x680+860+330", "+repage", "-quality", "86", `public/media/bench/${id}-card.webp`]); }
await b.close();
