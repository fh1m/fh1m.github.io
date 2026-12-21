import { test, expect, type Page } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import config from "../astro.config.mjs";

/** Collect every console error and uncaught exception on a page. */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });
  return errors;
}

/** Visit each page, wait for every explorable to mount, and fail on any console error. */
async function visitAll(page: Page, hrefs: string[]) {
  for (const href of hrefs) {
    const errors = watchErrors(page);
    await page.goto(href);
    const figs = page.locator("figure.x");
    for (let i = 0; i < (await figs.count()); i++) {
      await figs.nth(i).scrollIntoViewIfNeeded();
      await expect(figs.nth(i), `${href} explorable ${i}`).toHaveAttribute("data-ready", "true", { timeout: 15_000 });
    }
    expect(errors, href).toEqual([]);
    page.removeAllListeners("console"); page.removeAllListeners("pageerror");
  }
}

test("observatory: personal entrance, optional Voyager opening, and project navigation", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/?intro");
  await expect(page.locator("#opening")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator("#explore").click();
  await expect(page.locator(".zones.on")).toBeVisible({ timeout: 20_000 });
  const ids = await page.locator(".things [data-focus]").evaluateAll((bs) => [...new Set(bs.map((b) => (b as HTMLElement).dataset.focus!))]);
  const opened = new Set<string>();
  for (const id of ids) {
    await page.evaluate((id) => (document.querySelector(`[data-focus="${id}"]`) as HTMLButtonElement).click(), id);
    const heading = page.locator(`.objpanel[data-obj="${id}"].on h2`);
    await expect(heading, id).toBeVisible();
    opened.add((await heading.textContent())!.trim());
  }
  expect(opened.size).toBe(ids.length);
  for (const z of ["air", "water", "earth", "fire"]) {
    await page.locator(`.zones button[data-zone="${z}"]`).click();
    await expect(page.locator(`.plate[data-plate="${z}"].on`)).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("project deep links reopen the observatory destination after visiting its story", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#mongla");
  const panel = page.locator('.objpanel[data-obj="mongla"].on');
  await expect(page.locator("#main")).toHaveClass(/exploring/);
  await expect(panel.getByRole("heading", { name: "Mongla", exact: true })).toBeVisible();
  await panel.getByRole("link", { name: "The whole story", exact: true }).click();
  await expect(page).toHaveURL(/[/]projects[/]mongla[/]?$/);
  await page.goBack();
  await expect(page).toHaveURL(/[/]#mongla$/);
  await expect(page.locator('.objpanel[data-obj="mongla"].on h2')).toBeVisible();
});

test("object navigation clears narration belonging to the previous world", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => localStorage.setItem("bunnu-enabled", "1"));
  await page.goto("/#fire");
  await expect(page.locator("#guide.on")).toBeVisible();
  await page.goto("/#mongla");
  await expect(page.locator('.objpanel[data-obj="mongla"].on')).toBeVisible();
  await expect(page.locator("#guide")).not.toHaveClass(/\bon\b/);
});

test("the homepage stays still until the animated or reduced-motion observatory is opened", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  const scripts: string[] = [];
  page.on("request", r => { if (r.resourceType() === "script") scripts.push(r.url()); });
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    await page.emulateMedia({ reducedMotion });
    scripts.length = 0;
    await page.goto("/");
    const hero = page.getByRole("heading", { name:"Fahim Faisal" });
    await expect(hero).toBeVisible();
    await expect(page.locator("#world")).toBeHidden();
    await expect(page.locator(".poster-img")).toBeHidden();
    await expect(page.locator(".landing-map img")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const composition = page.locator(".stage-front");
    const stable = await composition.boundingBox();
    expect(scripts.filter(url => /\/(?:engine|three)[.-]/.test(url))).toEqual([]);
    if (reducedMotion === "no-preference") {
      const { promise:hold, resolve:release } = Promise.withResolvers<void>();
      const engine = /\/engine[-.][^/]+\.js$/;
      await page.route(engine, async route => { await hold; await route.continue(); });
      try {
        await Promise.all([page.waitForRequest(engine), page.locator("#explore").click()]);
        await expect(page.locator("#explore")).toHaveAttribute("aria-busy", "true");
        await expect(hero).toBeVisible();
        expect(await composition.boundingBox()).toEqual(stable);
        await expect(page.locator("#world")).toBeHidden();
      } finally {
        release();
      }
    } else await page.locator("#explore").click();
    if (reducedMotion === "no-preference") await expect(page.locator("#world")).toHaveAttribute("aria-busy", "false", { timeout:20_000 });
    const background = page.locator(reducedMotion === "reduce" ? ".poster-img" : "#world");
    await expect(background).toBeVisible();
    await expect.poll(async () => {
      const box = await background.boundingBox();
      return box ? { left: Math.round(box.x), width: Math.round(box.width) } : null;
    }).toEqual({ left: 0, width: 1440 });
  }
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/");
  const note = page.locator(".rick-note");
  await page.locator(".rick summary").click();
  await expect(note).toBeVisible();
  const box = await note.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(320);
  await page.locator(".rick-dismiss").click();
  await expect(note).toBeHidden();
});

