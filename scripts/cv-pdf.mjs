#!/usr/bin/env node
/** Print the built /cv page to out/cv/fahim-faisal-cv.pdf with Chromium. Links point at the public site. */
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { serve } from "./serve-out.mjs";

const SITE = "https://fh1m.me";
const OUT = new URL("../out/", import.meta.url).pathname;
const server = await serve();
const { port } = server.address();
// GitHub always has the browser. A laptop that's short of space might not, and that shouldn't stop you looking at the pages.
const browser = await chromium.launch().catch((e) => { if (process.env.CI) throw e; console.log("cv-pdf: skipped, no browser to print with (npx playwright install chromium-headless-shell)"); server.close(); process.exit(0); });
try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
  await page.emulateMedia({ media: "print" });
  await page.goto(`http://127.0.0.1:${port}/cv/`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate((site) => {
    for (const a of document.links) if (a.origin === location.origin) a.href = new URL(a.pathname + a.search + a.hash, site).href;
  }, SITE);
  const file = join(OUT, "cv", "fahim-faisal-cv.pdf");
  await page.pdf({ path: file, format: "A4", printBackground: false, tagged: true, margin: { top: "14mm", bottom: "14mm", left: "15mm", right: "15mm" } });
  console.log(`cv-pdf: wrote ${file}`);
} finally {
  await browser.close();
  server.close();
}
