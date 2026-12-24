import { test, expect } from "@playwright/test";

/** The drawings at the top of a note were once squeezed to a dot on a phone, with the caption one word wide. */
for (const width of [360, 1440]) test(`a drawn note opens at full width, ${width}`, async ({ page }) => {
  await page.setViewportSize({ width, height: 800 });
  for (const slug of ["dhara", "the-frame-age-problem", "what-thirty-minutes-of-sitting-still-taught-us"]) {
    await page.goto(`/notes/${slug}/`);
    const art = await page.locator(".note-drawn .note-art").boundingBox(), words = await page.locator(".note-drawn figcaption").boundingBox();
    expect(art!.width).toBeGreaterThan(width * .5); expect(words!.width).toBeGreaterThan(200);
  }
});
test("every note on the Notes page has a cover, and no two icons are the same", async ({ page }) => {
  await page.goto("/notes/");
  expect(await page.locator(".folio li .glass:not(:has(img, svg))").count()).toBe(0);
  const icons = await page.locator(".folio .glass > .picto").evaluateAll((els) => els.map((e) => e.innerHTML)); expect(new Set(icons).size).toBe(icons.length);
});
test("the film on the front page waits to be asked, then plays with its sound on", async ({ page }) => {
  const asked: string[] = []; page.on("request", (r) => { if (/the-wire.*mp4/.test(r.url())) asked.push(r.url()); });
  await page.goto("/"); const film = page.locator("#film"); await film.scrollIntoViewIfNeeded(); await page.waitForTimeout(600); expect(asked).toEqual([]);
  await film.getByRole("button", { name: "Play" }).click(); await expect(film.getByRole("button", { name: "Play" })).toHaveCount(0);
  await expect.poll(() => film.locator("video").evaluate((v: HTMLVideoElement) => !v.muted && v.controls && v.readyState >= 1 && Math.round(v.duration)), { timeout: 30_000 }).toBe(59);
});
test("the sleepy driver's alarm needs both repairs", async ({ page }) => {
  await page.goto("/work/drowsy-driver/"); const x = page.locator(".x").first(), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("It never goes off", { timeout: 20_000 });
  const colours = x.getByRole("button", { name: "Give it the colours" }), blink = x.getByRole("button", { name: "Forgive a blink" });
  await colours.click(); await expect(say).toContainText("Still quiet"); await expect(colours).toHaveAttribute("aria-pressed", "true");
  await blink.click(); await expect(say).toContainText("It goes off at 3.2 seconds"); await expect(colours).toHaveAttribute("aria-pressed", "true");
  await colours.click(); await expect(say).toContainText("half the time it’s sure he’s awake"); await expect(blink).toHaveAttribute("aria-pressed", "true");
});
test("screenshots made on white are shown dark", async ({ page }) => {
  await page.goto("/notes/a-capability-is-only-real/"); const f = await page.locator("figure.plate img").evaluateAll((l) => l.map((i) => getComputedStyle(i).filter)); expect(f.length).toBeGreaterThan(1); for (const x of f) expect(x).toContain("invert");
});
test("the half-minute film is silent until you ask, and starts again when you do", async ({ page }) => {
  await page.goto("/hire/"); const v = page.locator(".half video"), b = page.locator(".half-sound button"); await b.scrollIntoViewIfNeeded(); expect(await v.evaluate((e: HTMLVideoElement) => e.muted)).toBe(true);
  await b.click(); await expect(b).toHaveAttribute("aria-pressed", "true"); expect(await v.evaluate((e: HTMLVideoElement) => e.muted)).toBe(false); await expect(b).toHaveText("Sound off");
  await b.click(); await expect(b).toHaveAttribute("aria-pressed", "false");
});