test("the entrance keeps real evidence below its title without colliding with the intro", async ({ page }) => {
  await page.emulateMedia({ reducedMotion:"reduce" });
  for (const viewport of [{width:320,height:600}, {width:768,height:800}, {width:1024,height:510}]) {
    await page.setViewportSize(viewport);
    await page.goto("/?poster");
    await expect(page.locator("#intro")).toBeVisible();
    const [intro, map, record, image, caption] = await Promise.all(
      [page.locator("#intro"), page.locator(".landing-map"), page.getByRole("region", { name:"Latest field report" }), page.locator("#work-image"), page.locator("#work-caption")].map(locator => locator.boundingBox()),
    );
    expect(intro && map && record && image && caption).toBeTruthy();
    expect(record!.y).toBeGreaterThanOrEqual(map!.y + map!.height - 1);
    expect(caption!.y).toBeGreaterThan(image!.y + image!.height);
    expect(intro!.y + intro!.height <= map!.y || intro!.x + intro!.width <= map!.x).toBe(true);
    const wrapped = await page.locator(".map-pin").evaluateAll(pins => pins.filter(pin => {
      const text = document.createRange();
      text.selectNodeContents(pin);
      return text.getClientRects().length !== 1;
    }).map(pin => pin.textContent));
    expect(wrapped).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
  }
});

test("the settled map stops drawing but wakes for zoom and keyboard navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion:"no-preference" });
  await page.addInitScript(() => {
    Reflect.set(window, "mapDraws", 0);
    const draw = WebGL2RenderingContext.prototype.drawElements;
    WebGL2RenderingContext.prototype.drawElements = function (...args) {
      if (this.canvas instanceof HTMLCanvasElement && this.canvas.id === "world") Reflect.set(window, "mapDraws", Reflect.get(window, "mapDraws") + 1);
      return draw.apply(this, args);
    };
  });
  await page.goto("/");
  await page.locator("#explore").click();
  await expect(page.locator("#world")).toHaveAttribute("aria-busy", "false", { timeout:20_000 });
  const draws = () => page.evaluate(() => Number(Reflect.get(window, "mapDraws")));
  const start = await draws();
  expect(start).toBeGreaterThan(0);
  await page.evaluate(async () => {
    for (let i = 0; i < 8; i++) await new Promise(requestAnimationFrame);
  });
  expect(await draws()).toBe(start);
  await page.mouse.move(8,300);
  await page.mouse.wheel(0,80);
  await expect.poll(draws).toBeGreaterThan(start);
  await page.locator('#zones [data-zone="water"]').focus();
  await page.keyboard.press("Enter");
  await expect(page.locator('.plate[data-plate="water"]')).toBeVisible();
});

