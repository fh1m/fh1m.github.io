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
for (const [where, id, file, long] of [["/", "film", "the-wire", 59], ["/work/arati/", "taken-apart", "taken-apart", 41], ["/log/", "film", "the-log", 57], ["/lessons/", "film", "sure", 53]] as const) test(`the film on ${where} waits to be asked, then plays with its sound on`, async ({ page }) => {
  const asked: string[] = []; page.on("request", (r) => { if (r.url().includes(`/${file}`) && r.url().endsWith(".mp4")) asked.push(r.url()); });
  await page.goto(where); const film = page.locator(`#${id}`); await film.scrollIntoViewIfNeeded(); await page.waitForTimeout(600); expect(asked).toEqual([]);
  await film.getByRole("button", { name: "Play" }).click(); await expect(film.getByRole("button", { name: "Play" })).toHaveCount(0);
  await expect.poll(() => film.locator("video").evaluate((v: HTMLVideoElement) => !v.muted && v.controls && v.readyState >= 1 && Math.round(v.duration)), { timeout: 30_000 }).toBe(long);
});
test("one minus sign puts the dot in the ring", async ({ page }) => {
  await page.goto("/work/comma-calib/"); const x = page.locator(".x", { hasText: "Now let it vote" }), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("204 % wrong", { timeout: 20_000 });
  await x.getByRole("button", { name: "One minus sign later" }).click(); await expect(say).toContainText("0.17 % wrong"); await x.getByRole("button", { name: "Video 4" }).click(); await expect(say).toContainText("This is the bad one");
});
test("the rover loses the marker until its camera looks up", async ({ page }) => {
  await page.goto("/work/rupsha/"); const x = page.locator(".x", { hasText: "Drive up to the post" }), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("flickered", { timeout: 20_000 });
  await x.locator("input[type=range]").fill("1.5"); await expect(say).toContainText("It’s lost it"); await x.getByRole("button", { name: "17° up" }).click(); await expect(say).toContainText("Close enough");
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
test("dates are written the way a person says them", async ({ page }) => {
  await page.goto("/now/"); const x = page.locator(".x", { hasText: "My year, one square a day" }).first(); await x.scrollIntoViewIfNeeded(); await expect(x.locator(".readout")).toContainText(/\d{1,2} \w+ 20\d\d: /, { timeout: 20_000 });
  expect(await x.innerText()).not.toMatch(/20\d\d-\d\d-\d\d/);
});
test("the tracker chart says who lost the gate six times", async ({ page }) => {
  await page.goto("/notes/tracking-without-detection/"); const x = page.locator(".x").first(); await x.scrollIntoViewIfNeeded(); await x.getByRole("button", { name: "Bar at 0.15" }).click({ timeout: 20_000 });
  await expect(x).toContainText("It has the gate 45.1% of the time"); await expect(x).toContainText("With no tracker at all, that was 6 times"); await expect(x).toContainText("It came with the bar at 0.60");
});
test("a chart whose picture never comes says so, and nothing else breaks", async ({ page }) => {
  const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message)); await page.route("**/ping-turn.webp", (r) => r.abort());
  await page.goto("/notes/reading-the-ping360/"); await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((f) => setTimeout(f, 80)); } });
  await expect(page.locator(".x", { hasText: "This one didn’t load" }).first()).toBeVisible({ timeout: 20_000 }); expect(errors).toEqual([]);
});
test("the film keeps its number however many mistakes come later", async ({ page }) => {
  await page.goto("/lessons/"); await expect(page.locator("#film")).toContainText("53 of them in 53 seconds");
  const { work } = await import("../src/data/work"), { lessons } = await import("../src/data/lessons"), since = Object.values(work).filter((w) => w.turn).length + lessons.length - 53;
  if (since > 0) { await expect(page.locator("#film")).toContainText("more since then"); console.log(`::notice::${since} new since the film "I was sure". It still works; make it again if you like (Actions, Film).`); }
});
test("a picture lost on the way is asked for again", async ({ page }) => {
  const tries: Record<string, number> = {}; await page.route(/\/media\/.*\.(webp|avif|jpg|png)$/, (r) => { const u = r.request().url(); tries[u] = (tries[u] ?? 0) + 1; return tries[u] === 1 ? r.abort() : r.continue(); });
  await page.goto("/notes/pareidolia/"); const img = page.locator("main figure img").first(); await img.scrollIntoViewIfNeeded(); await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth), { timeout: 15_000 }).toBeGreaterThan(10);
});
