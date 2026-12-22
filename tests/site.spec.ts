import { test, expect } from "@playwright/test";
import { readdirSync, statSync, readFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = join(process.cwd(), "out");

/** Every built page, as a URL path. */
function pages(dir = OUT): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === "_next" || name === "media" ? [] : pages(p);
    return name === "index.html" ? ["/" + relative(OUT, dir).replace(/\\/g, "/") + (dir === OUT ? "" : "/")] : [];
  }).map((u) => u.replace(/^\/\/$/, "/"));
}
const ALL = pages();
const isRedirect = (path: string) => readFileSync(join(OUT, path, "index.html"), "utf8").includes('http-equiv="refresh"');
const CONTENT = ALL.filter((p) => !isRedirect(p));

test("the build has the expected sections", () => {
  for (const p of ["/", "/work/", "/notes/", "/story/", "/now/", "/cv/", "/lessons/"]) expect(ALL).toContain(p);
  expect(CONTENT.filter((p) => p.startsWith("/notes/")).length).toBeGreaterThan(40);
  expect(existsSync(join(OUT, "cv/fahim-faisal-cv.pdf"))).toBe(true);
});

test("every internal link and image resolves to a built file", () => {
  const missing = new Set<string>();
  for (const p of ALL) {
    const html = readFileSync(join(OUT, p, "index.html"), "utf8");
    for (const [, raw] of html.matchAll(/(?:href|src|poster)="(\/[^"#?]*)/g)) {
      if (raw.startsWith("/_next/")) continue;
      const target = join(OUT, decodeURIComponent(raw));
      const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, "index.html")));
      if (!ok) missing.add(`${p} -> ${raw}`);
    }
  }
  expect([...missing]).toEqual([]);
});

for (const path of CONTENT) {
  test(`renders ${path} without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
    expect(await page.locator("h1").count()).toBe(1);
    const unlabelled = await page.locator("img:not([alt])").count();
    expect(unlabelled).toBe(0);
    expect(errors).toEqual([]);
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("a note is fully readable", async ({ page }) => {
    await page.goto("/notes/the-frame-age-problem/");
    await expect(page.locator("h1")).toHaveText("The frame-age problem");
    expect((await page.locator(".prose").innerText()).length).toBeGreaterThan(3000);
  });
});

test("keyboard: skip link reaches main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("phone width does not scroll sideways", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/", "/notes/the-frame-age-problem/", "/work/arati/", "/cv/", "/story/"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

const DIAGRAM_PAGES = CONTENT.filter((p) => readFileSync(join(OUT, p, "index.html"), "utf8").includes('class="x wide"'));
for (const path of DIAGRAM_PAGES) {
  test(`interactive diagrams mount on ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => ["error", "warning"].includes(m.type()) && m.text().includes("diagram") && errors.push(m.text()));
    await page.goto(path);
    const bodies = page.locator("figure.x .x-body");
    const n = await bodies.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      await bodies.nth(i).scrollIntoViewIfNeeded();
      await expect(bodies.nth(i)).toHaveAttribute("data-state", "ready", { timeout: 10_000 });
    }
    expect(errors).toEqual([]);
  });
}