test("the whole-system map keeps all four worlds in view through phone rotation and zoom", async ({ page }) => {
  await page.emulateMedia({ reducedMotion:"no-preference" });
  await page.setViewportSize({ width:320, height:844 });
  await page.goto("/");
  await page.locator("#explore").click();
  for (const viewport of [{ width:320, height:844 }, { width:1440, height:960 }, { width:320, height:640 }]) {
    await page.setViewportSize(viewport);
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await expect(page.locator("#world")).toHaveAttribute("aria-busy", "false", { timeout:20_000 });
    await expect.poll(() => page.evaluate(() => ["air","water","earth","fire"].filter(id => {
      const label = document.querySelector<HTMLElement>(`[data-lbl="${id}"]`)!;
      const b = label.getBoundingClientRect();
      return label.hidden || !b.width || b.left < 0 || b.right > innerWidth || b.top < 0 || b.bottom > innerHeight;
    })), { timeout:20_000 }).toEqual([]);
  }
  const spread = () => page.locator('[data-lbl="water"],[data-lbl="fire"]').evaluateAll(labels => {
    const x = labels.map(label => { const b = label.getBoundingClientRect(); return b.left + b.width / 2; });
    return Math.max(...x) - Math.min(...x);
  });
  const before = await spread();
  await page.mouse.move(8,300);
  await page.mouse.wheel(0,80);
  await expect.poll(spread).toBeLessThan(before - 1);
});

test("entering a world frames its project destinations inside the free canvas", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.locator("#explore").click();
  await page.locator('#zones [data-zone="water"]').click();
  await expect(page.locator("#world")).toHaveAttribute("aria-busy", "false", { timeout: 20_000 });
  const ids = await page.locator('[data-plate="water"] .things [data-focus]').evaluateAll(
    buttons => buttons.map(button => (button as HTMLElement).dataset.focus!),
  );
  await expect.poll(async () => page.evaluate(ids => {
    const plate = document.querySelector('.plate.on')!.getBoundingClientRect();
    return ids.filter(id => {
      const label = document.querySelector<HTMLButtonElement>(`[data-lbl="${id}"]`)!;
      const box = label.getBoundingClientRect();
      return label.hidden || box.left < 0 || box.right > plate.left || box.top < 0 || box.bottom > innerHeight;
    });
  }, ids), { timeout: 20_000 }).toEqual([]);
});

test("the index reaches everything: every entry opens its own panel or world, and search narrows it", async ({ page }) => {
  const errors = watchErrors(page);
  await page.emulateMedia({ reducedMotion:"reduce" });
  await page.addInitScript(() => sessionStorage.setItem("seen-opening", "1"));
  await page.goto("/");
  await page.locator("#explore").click();
  await expect(page.locator(".index.on")).toBeVisible({ timeout: 20_000 });
  const ids = await page.locator(".tree [data-focus]").evaluateAll((bs) => bs.map((b) => (b as HTMLElement).dataset.focus!));
  for (const id of ids) {
    await page.locator("#index summary").click();
    await page.locator(`.tree [data-focus="${id}"]`).click();
    await expect(page.locator(`.objpanel[data-obj="${id}"].on h2`), id).toBeVisible();
  }
  await page.locator("#index summary").click();
  await page.locator("#find").fill("dristy");
  await expect(page.locator('.tree li:not([hidden]) [data-focus="dristy"]')).toBeVisible();
  await expect(page.locator('.tree [data-focus="mongla"]')).toBeHidden();
  expect(errors).toEqual([]);
});

test("a mission: wrong guesses are struck through, the right one shows the fix and the report", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("seen-opening", "1"));
  await page.goto("/");
  await page.locator("#explore").click();
  await page.locator('.zones button[data-zone="water"]').click({ timeout: 20_000 });
  await page.locator('[data-mission="water"]').click();
  await page.locator('[data-mission-box="water"] button', { hasText: "Run it" }).click();
  await page.locator(".hyps button", { hasText: "Drain the camera queue" }).click();
  await expect(page.locator(".hyps button.struck")).toHaveCount(1);
  await page.locator(".hyps button", { hasText: "Keep only the newest" }).click();
  await expect(page.locator('[data-mission-box="water"] a', { hasText: "after-action report" })).toHaveAttribute("href", "/missions/water");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("missions-done") ?? "[]"))).toContain("water");
});

test("every project, element, mission, lesson and index page renders with zero errors; explorables mount", async ({ page }) => {
  await page.goto("/everything");
  const projects = await page.locator(".works a").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  await page.goto("/lessons");
  const lessons = await page.locator(".wall a").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  const missions = ["air", "water", "earth", "fire"].map((z) => `/missions/${z}`);
  await visitAll(page, ["/everything", "/air", "/water", "/earth", "/fire", ...projects, ...missions, ...lessons, "/lessons", "/notes", "/log", "/cv", "/about"]);
});

test("notes: every explorable on every note mounts, zero errors", async ({ page }) => {
  await page.goto("/notes");
  const hrefs = await page.locator(".chap a").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  await visitAll(page, hrefs);
});

test("without JavaScript the content is complete", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.locator(".landing-map a[data-map-zone='water']").click();
  await expect(page).toHaveURL(/\/water\/?$/);
  await page.goto("/projects/mongla");
  await expect(page.getByRole("heading", { name:"Mongla", exact:true })).toBeVisible();
  await page.goto("/lessons/the-kill-switch-that-said-clear");
  await expect(page.locator(".s-struck")).toBeVisible();
  await page.goto("/notes/the-2025-workbench");
  await expect(page.locator(".prose img").first()).toBeVisible();
  await expect(page.locator(".prose pre").first()).toBeVisible();
  await ctx.close();
});

test("reduced motion gets the poster: no three.js, and the same panels work", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => sessionStorage.setItem("seen-opening", "1"));
  const errors = watchErrors(page);
  const scripts: string[] = [];
  page.on("request", (r) => { if (r.resourceType() === "script") scripts.push(r.url()); });
  await page.goto("/");
  await page.locator("#explore").click();
  await expect(page.locator("main.poster .poster-img")).toBeVisible();
  await page.locator('.zones button[data-zone="earth"]').click({ timeout: 20_000 });
  await expect(page.locator('.plate[data-plate="earth"].on')).toBeVisible();
  await page.evaluate(() => (document.querySelector('[data-focus="e-bhapa"]') as HTMLButtonElement).click());
  await expect(page.locator('.objpanel[data-obj="e-bhapa"].on h2')).toBeVisible();
  expect(scripts.filter((u) => /three|game\/main|main\.[A-Za-z0-9_-]+\.js/.test(u))).toEqual([]);
  expect(errors).toEqual([]);
});

test("the camera queue model waits for a first capture instead of inventing a fresh frame", async ({ page }) => {
  await page.goto("/notes/the-frame-age-problem");
  const model = page.locator('[data-explore="fossil"]');
  await model.scrollIntoViewIfNeeded();
  await model.getByRole("slider", { name: "How long the consumer is busy" }).press("Home");
  await model.getByRole("slider", { name: "Camera frame rate" }).press("Home");
  await expect(model.getByLabel("Model frame age")).toHaveText("0 ms");
  await expect(model.getByLabel("Model blocking wait")).toHaveText("47 ms");
  await model.getByRole("button", { name: "D · a keep-up thread", exact: true }).click();
  await expect(model.getByLabel("Model frame age")).toHaveText("20 ms");
  await expect(model.getByLabel("Model blocking wait")).toHaveText("0 ms");
});

test("professional PDFs preserve page limits, structure and public project links", async ({ request }) => {
  const work = await mkdtemp(join(tmpdir(), "fh1m-pdf-check-"));
  const options = { encoding: "utf8" as const, env: { ...process.env, LC_ALL: "C" } };
  try {
    for (const [name, pages] of [["cv", 2], ["resume", 1]] as const) {
      const pdf = await request.get(`/cv/fahim-faisal-${name}.pdf`);
      expect(pdf.status()).toBe(200);
      const path = join(work, `${name}.pdf`);
      const body = await pdf.body();
      expect(body.byteLength, `${name}: Greenhouse's documented parsing limit`).toBeLessThan(2_500_000);
      await writeFile(path, body);
      const info = execFileSync("pdfinfo", [path], options);
      expect(info, name).toMatch(new RegExp(`^Pages:\\s+${pages}$`, "m"));
      expect(info, name).toMatch(/^Tagged:\s+yes$/m);
      const urls = execFileSync("pdfinfo", ["-url", path], options);
      expect(urls, name).toContain(new URL("/notes/the-frame-age-problem", config.site).href);
      expect(urls, name).toContain(new URL("/notes/mongla-water-tests/", config.site).href);
      expect(urls, name).not.toMatch(/https?:\/\/(?:localhost|127(?:\.\d+){3}|0\.0\.0\.0|\[::1\])(?=[:/])/);
      for (const layout of [false, true]) {
        const label = `${name}/${layout ? "layout" : "logical"}`;
        const text = execFileSync("pdftotext", [...(layout ? ["-layout"] : []), "-enc", "UTF-8", "-nopgbrk", path, "-"], options);
        const flat = text.replace(/\s+/g, " ").trim();
        expect(flat, label).toMatch(/^Muhammad Fahim Faisal\b/);
        expect(flat, label).toContain("fh1m.faisal.work@gmail.com");
        expect(flat, label).not.toContain("\uFFFD");
        const duburi = flat.slice(flat.indexOf("BRACU Duburi"), flat.indexOf("Dubotech"));
        expect(duburi, label).toContain("Former Engineering Team Lead");
        expect(duburi, label).toMatch(/Sep 2023\s*[–-]\s*Aug 2026/);
        expect(duburi, label).not.toMatch(/\bpresent\b/i);
        const iu = flat.slice(flat.indexOf("IU International University"), flat.indexOf("Technical skills"));
        expect(iu, label).toContain("2024");
        expect(flat, label).toContain("Python");
        expect(flat, label).toMatch(/\bROS\s*2\b/);
        expect(flat, label).toContain("MAVLink");
        expect(flat, label).toContain("K210");
        expect(flat, label).toContain(new URL("/notes/the-frame-age-problem", config.site).href);
      }
    }
  } finally {
    await rm(work, { recursive: true, force: true });
  }
});

test("Bunnu stays optional and remembers visited places across reloads", async ({ page }) => {
  await page.emulateMedia({ reducedMotion:"reduce" });
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/");
  await page.locator("#explore").click();
  await expect(page.locator("#bunnu-toggle")).toHaveAttribute("aria-pressed", "false");
  await page.locator("#bunnu-toggle").click();
  await expect(page.locator("#guide.on")).toBeVisible();
  for (const control of await page.locator(".hud > a, .hud > button:visible, .zones button").all()) {
    const box = await control.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
  }
  await page.locator("#bunnu-story").click();
  const firstStory = await page.locator("#guide-source").textContent();
  await page.reload();
  await page.locator("#explore").click();
  await page.locator("#bunnu-story").click();
  await expect(page.locator("#guide-source")).not.toHaveText(firstStory!);
  await page.evaluate(() => (document.querySelector('[data-focus="dristy"]') as HTMLButtonElement).click());
  await page.reload();
  await expect(page.locator("#bunnu-toggle")).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("bunnu-visited") || "[]"))).toContain("dristy");
  await page.locator("#bunnu-toggle").click();
  await expect(page.locator("#guide")).not.toHaveClass(/\bon\b/);
});

test("long code and the water ledger remain usable without widening a phone page", async ({ page }) => {
  await page.setViewportSize({ width:390, height:844 });
  await page.goto("/notes/the-2025-workbench");
  const code = page.locator("pre").first();
  await code.scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  expect(await code.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  await page.goto("/log");
  const ledger = page.getByRole("region", { name:/^Water-contact ledger/ });
  await ledger.scrollIntoViewIfNeeded();
  expect(await ledger.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  for (const bench of await page.locator("[data-bench]").all()) {
    await bench.scrollIntoViewIfNeeded();
    await expect(bench).toHaveAttribute("data-ready","1");
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("Mongla prose and tables share one reading edge and the film fits a short window", async ({ page }) => {
  for (const viewport of [{ width:1568, height:650 }, { width:320, height:600 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/notes/mongla-water-tests/");
    const body = page.locator("article.prose");
    const paragraph = await body.locator(":scope > p").first().boundingBox();
    const table = body.getByRole("table").first();
    const bounds = await table.boundingBox();
    expect(Math.abs(paragraph!.x - bounds!.x)).toBeLessThanOrEqual(1);
    expect(bounds!.width).toBeLessThanOrEqual(paragraph!.width);
    expect(await table.evaluate((el) => getComputedStyle(el).fontFamily)).toContain("IBM Plex Sans");
    const video = body.locator("video");
    const player = await video.boundingBox();
    expect(player!.height).toBeLessThanOrEqual(viewport.height * .66 + 1);
    expect(await video.evaluate((el) => el instanceof HTMLVideoElement && el.paused && el.controls && !el.autoplay)).toBe(true);
    const caption = await body.locator("figure:has(video) figcaption").boundingBox();
    expect(caption!.y).toBeGreaterThan(player!.y + player!.height);
    expect(Math.abs(caption!.x - player!.x)).toBeLessThanOrEqual(2);
  }
});

test("maximizing a playing film keeps one player; minimizing pauses and reopening restores it", async ({ page }) => {
  await page.goto("/notes/mongla-water-tests/#the-submitted-run");
  const panel = page.locator("article media-window").first();
  const video = panel.locator("video");
  await expect(video).toHaveJSProperty("muted", false);
  const time = () => video.evaluate(el => (el as HTMLVideoElement).currentTime);
  await video.evaluate(el => (el as HTMLVideoElement).play());
  await expect.poll(time).toBeGreaterThan(.25);
  const before = await time();
  const maximize = panel.getByRole("button", { name:"Maximize media" });
  await maximize.click();
  const dialog = panel.getByRole("dialog");
  await expect(dialog.locator("video")).toBeVisible();
  await expect.poll(time).toBeGreaterThanOrEqual(before);
  await page.keyboard.press("Escape");
  await expect(maximize).toBeFocused();
  await panel.getByRole("button", { name:"Minimize media" }).click();
  await expect(video).toBeHidden();
  expect(await video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(true);
  await panel.getByRole("button", { name:"Close media" }).click();
  await expect(panel.getByRole("button", { name:"Reopen" })).toBeFocused();
  await panel.getByRole("button", { name:"Reopen" }).click();
  await expect(video).toBeVisible();
  expect(await time()).toBeGreaterThanOrEqual(before);
});

test("work section links keep the destination visible below navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion:"reduce" });
  for (const viewport of [{ width:390, height:844 }, { width:1440, height:850 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/about");
    await page.locator('.work-sections a[href="#h-press"]').click();
    await expect.poll(() => page.evaluate(() => {
      const heading = document.querySelector("#h-press")!.getBoundingClientRect();
      const site = document.querySelector(".sbar")!.getBoundingClientRect();
      const work = document.querySelector(".work-sections")!.getBoundingClientRect();
      return heading.top > Math.max(site.bottom, work.bottom) && heading.bottom < innerHeight;
    })).toBe(true);
  }
});

test("the observatory remains usable after leaving for work and returning through links", async ({ page }) => {
  await page.emulateMedia({ reducedMotion:"reduce" });
  await page.goto("/");
  await page.locator("#explore").click();
  await expect(page.locator(".zones.on")).toBeVisible();
  await page.locator(".hud").getByRole("link", { name:"Work", exact:true }).click();
  await expect(page).toHaveURL(/\/everything\/?$/);
  await page.getByRole("link", { name:"Fahim Faisal, home", exact:true }).click();
  await page.locator(".landing-map a[data-map-zone='water']").click();
  await expect(page).toHaveURL(/\/#water$/);
  await expect(page.locator('.plate[data-plate="water"].on')).toBeVisible();
  await page.locator('.things [data-focus="mongla"]').click();
  await expect(page.locator('.objpanel[data-obj="mongla"].on')).toBeVisible();
});

for (const motion of ["no-preference", "reduce"] as const) {
  test(`the cat opens the observatory without premature captions (${motion})`, async ({ page }) => {
    await page.setViewportSize({ width:390, height:844 });
    await page.emulateMedia({ reducedMotion:motion });
    await page.addInitScript(() => localStorage.setItem("bunnu-enabled", "1"));
    await page.goto("/");
    const toggle = page.locator("#bunnu-toggle"), avatar = page.locator("#bunnu-avatar");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#guide")).toBeHidden();
    await expect(page.locator("#bunnu-story")).toBeHidden();
    for (const plate of await page.locator(".plate").all()) await expect(plate).toBeHidden();
    await expect(avatar).toBeVisible();
    await toggle.click();
    await expect(avatar).toBeHidden();
    await toggle.click();
    await expect(avatar).toBeVisible();
    await avatar.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main")).toHaveClass(/exploring/);
    await expect(page.locator("#bunnu-story")).toBeFocused();
    await expect(page.locator("#guide.on")).toBeVisible();
    await page.locator("#guide-dismiss").click();
    await expect(page.locator("#guide")).toBeHidden();
    await expect(page.locator("#bunnu-story")).toBeFocused();
    await page.locator('.zones button[data-zone="water"]').click();
    await expect(page.locator('.plate[data-plate="water"]')).toBeVisible();
    await expect(page.locator('.plate[data-plate="air"]')).toBeHidden();
  });
}

test("phone mission diagrams scroll by keyboard without widening the page", async ({ page }) => {
  await page.setViewportSize({ width:390, height:844 });
  await page.goto("/missions/water");
  const diagram = page.getByRole("region", { name:/^Mission diagram/ });
  await expect(diagram).toBeVisible();
  await diagram.focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => diagram.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("shortcut preview replaces a saved base path and preserves search punctuation", async ({ page }) => {
  await page.goto("/log");
  const bench = page.locator('[data-bench="query"]');
  await bench.scrollIntoViewIfNeeded();
  const input = bench.getByLabel("new tab", { exact:true });
  await input.fill("dc/help");
  await expect(bench.locator(".readout .medium")).toHaveText("→ https://discord.com/help");
  await input.fill("g:camera & motion");
  const destination = (await bench.locator(".readout .medium").innerText()).replace(/^→\s*/, "");
  expect(new URL(destination).searchParams.get("q")).toBe("camera & motion");
});

test("article wayfinding follows a rapid jump into the middle of an earlier section", async ({ page }) => {
  await page.emulateMedia({ reducedMotion:"reduce" });
  await page.goto("/notes/e-bhapa");
  const contents = page.getByRole("navigation", { name:"In this article", exact:true });
  const later = contents.locator('a[href="#three-versions-in-a-room-with-a-model-cat"]');
  await later.click();
  await expect(later).toHaveAttribute("aria-current", "location");
  await page.locator('svg[aria-labelledby="eb-drive-title eb-drive-desc"]').evaluate((diagram) => {
    window.scrollTo({ top:diagram.getBoundingClientRect().top + window.scrollY - 85, behavior:"instant" });
  });
  await expect(contents.locator('a[href="#reverse-represented-as-a-very-small-forward"]')).toHaveAttribute("aria-current", "location");
});

test("arm geometry stays unchanged when the viewport changes", async ({ page }) => {
  await page.setViewportSize({ width:1440, height:1000 });
  await page.goto("/projects/mongol-tori/");
  const bench = page.locator('[data-bench-mount="ik-arm"]');
  const status = bench.locator(".readout");
  await expect(status).not.toBeEmpty();
  const before = await status.innerText();
  const width = await bench.locator("canvas").evaluate((el: HTMLCanvasElement) => el.width);
  await page.setViewportSize({ width:800, height:1000 });
  await expect.poll(() => bench.locator("canvas").evaluate((el: HTMLCanvasElement) => el.width)).not.toBe(width);
  await page.evaluate(() => {
    const { promise, resolve } = Promise.withResolvers<void>();
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    return promise;
  });
  await expect(status).toHaveText(before);
});

test("observatory search opens the matching project rather than its parent world", async ({ page }) => {
  await page.goto("/");
  await page.locator("#explore").click();
  await page.locator("#index summary").click();
  await page.locator("#find").fill("e-bhapa");
  await page.locator("#find").press("Enter");
  const panel = page.locator('.objpanel[data-obj="e-bhapa"].on');
  await expect(panel).toBeVisible();
  await expect(page.locator("#index details")).not.toHaveAttribute("open", "");
  await expect(panel.locator(".close")).toBeFocused();
});

test("archive film preserves its 4:3 image when viewport height limits its size", async ({ page }) => {
  await page.goto("/notes/dhrubotara/");
  const video = page.locator("article video");
  for (const viewport of [{ width:1440, height:1000 }, { width:800, height:700 }, { width:390, height:844 }]) {
    await page.setViewportSize(viewport);
    await expect.poll(async () => {
      const box = await video.boundingBox();
      return box ? Math.abs(box.width / box.height - 4 / 3) : Infinity;
    }).toBeLessThan(0.01);
    const box = await video.boundingBox();
    expect(box!.height).toBeLessThanOrEqual(viewport.height * 0.7 + 2);
    expect(box!.width).toBeLessThanOrEqual(viewport.width);
  }
});
