import { test, expect } from "@playwright/test";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { cases } from "../src/data/thinking";
import { trails } from "../src/data/trails";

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
  for (const p of ["/", "/work/", "/notes/", "/story/", "/now/", "/cv/", "/lessons/", "/thinking/", "/hire/"]) expect(ALL).toContain(p);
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
    expect((await page.locator(".prose").first().innerText()).length).toBeGreaterThan(3000);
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
      await expect(bodies.nth(i)).toHaveAttribute("data-state", "ready", { timeout: 100_000 });
    }
    expect(errors).toEqual([]);
  });
}

test.describe("the bench", () => {
  test.slow();
  const ready = '.bench[data-state="ready"]'; // home
  const solo = '.solo[data-state="ready"]'; // a project page
  test("the keys change the machine, by click and by arrow", async ({ page }) => {
    await page.goto("/"); await page.waitForSelector(ready, { timeout: 100_000 });
    await page.click('[data-id="arati"]'); await expect(page.locator(".deck-id")).toContainText("Arati");
    await page.locator('[data-id="arati"]').focus(); await page.keyboard.press("ArrowRight");
    await expect(page.locator(".deck-id")).toContainText("Typing arm"); await expect(page.locator('[data-id="arm"]')).toBeFocused();
  });
  test("the remote works from the keyboard and moves the name", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" }); // draws on input only, so a software renderer keeps up
    await page.goto("/"); await page.waitForSelector(ready, { timeout: 100_000 });
    await page.locator(".keys").focus(); await page.keyboard.down("ArrowRight");
    await expect.poll(() => page.locator(".name i").first().evaluate((e) => Math.abs(new DOMMatrix(getComputedStyle(e).transform).c)), { timeout: 45_000 }).toBeGreaterThan(.05);
    await page.keyboard.up("ArrowRight");
  });
  test("the fader takes a machine apart and back", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/work/arati/"); await page.waitForSelector(solo, { timeout: 100_000 });
    const pull = page.getByRole("slider", { name: "Pull the machine apart" }), label = page.locator(".solo .fader");
    await pull.focus(); await page.keyboard.press("End"); await expect(label).toContainText("Push it back together");
    await page.keyboard.press("Home"); await expect(label).toContainText("Pull it apart");
  });
  for (const [width, height] of [[1280, 720], [1366, 768], [1440, 900], [1920, 1080]]) test(`the whole fader is on the first screen at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height }); await page.emulateMedia({ reducedMotion: "reduce" }); // a layout check: the 3D still loads, but isn't redrawn all the time
    for (const path of ["/work/arati/", "/work/e-bhapa/", "/work/mongol-tori/", "/work/durbin/"]) { await page.goto(path); await page.waitForSelector(solo, { timeout: 100_000 }); const b = await page.locator(".solo .fader").boundingBox(); expect(b!.y + b!.height, path).toBeLessThanOrEqual(height); }
  });
  test("without WebGL every machine is a picture and the keys still work", async ({ page }) => {
    await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, t: string, ...a: unknown[]) { return t.startsWith("webgl") ? null : (g as Function).call(this, t, ...a); } as typeof g; delete (window as { OffscreenCanvas?: unknown }).OffscreenCanvas; }); // gone from the page and from any worker
    await page.goto("/"); await expect(page.locator(".bench-still")).toBeVisible({ timeout: 15_000 });
    await page.click('[data-id="durbin"]'); await expect(page.locator(".bench-still")).toHaveAttribute("src", /durbin/);
  });
  test("proof is one press from the opening", async ({ page }) => {
    await page.goto("/"); await page.locator(".hero .go a", { hasText: "Proof" }).click(); await expect(page.locator("#proof-h")).toBeInViewport();
  });
  test("a frozen camera stops being believed after 0.4 s, by keyboard too", async ({ page }) => {
    await page.goto("/work/arati/"); const push = page.locator(".freeze .push"), now = page.locator(".freeze-now dd");
    await push.scrollIntoViewIfNeeded(); await push.focus(); await page.keyboard.down("Space"); await expect(now).toContainText("can’t see"); await page.keyboard.up("Space"); await expect(now).toContainText("Moving");
  });
  test("reduced motion plays nothing", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/"); await page.waitForSelector(ready, { timeout: 100_000 });
    expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length)).toBe(0);
  });
});

/* Cards, the shelf and the "next" link are windows onto a picture: they crop on purpose, and the page behind them shows it whole. */
test("no picture or film is shown larger than it was made, or squashed", async ({ page }) => {
  test.setTimeout(540_000); // every page, every picture
  await page.setViewportSize({ width: 1920, height: 1080 });
  const bad: string[] = [];
  for (const path of CONTENT) {
    await page.goto(path);
    bad.push(...await page.evaluate(async (at) => {
      const out: string[] = [];
      for (const m of document.querySelectorAll<HTMLImageElement | HTMLVideoElement>("main img:not(.bench-still), main video")) {
        if (m instanceof HTMLImageElement) { m.loading = "eager"; await m.decode().catch(() => {}); } else if (!m.videoWidth) { m.preload = "metadata"; m.load(); await new Promise((r) => { m.onloadedmetadata = r; setTimeout(r, 4000); }); }
        // With several copies to choose from, naturalWidth is the space the browser was told about. What counts is how many pixels the copy it chose really has.
        const pick = m instanceof HTMLImageElement ? m.srcset.split(", ").find((c) => m.currentSrc.endsWith(c.split(" ")[0])) : undefined, w = pick ? parseInt(pick.split(" ")[1]) : m instanceof HTMLImageElement ? m.naturalWidth : m.videoWidth, h = m instanceof HTMLImageElement ? m.naturalHeight : m.videoHeight, b = m.getBoundingClientRect(), src = m.currentSrc.split("/").pop(), pad = 2 * parseFloat(getComputedStyle(m).paddingLeft);
        if (!w || !b.width || src?.endsWith(".svg")) continue;
        if (b.width - pad > w * 1.01) out.push(`${at} ${src} ${Math.round(b.width)} > ${w}`);
        if (Math.abs((b.width - pad) / (b.height - pad) / ((m instanceof HTMLImageElement ? m.naturalWidth : w) / h) - 1) > .02 && getComputedStyle(m).objectFit !== "contain" && !m.closest("a[data-carry], .shelf, .next")) out.push(`${at} ${src} ratio`);
      } return out; }, path));
  }
  expect(bad).toEqual([]);
});

for (const width of [360, 390, 430, 820, 1024, 1280]) test(`nothing spills sideways at ${width}`, async ({ page }) => {
  await page.setViewportSize({ width, height: 850 });
  for (const path of ["/", "/work/", "/work/arati/", "/work/e-bhapa/", "/notes/", "/notes/rockets/", "/notes/the-frame-age-problem/", "/work/duburi/", "/lessons/", "/story/", "/cv/", "/now/", "/thinking/", "/lessons/zero-is-not-unset/"]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), path).toBeLessThanOrEqual(0);
  }
});

test("each GitHub number states its window and links to its own source", async ({ page }) => {
  const g = JSON.parse(readFileSync("src/data/github.json", "utf8")), n = (v: number) => v.toLocaleString("en-US");
  await page.goto("/now/#github");
  const rows = page.locator("#github dl > div");
  await expect(rows.nth(0)).toContainText(n(g.contributionsLastYear)); await expect(rows.nth(0)).toContainText("in the year to"); await expect(rows.nth(0).locator("a")).toHaveAttribute("href", "https://github.com/fh1m");
  await expect(rows.nth(1)).toContainText(n(g.commitsLastYear)); await expect(rows.nth(1).locator("a")).toHaveAttribute("href", /github-stats\.mjs$/);
  await expect(rows.nth(2)).toContainText(n(g.trail.commits)); await expect(rows.nth(2)).toContainText(`${g.trail.days} days to`); await expect(rows.nth(2).locator("a")).toHaveAttribute("href", /evidence\.md$/);
});

test("camera to propeller: every layer names its person and its proof", async ({ page }) => {
  await page.goto("/work/arati/");
  const tabs = page.locator(".chain [role=tab]"), panel = page.locator("#chain-panel");
  await tabs.first().scrollIntoViewIfNeeded(); await tabs.first().click();
  await expect(tabs).toHaveCount(7);
  const seen = new Set<string>();
  for (let i = 0; i < 7; i++) {
    await expect(tabs.nth(i)).toHaveAttribute("aria-selected", "true");
    await expect(panel).toContainText(/Rakibul|Me|contribute/);
    await expect(panel.locator("a")).toHaveAttribute("href", /^(\/notes\/|https:\/\/github\.com\/Compasless\/)/);
    seen.add(await panel.innerText()); await page.keyboard.press("ArrowRight");
  }
  expect(seen.size).toBe(7);
  await expect(tabs.first()).toBeFocused();
});

test("the propeller comes off and the heartbeat doesn't notice", async ({ page }) => {
  await page.goto("/");
  const beat = page.locator(".beat"), b = beat.getByRole("button");
  await b.scrollIntoViewIfNeeded(); await b.click();
  await expect(beat).toContainText("Still fine."); await expect(b).toHaveText("Put the propeller back");
  await b.click(); await expect(beat).not.toContainText("Still fine.");
});

test("the story ends with Ma, in one typeface", async ({ page }) => {
  await page.goto("/story/#ma");
  const h = page.locator("#ma-h"); await expect(h).toHaveAttribute("lang", "bn"); await expect(h).toContainText("সে গল্পটা তোমার।");
  await page.evaluate(() => document.fonts.ready);
  // Ask the browser what it really drew with: one missing letter shows up as a second font.
  const cdp = await page.context().newCDPSession(page); await cdp.send("DOM.enable"); await cdp.send("CSS.enable");
  const { root } = await cdp.send("DOM.getDocument"), { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: "#ma-h" });
  const { fonts } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
  expect(fonts.filter((f) => !f.isCustomFont).map((f) => f.familyName)).toEqual([]);
});

test("the menu opens on a search box, keys drive it, and Escape closes it", async ({ page }) => {
  await page.goto("/story/"); await page.locator(".bar-go").click(); const panel = page.locator("#patch"), box = panel.getByRole("searchbox"); await expect(panel).toBeVisible(); await expect(box).toBeFocused();
  await page.keyboard.press("ArrowDown"); await expect(panel.locator("a").first()).toBeFocused(); await page.keyboard.press("ArrowDown"); await expect(panel.getByRole("link", { name: /How I think/ })).toBeFocused(); await expect(panel.locator("a[data-near]")).toHaveCount(1);
  await page.keyboard.press("Escape"); await expect(panel).toBeHidden(); await expect(page.locator(".bar-go")).toBeFocused();
  await page.locator(".bar-go").click(); await panel.getByRole("link", { name: /How I think/ }).click(); await expect(page).toHaveURL(/\/thinking\/$/);
});
test("a slash opens the search, and a few letters find the page", async ({ page }) => {
  await page.goto("/notes/"); await page.keyboard.press("/"); const panel = page.locator("#patch"), box = panel.getByRole("searchbox"); await expect(box).toBeFocused(); await box.fill("lighthouse"); await expect(panel.locator(".patch-hits a").first()).toContainText("Batighor");
  await box.fill("zzzz"); await expect(panel).toContainText("Nothing with that in it"); await box.fill("dubotech"); await expect(panel.locator(".patch-hits")).toContainText("Résumé"); await box.fill("durbin"); await expect(panel.locator(".patch-hits a").first()).toContainText("Durbin"); await page.keyboard.press("Enter"); await expect(page).toHaveURL(/\/work\/durbin\/$/);
});
test("the main places are always written at the top, and the one you're in is marked", async ({ page }) => { await page.setViewportSize({ width: 1440, height: 900 }); await page.goto("/work/arati/"); const p = page.locator(".places a"); await expect(p).toHaveText(["Work", "How I think", "Story", "Notes", "Résumé", "Hire me"]); await expect(page.locator('.places [aria-current="page"]')).toHaveText("Work"); });
test("the joints on the wire go to this page's sections", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto("/thinking/"); const joints = page.locator(".wire a"); await expect.poll(() => joints.count()).toBeGreaterThan(4); expect(await joints.evaluateAll((l) => { const x = l.map((a) => a.getBoundingClientRect()).map((b) => b.left + b.width / 2); return Math.min(...x.slice(1).map((v, i) => v - x[i])); })).toBeGreaterThanOrEqual(24); // far enough apart to press
  await joints.nth(4).click(); await expect(page).toHaveURL(/#no-h$/); await expect(page.locator("#no-h")).toBeInViewport();
});
test("every case can be solved, and says what a wrong check found first", async ({ page }) => {
  await page.goto("/thinking/"); const tabs = page.locator(".chair-tabs button"); await expect(tabs).toHaveCount(cases.length);
  for (let i = 0; i < 6; i++) {
    await tabs.nth(i).click(); const checks = page.locator(".chair-case .chair-checks button"), n = await checks.count();
    await checks.first().click(); await expect(checks.first()).toHaveAttribute("data-state", "wrong"); await expect(page.locator(".chair-rule")).toHaveCount(0);
    await checks.nth(n - 1).click(); await expect(checks.nth(n - 1)).toHaveAttribute("data-state", "right"); await expect(page.locator(".chair-rule")).toBeVisible();
    await expect(page.locator(".chair-finds a").first()).toHaveAttribute("href", /github\.com\/Compasless\/arati_ws\/commit\//);
  }
});
test("the ported fix agrees with the tests in the commit", async () => {
  const { held, runs } = await import("../src/lib/held"); const got = Object.fromEntries(runs.map((r) => [r.id, held(r.r)]));
  expect(got.good.ok).toBe(true); expect(got.slow.ok).toBe(true);
  expect(got.frozen.line).toBe("starved"); expect(got.stall.line).toBe("starved"); expect(got.pilot.line).toBe("kind"); expect(got.back.line).toBe("back");
});
test("every project is on exactly one rung", async () => {
  const { rungs } = await import("../src/data/thinking"), { work } = await import("../src/data/work");
  expect(rungs.flatMap((r) => r.slugs).sort()).toEqual(Object.keys(work).sort());
});
test("the work filter is a link, and Back keeps it", async ({ page }) => {
  await page.goto("/work/?show=boards"); const cards = page.locator("a[data-carry]:visible"); await expect.poll(() => cards.count()).toBeLessThan(15); const n = await cards.count(); expect(n).toBeGreaterThan(1);
  await cards.first().click(); await expect(page).toHaveURL(/\/work\/[a-z-]+\/$/); await page.goBack(); await expect(page).toHaveURL(/show=boards/); await expect(cards).toHaveCount(n);
});
test("a picture opens full size and Escape puts it back", async ({ page }) => {
  await page.goto("/work/duburi/", { waitUntil: "networkidle" }); /* before the script is up, the link simply opens the picture */ await page.locator("a[data-zoom]").first().click(); await expect(page.locator("dialog.zoom")).toBeVisible(); await page.keyboard.press("Escape"); await expect(page.locator("dialog.zoom")).toBeHidden();
});

/** The colour pairs that carry small text on the signal blue must stay above 4.5 to 1. */
test("white on the signal blue is readable, and ink on it is not used", async ({ page }) => {
  const lum = (c: number[]) => { const [r, g, b] = c.map((v) => { const x = v / 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  for (const [path, sel] of [["/work/", ".key[aria-pressed=true]"], ["/work/arati/", ".tabs .key[aria-pressed=true]"], ["/thinking/", ".fix-run .key[aria-pressed=true]"]]) {
    await page.goto(path); const [fg, bg] = await page.locator(sel).first().evaluate((e) => { const s = getComputedStyle(e); return [s.color, s.backgroundColor].map((c) => c.match(/[\d.]+/g)!.slice(0, 3).map(Number)); });
    const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x); expect((a + .05) / (b + .05), path).toBeGreaterThan(4.5);
  }
});
test("tables name themselves and never have an empty heading", async ({ page }) => {
  for (const path of ["/notes/a-tighter-measurement/", "/notes/arati-water-tests/", "/notes/duburi/"]) {
    await page.goto(path); expect(await page.locator("main th").evaluateAll((l) => l.filter((e) => !e.textContent!.trim()).length), path).toBe(0);
    const names = await page.locator("main .data-region").evaluateAll((l) => l.map((e) => e.getAttribute("aria-label"))); expect(new Set(names).size, path).toBe(names.length);
  }
});
test("nothing on a wide screen has to be scrolled sideways to be read", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const path of ["/notes/green-at-depth/", "/notes/trust-issues/", "/notes/the-sign-flip-at-the-mavlink-boundary/"]) {
    await page.goto(path); await page.locator(".x, .term").first().scrollIntoViewIfNeeded(); await page.waitForTimeout(600);
    expect(await page.locator("main *").evaluateAll((l) => l.filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 40).map((e) => e.className)), path).toEqual([]);
  }
});
test("one dropped download doesn't cost anybody the 3D", async ({ page }) => {
  const dir = "out/_next/static/chunks", engine = readdirSync(dir).filter((f) => f.endsWith(".js")).sort((a, b) => statSync(`${dir}/${b}`).size - statSync(`${dir}/${a}`).size)[0];
  const dropped = new Set<string>(); for (const file of [engine, "arati.bin"]) await page.route(`**/${file}`, (route) => { if (dropped.has(file)) return route.continue(); dropped.add(file); return route.abort(); });
  await page.goto("/work/arati/"); await page.waitForSelector(".solo[data-state=ready]", { timeout: 100_000 }); expect([...dropped].sort()).toEqual([engine, "arati.bin"].sort());
  const soft = await page.evaluate(() => { const g = document.createElement("canvas").getContext("webgl2"), i = g?.getExtension("WEBGL_debug_renderer_info"); return /swiftshader|llvmpipe|software/i.test(i ? String(g!.getParameter(i.UNMASKED_RENDERER_WEBGL)) : ""); });
  if (soft) expect(page.workers().filter((w) => !w.url().startsWith("blob:")).length, "it tried its own thread again before taking the page's").toBe(1);
});

test.describe("on a touch phone the bench is drawn on its own thread", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test("the stick steers without scrolling the page, and shows that it can", async ({ page, context }) => {
    await page.goto("/"); await page.waitForSelector(".bench[data-state=ready]", { timeout: 100_000 }); expect(page.workers().length).toBe(1);
    const cue = page.locator(".cue"); await expect(cue).toBeAttached(); await expect.poll(() => cue.evaluate((e) => parseFloat(e.style.translate) > 10)).toBe(true);
    expect(await cue.evaluate((e) => +getComputedStyle(e).zIndex), "the arrows are in front of the canvas").toBeGreaterThan(0);
    const at = await cue.boundingBox(), cdp = await context.newCDPSession(page), touch = (type: string, x = 0, y = 0) => cdp.send("Input.dispatchTouchEvent", { type: type as "touchStart", touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
    await touch("touchStart", at!.x, at!.y); for (let i = 1; i <= 8; i++) await touch("touchMove", at!.x + 6 * i, at!.y - 12 * i);
    await expect.poll(() => page.locator("h1 i").first().evaluate((e) => e.style.transform), { timeout: 30_000 }).toMatch(/skewX\(-/); expect(await page.evaluate(() => scrollY)).toBe(0); await touch("touchEnd"); await expect(cue).toHaveAttribute("data-gone", /.*/);
    await page.locator("[data-id=gimbal]").tap(); await expect(page.locator(".deck-id b")).toHaveText(/gimbal/i);
  });
  test("if the thread can't start, the page draws it itself", async ({ page }) => {
    await page.route("**/turbopack-worker*", (r) => r.abort()); await page.goto("/work/durbin/"); await page.waitForSelector(".solo[data-state=ready]", { timeout: 100_000 });
    expect(page.workers().length).toBe(0); await expect(page.locator(".stage-view canvas")).toHaveCount(1);
  });
});

test.describe("robots on the turntable", () => {
  const apart = (page: import("@playwright/test").Page) => page.locator(".pair .fader input"), angle = async (page: import("@playwright/test").Page) => Number(await page.locator(".pair-stage").getAttribute("aria-valuenow"));
  test("a half-open robot finishes opening, then turns", async ({ page }) => {
    await page.goto("/work/arati/"); await page.locator(".pair").scrollIntoViewIfNeeded(); await page.waitForSelector(".pair[data-state=ready]", { timeout: 60_000 }); await apart(page).focus(); for (let i = 0; i < 60; i++) await page.keyboard.press("ArrowRight"); await expect(apart(page)).toHaveValue("60");
    await page.getByRole("button", { name: "The tail" }).click(); await expect(apart(page)).toHaveValue("100"); await expect.poll(() => angle(page), { timeout: 60_000 }).toBeGreaterThan(20);
    await apart(page).focus(); for (let i = 0; i < 70; i++) await page.keyboard.press("ArrowLeft"); await expect(apart(page)).toHaveValue("30"); await page.locator(".pair-stage").focus(); await page.keyboard.press("PageUp"); await expect(apart(page)).toHaveValue("0"); await expect.poll(() => angle(page), { timeout: 60_000 }).toBe(45);
  });
  for (const [when, ready] of [["while it's still swinging round", true], ["before it has even started", false]] as const) test(`a turn asked for ${when} isn't lost`, async ({ page }) => {
    await page.goto("/work/arati/"); await page.locator(".pair").scrollIntoViewIfNeeded(); await page.waitForSelector(".pair[data-state=ready]", { timeout: 60_000 }); if (ready) await expect.poll(() => angle(page), { timeout: 60_000 }).toBe(0);
    await page.getByRole("button", { name: "The tail" }).click(); if (ready) await expect.poll(() => angle(page), { timeout: 60_000 }).toBe(115);
    await apart(page).fill("30"); await page.locator(".pair-stage").focus(); await page.keyboard.press("PageUp"); await expect(apart(page)).toHaveValue("0"); 
    if (ready) return void await expect.poll(() => angle(page), { timeout: 60_000 }).toBe(45);
    let was = -1; await expect.poll(async () => { const now = await angle(page), same = now === was; was = now; return same; }, { timeout: 60_000, intervals: [900] }).toBe(true); expect(was <= 45 || was > 290, `it stopped at ${was}°, and the tail is at 100°`).toBe(true); // It turns from wherever it had got to.
  });
  for (const [path, part] of [["/work/duburi/", "The claw"], ["/work/arati/", "The tunnels"]]) test(`${path} turns, comes apart and shows a part`, async ({ page }) => {
    await page.goto(path); await page.locator(".pair").scrollIntoViewIfNeeded(); await page.waitForSelector(".pair[data-state=ready]", { timeout: 60_000 }); await expect.poll(() => angle(page), { timeout: 30_000 }).toBe(0);
    await page.locator(".pair-stage").focus(); await page.keyboard.press("PageUp"); await expect.poll(() => angle(page), { timeout: 30_000 }).toBe(45);
    await page.getByRole("button", { name: part }).click(); await expect(apart(page)).toHaveValue("100"); await expect(page.locator(".pair-dot")).toHaveAttribute("data-on", "", { timeout: 60_000 }); await expect(page.locator(".pair-says")).not.toContainText("Press a part");
  });
  test("a robot that doesn't load leaves its picture and its credit", async ({ page }) => {
    await page.route("**/media/turn/*.bin", (r) => r.abort()); await page.goto("/work/duburi/"); await page.locator(".pair").scrollIntoViewIfNeeded(); await page.waitForSelector(".pair[data-state=none]", { timeout: 30_000 });
    await expect(page.locator(".pair-stage img")).toBeVisible(); await expect(page.locator(".pair .credit")).toContainText("BRACU Duburi"); await expect(page.locator(".pair .fader")).toHaveCount(0);
  });
});
test("the saved flight lands where the file says", async ({ page }) => {
  await page.goto("/work/aerd/"); const box = page.locator(".x").filter({ hasText: "2:12" }); await box.scrollIntoViewIfNeeded(); const time = box.getByRole("slider", { name: "Time" }); await time.waitFor(); await page.waitForTimeout(400);
  await time.focus(); await page.keyboard.press("End"); await expect(box.locator(".readout")).toContainText("2.1 km from where it started", { timeout: 15_000 }); await box.getByRole("button", { name: "From above" }).click(); await expect(box.getByRole("button", { name: "From the side" })).toBeVisible();
});
test("the sonar's edge is 300 metres or 30 centimetres, depending who you ask", async ({ page }) => {
  await page.goto("/notes/reading-the-ping360/"); const box = page.locator(".x").first(); await box.scrollIntoViewIfNeeded(); const turn = box.getByRole("slider", { name: "Direction" }); await turn.waitFor(); await turn.focus(); await page.keyboard.press("Home");
  await expect(box.locator(".readout")).toContainText("300 metres"); await box.getByRole("button", { name: "What was true" }).click(); await expect(box.locator(".readout")).toContainText("30 centimetres");
});
test("one Saturday night grows from 160 lines to 2,204", async ({ page }) => {
  await page.goto("/notes/the-2025-workbench/"); const box = page.locator(".x").first(); await box.scrollIntoViewIfNeeded(); const at = box.getByRole("slider", { name: "Version" }); await at.waitFor(); await at.focus();
  await page.keyboard.press("Home"); await expect(box.locator(".readout")).toContainText("160 lines"); await page.keyboard.press("End"); await expect(box.locator(".readout")).toContainText("2,204 lines");
});
test.describe("mistakes you can make yourself", () => {
  const say = (page: import("@playwright/test").Page) => page.locator(".lesson-try .readout");
  test("the board says ACCEPTED and sends 50", async ({ page }) => { await page.goto("/lessons/the-ack-that-lies/"); await expect(say(page)).toContainText("It sent 50"); await page.getByRole("button", { name: "Ask for 10", exact: true }).click(); await expect(say(page)).toContainText("sent 10"); });
  test("the contrast helps, until it's the only thing that changed", async ({ page }) => { await page.goto("/lessons/clahe-five-times-retracted/"); await expect(say(page)).toContainText("Five times better"); await page.getByRole("button", { name: "The next day" }).click(); await expect(say(page)).toContainText("31 in 100 to 2"); });
  test("the right correction holds the floor still", async ({ page }) => { await page.goto("/lessons/the-sign-not-the-size/"); const s = page.getByRole("slider", { name: "Correction" }); await expect(say(page)).toContainText("1.9 times"); await s.fill("1.06"); await expect(say(page)).toContainText("stays put"); });
  test("only one of the two checks can fail", async ({ page }) => { await page.goto("/lessons/the-guard-that-could-not-fail/"); await page.getByRole("button", { name: "unplugged" }).click(); await expect(say(page)).toContainText("passed"); await page.getByRole("button", { name: "One that can fail" }).click(); await expect(say(page)).toContainText("motors stay off"); });
  test("full speed backwards is 1", async ({ page }) => { await page.goto("/lessons/uint8-and-the-polite-crawl/"); await expect(say(page)).toContainText("hears 1"); await page.getByRole("slider", { name: "Speed" }).fill("-1"); await expect(say(page)).toContainText("255 out of 255"); });
  test("nothing goes in the outdoors box", async ({ page }) => { await page.goto("/lessons/nothing-is-field/"); for (const b of ["Bench", "Bench", "Built", "Blocked", "Blocked"]) await page.locator(".lesson-try").getByRole("button", { name: b, exact: true }).click(); await expect(say(page)).toContainText("5 of 5"); await page.getByRole("button", { name: "Again" }).click(); await expect(say(page)).toContainText("Which box?"); });
  for (const [slug, press, words] of [["the-wrong-camera-both-ways", "Give them back", "right nose"], ["age-since-arrival", "When it was taken", "Both say 40.5"], ["a-filter-with-no-memory", "Remembers", "stays there"], ["one-device-one-turn", "Take turns", "about 35 each"]] as const)
    test(`${slug} changes its mind`, async ({ page }) => { await page.goto(`/lessons/${slug}/`); await expect(say(page)).not.toContainText(words); await page.locator(".lesson-try").getByRole("button", { name: press }).click(); await expect(say(page)).toContainText(words); });
});
test("the same trust gives four millimetres or half a kilometre", async ({ page }) => {
  await page.goto("/notes/a-tighter-measurement/"); const x = page.locator(".x").first(); await x.scrollIntoViewIfNeeded(); await x.getByRole("button", { name: "Trust it completely" }).click(); await expect(x.locator(".readout")).toContainText("4 millimetres"); await x.getByRole("button", { name: "It doesn’t" }).click(); await expect(x.locator(".readout")).toContainText("564 metres");
});
test("the canary was dead before anything was squashed", async ({ page }) => {
  await page.goto("/notes/the-canary-that-was-already-dead/"); const x = page.locator(".x").first(), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("19 of 20"); await x.getByRole("button", { name: "After squashing" }).click(); await expect(say).toContainText("same nineteen");
  await x.getByRole("slider").fill("25"); await expect(say).toContainText("cost me 1"); await x.getByRole("slider").fill("26"); await expect(say).toContainText("18 before, 18 after"); await expect(say).toContainText("1 fell off and 1 got up");
});
test("every lesson can be tried, and the list says how", async ({ page }) => { await page.goto("/lessons/"); const rows = page.locator(".wrongs li"), n = await rows.count(); expect(n).toBeGreaterThan(10); for (const s of await rows.locator("small").allInnerTexts()) expect(s.trim().length).toBeGreaterThan(3); await expect(rows.locator("small")).toHaveCount(n); const links = await rows.locator("a").evaluateAll((a) => a.map((x) => x.getAttribute("href")!)); for (const l of links) { const html = await (await page.request.get(l)).text(); expect(html, l).toContain("lesson-try"); } });
test("the wrong order runs without complaint", async ({ page }) => { await page.goto("/notes/the-71-transposes/"); const x = page.locator(".x").first(), at = x.getByRole("slider"), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await at.waitFor(); await at.focus(); await page.keyboard.press("End"); await expect(say).toContainText("difference is zero"); await x.getByRole("button", { name: "swapped" }).click(); await expect(say).toContainText("points down now", { timeout: 20_000 }); });
test("nobody changes number, and the counter still climbs", async ({ page }) => { await page.goto("/notes/179-identity-switches/"); const x = page.locator(".x").first(), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await x.getByRole("button", { name: "He walks forward", exact: true }).click(); await expect(say).toContainText("still 7", { timeout: 20_000 }); });
test.describe("notes that used to only tell", () => {
  const open = async (page: import("@playwright/test").Page, slug: string) => { await page.goto(`/notes/${slug}/`); const x = page.locator(".x").first(); await x.scrollIntoViewIfNeeded(); await x.locator(".readout").waitFor(); const say = x.locator(".readout"), press = (name: string) => x.getByRole("button", { name, exact: true }).click(); return { x, say, press }; };
  test("the good copy was luck", async ({ page }) => { const { say, press, x } = await open(page, "round-7-closes-no-twice"); await expect(say).toContainText("You could stop here"); for (let i = 0; i < 5; i++) await press("Test the next copy"); await expect(say).toContainText("getting worse"); await expect(x.getByRole("button", { name: "Test the next copy" })).toBeHidden(); await press("Go back to the champagne"); await expect(say).toContainText("You could stop here"); });
  test("reading it once wins the race", async ({ page }) => { const { say, press } = await open(page, "the-bank-that-ran-the-backbone-five-times"); await press("Race them again"); await expect(say).toContainText("75 milliseconds", { timeout: 40_000 }); });
  test("you can't photograph what you've lost", async ({ page }) => { const { say, press, x } = await open(page, "the-anchor-that-learned-to-look-twice"), bar = x.getByRole("slider"); await bar.fill("100"); await expect(say).toContainText("never seen it before"); await press("Take a photo"); await expect(say).toContainText("once you’re lost"); await press("Empty the album"); for (const v of ["20", "40", "60", "80"]) { await bar.fill(v); await press("Take a photo"); } await bar.fill("100"); await expect(say).toContainText("while it was going well"); });
  test("a lie of a metre stays a metre", async ({ page }) => { const { say, press } = await open(page, "scoring-an-estimator-against-a-truth-that-did-not-exist"); await press("Look at the answer"); await expect(say).toContainText("1.3 centimetres"); await press("Lie by a metre"); await expect(say).toContainText("0.993 metres"); });
  test("only the list gets everybody out", async ({ page }) => { const { say, press } = await open(page, "the-tree-the-launcher-would-not-forward-signals-to"); for (const [way, end] of [["Tell the parent", "still busy"], ["Find them yourself", "still in there"], ["Write the names down first", "chip’s free"]]) { await press(way); await press("Press stop"); await press("Ask firmly"); await press("Did it stop?"); await expect(say).toContainText(end); } });
});
test("without a graphics card the robot is drawn off the page's own thread", async ({ page }) => {
  await page.goto("/work/arati/"); const by = await page.evaluate(() => { const g = document.createElement("canvas").getContext("webgl2"), i = g?.getExtension("WEBGL_debug_renderer_info"); return i ? String(g!.getParameter(i.UNMASKED_RENDERER_WEBGL)) : ""; });
  await page.waitForSelector(".solo[data-state=ready]", { timeout: 100_000 }); const far = page.workers().filter((w) => !w.url().startsWith("blob:")).length; expect(far, by).toBe(/swiftshader|llvmpipe|software/i.test(by) ? 1 : 0);
});
test.describe("the long versions", () => {
  test("every project has one, with chapters and something to press", async ({ page }) => {
    await page.goto("/work/"); const links = [...new Set(await page.locator('a[href^="/work/"]').evaluateAll((a) => a.map((x) => x.getAttribute("href")!.split("#")[0])))].filter((h) => /^\/work\/[^/?]+\/$/.test(h)); expect(links.length).toBeGreaterThan(30);
    for (const l of links) { const html = await (await page.request.get(l)).text(), long = html.slice(html.indexOf('class="deep"')); expect(html, l).toContain('class="deep"'); expect((long.match(/<h2/g) ?? []).length, l).toBeGreaterThan(1); expect(long, l).toContain("flow-row"); expect(long, l).not.toMatch(/&lt;\/?(i|b|code)&gt;/); }
  });
  test("a box says what happens in it, and the arrows walk the wire", async ({ page }) => {
    await page.goto("/work/arati/"); const f = page.locator(".flow").first(), say = f.getByRole("tabpanel"); await f.scrollIntoViewIfNeeded(); await f.getByRole("tab", { name: /The only helm/ }).click(); await expect(say).toContainText("can’t move a motor by accident"); await page.keyboard.press("ArrowRight"); await expect(say).toContainText("Rakibul"); await expect(f.getByRole("tab", { name: /The board/ })).toBeFocused();
  });
  test("you choose first, then hear what I did", async ({ page }) => {
    await page.goto("/work/hengla/"); const box = page.locator(".deep"); await expect(box.getByText("handed over like a baton")).toBeHidden(); await box.getByRole("button", { name: "Everything. Start clean" }).click(); await expect(box.getByText("handed over like a baton")).toBeVisible();
  });
  for (const w of [360, 390]) test(`nothing hangs off a ${w} pixel phone`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 800 }); for (const s of ["arati", "gimbal", "meghdhut", "dhara", "secure-p2p-chat"]) { await page.goto(`/work/${s}/`); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), s).toBeLessThanOrEqual(0); }
  });
});
test.describe("two toys", () => {
  test("the wrong word is struck out and the right one drops in", async ({ page }) => {
    await page.goto("/thinking/"); const s = page.locator(".spot"), say = s.locator(".spot-say"); await s.scrollIntoViewIfNeeded(); await s.getByRole("button", { name: "search", exact: true }).click(); await expect(say).toContainText("innocent"); await s.getByRole("button", { name: "'Duckduckgo'" }).click(); await expect(s.locator("ins")).toHaveText("'Google'"); await expect(say).toContainText("label that’s lying");
    for (const w of ["FORWARD", "float", "velocity", "8"]) { await say.getByRole("button", { name: "Another one" }).click(); await s.getByRole("button", { name: w, exact: true }).first().click(); } await expect(say).toContainText("All five");
  });
  test("E-Bhapa keeps its distance now, and didn't in 2024", async ({ page }) => {
    await page.goto("/now/"); const p = page.locator(".patrol"), say = p.locator(".patrol-say > span").first(); await p.scrollIntoViewIfNeeded(); await expect(say).not.toContainText("parked", { timeout: 15_000 });
    await expect(say).toContainText(/Thirty centimetres|seen the ball|cat would have moved/, { timeout: 40_000 }); await p.getByRole("button", { name: "2024 code" }).click(); await expect(say).toContainText("2024 code", { timeout: 40_000 });
  });
  test("with less motion E-Bhapa stays parked", async ({ page }) => { await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/now/"); await expect(page.locator(".patrol-say")).toContainText("parked"); await expect(page.locator(".patrol-code")).toBeHidden(); });
});
test("one pilot at a time, and anybody can stop it", async ({ page }) => {
  await page.goto("/work/batighor/"); const x = page.locator(".x").first(), say = x.locator(".readout"), press = (name: string) => x.getByRole("button", { name }).click(); await x.scrollIntoViewIfNeeded(); await press("Send “forward”"); await expect(say).toContainText("Refused"); await press("I ask for the helm"); await press("Send “forward”"); await press("Shut my laptop"); await expect(say).toContainText("so it stops", { timeout: 15_000 }); await expect(x.locator(".helm-bot")).toContainText("Holding still");
  await press("Open my laptop"); await press("I ask for the helm"); await press("Start a mission"); await press("Shut my laptop"); await expect(say).toContainText("keeps flying", { timeout: 15_000 }); await press("Rakibul presses STOP"); await expect(say).toContainText("Anybody can stop it");
});
test("a burned computer comes back, minus whatever nobody copied", async ({ page }) => {
  await page.goto("/work/kutum/"); const x = page.locator(".x").first(), say = x.locator(".readout"), press = (name: string) => x.getByRole("button", { name }).click(); await x.scrollIntoViewIfNeeded(); await press("Burn it"); await expect(say).toContainText("hadn’t made a copy"); await press("Run setup.sh"); await expect(say).toContainText("screwdriver"); await press("Screwdriver"); await press("Run setup.sh"); await expect(say).toContainText("robot’s mind", { timeout: 10_000 }); await press("Run deploy.sh"); await expect(say).toContainText("Nearly"); await expect(x.locator(".burn [data-gone]")).toHaveCount(1);
});
test("a long note has a gauge that knows where you are", async ({ page }) => { await page.setViewportSize({ width: 1568, height: 900 }); await page.goto("/notes/duburi/"); const g = page.locator(".note-side .gauge"); await g.getByRole("link", { name: "Two robots" }).click(); await expect(g.locator("li[data-on]")).toHaveText("Two robots"); });
test("nothing off screen keeps the computer busy", async ({ page }) => { for (const u of ["/work/", "/notes/", "/work/den/"]) { await page.goto(u); await page.waitForTimeout(3000); expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.timeline === document.timeline && (a.effect?.getTiming().iterations === Infinity)).filter((a) => { const r = (a.effect as KeyframeEffect).target!.getBoundingClientRect(); return r.bottom < 0 || r.top > innerHeight; }).length), u).toBe(0); } });
test.describe("a phone gets the whole page, not a corner of it", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test("every measured number still says what it measures", async ({ page }) => {
    for (const s of ["dhara", "hengla", "green-at-depth"]) { await page.goto(`/work/${s}/`); const cells = page.locator(".measured tbody td:first-of-type"); expect(await cells.count(), s).toBeGreaterThan(0); expect(await cells.evaluateAll((a) => a.filter((e) => !/[a-z]/i.test(getComputedStyle(e, "::before").content)).length), s).toBe(0); }
  });
  test("code wraps instead of running off", async ({ page }) => {
    for (const u of ["/work/gimbal/", "/notes/the-71-transposes/", "/notes/matra/"]) { await page.goto(u); expect(await page.locator("pre").evaluateAll((a) => a.filter((e) => e.scrollWidth > e.clientWidth + 1).length), u).toBe(0); }
  });
  test("a long set of pictures is a strip you swipe", async ({ page }) => {
    await page.goto("/work/duburi/"); const s = page.locator(".project-shots .shots:not(.few)").first(); await s.scrollIntoViewIfNeeded(); expect(await s.evaluate((e) => e.scrollWidth > e.clientWidth * 2 && e.clientHeight < 700)).toBe(true); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
  test("the diagrams you drag are drawn to fit", async ({ page }) => {
    for (const u of ["low-cost-vio-and-the-dvl-question", "one-lens-two-fields-of-view", "tracking-without-detection", "the-frame-age-problem"]) { await page.goto(`/notes/${u}/`); const x = page.locator(".x").first(); await x.scrollIntoViewIfNeeded(); await expect(x.locator("svg.x-svg").first()).toBeVisible(); expect(await x.locator(".diagram-region").evaluateAll((a) => Math.max(...a.map((e) => e.scrollWidth - e.clientWidth))), u).toBeLessThanOrEqual(1); }
  });
  test("the score chart fits, and no two task groups share a colour", async ({ page }) => {
    await page.goto("/story/"); const x = page.locator(".x").filter({ hasText: "Where the points came from" }).first(); await x.scrollIntoViewIfNeeded(); const svg = x.locator("svg[role=group]"); await expect(svg).toBeVisible(); expect(await svg.evaluate((e) => e.getBoundingClientRect().right <= innerWidth)).toBe(true);
    const c = await x.locator(".bench-note").first().locator("span > span").evaluateAll((a) => a.map((e) => getComputedStyle(e).color)); expect(c.length).toBe(6); expect(new Set(c).size).toBe(6);
  });
  test("a wide drawing is stacked in halves, and still described once", async ({ page }) => {
    for (const u of ["e-bhapa", "rockets", "secure-p2p-chat", "four-leds"]) { await page.goto(`/notes/${u}/`); const d = page.locator(".diagram-fold").first(); await expect(d.locator("svg:visible[aria-hidden=true]")).toHaveCount(2); await expect(d.getByRole("img")).toHaveCount(1); expect(await d.evaluate((e) => e.scrollWidth - e.clientWidth), u).toBeLessThanOrEqual(1); }
  });
});
test("however fast it turns, the robot stays in the picture", async ({ page }) => {
  await page.goto("/notes/low-cost-vio-and-the-dvl-question/"); const x = page.locator(".x").first(); await x.scrollIntoViewIfNeeded(); const box = x.locator("svg.x-svg"); await expect(box).toBeVisible();
  for (const [name, key] of [["Fix latency", "End"], ["Speed", "End"], ["Yaw rate", "Home"]] as const) await x.getByRole("slider", { name }).press(key);
  expect(await box.evaluate((e) => { const b = e.getBoundingClientRect(); return [...e.querySelectorAll("g > path, text")].every((p) => { const r = p.getBoundingClientRect(); return r.left >= b.left - 2 && r.right <= b.right + 2 && r.top >= b.top - 2 && r.bottom <= b.bottom + 2; }); })).toBe(true);
});
test("a check that only counts messages is happy with no motors at all", async ({ page }) => {
  await page.goto("/notes/from-worked-once-to-works-every-time/"); const x = page.locator(".x").first(), say = x.locator(".readout"), b = (name: string) => x.getByRole("button", { name, exact: true }).click(); await x.scrollIntoViewIfNeeded();
  for (let i = 0; i < 8; i++) await b("Pull a motor out"); await expect(say).toContainText("no motors. All fine!"); await expect(x.getByRole("button", { name: "Pull a motor out" })).toBeDisabled();
  await b("Did it do what I said?"); await expect(say).toContainText("can’t tell which"); await b("Tell them to spin"); await expect(say).toContainText("none of them did"); await b("Put them back"); await expect(say).toContainText("That’s a check");
});
test("written, tested, and never run, until it's plugged in", async ({ page }) => {
  await page.goto("/notes/a-capability-is-only-real/"); const x = page.locator(".x").first(), say = x.locator(".readout"), b = (name: string) => x.getByRole("button", { name, exact: true }).click(); await x.scrollIntoViewIfNeeded();
  await b("Is it written?"); await expect(say).toContainText("good code"); await b("Do its tests pass?"); await expect(say).toContainText("All green"); await b("Press go"); await expect(say).toContainText("nothing told you", { timeout: 15_000 }); await b("Plug it in"); await b("Press go"); await expect(say).toContainText("it runs", { timeout: 15_000 });
});
test("a dozen more notes have something to play with", async ({ page }) => {
  for (const u of ["dristy", "nobody-asked-what-the-camera-decided", "the-engine-room", "arati-water-tests", "pareidolia", "passless", "secure-p2p-chat", "trust-issues", "half-a-second", "interview-bottle", "arati-sim", "compasless-photon-to-thrust"]) { await page.goto(`/notes/${u}/`); const x = page.locator(".x").first(); await x.scrollIntoViewIfNeeded(); await expect(x.locator("canvas, button, pre, svg").first(), u).toBeVisible({ timeout: 15_000 }); }
});
test("smear is speed times time", async ({ page }) => {
  await page.goto("/notes/nobody-asked-what-the-camera-decided/"); const x = page.locator(".x").first(), say = x.locator(".readout"), b = (name: string) => x.getByRole("button", { name }).click(); await x.scrollIntoViewIfNeeded();
  await expect(say).toContainText("6.6 pixels"); await b("Two pixels, no more"); await expect(say).toContainText("2.0 pixels"); await b("Let the camera decide"); await expect(say).toContainText("6.6 pixels");
});
test("hold the stick and ten pictures never get opened", async ({ page }) => {
  await page.goto("/notes/the-engine-room/"); const x = page.locator(".x").first(), say = x.locator(".readout"), b = (name: string) => x.getByRole("button", { name, exact: true }).click(); await x.scrollIntoViewIfNeeded();
  await b("Run one second"); await expect(say).toContainText("only 20 opened", { timeout: 40_000 }); await b("It puts it down"); await b("Run one second"); await expect(say).toContainText("30 opened", { timeout: 40_000 });
});
test("five moves end at 39 centimetres, unless it remembers", async ({ page }) => {
  await page.goto("/notes/arati-water-tests/"); const x = page.locator(".x").first(), say = x.locator(".readout"), b = (name: string) => x.getByRole("button", { name, exact: true }).click(); await x.scrollIntoViewIfNeeded();
  for (let i = 0; i < 5; i++) await b("Next move"); await expect(say).toContainText("39 centimetres"); await b("It remembers"); for (let i = 0; i < 5; i++) await b("Next move"); await expect(say).toContainText("still where we asked");
});
test("a phone photo doesn't fit in the camera", async ({ page }) => {
  await page.goto("/notes/dristy/"); const x = page.locator(".x").first(), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("None of them fit"); await x.getByRole("slider").fill("1"); await expect(say).toContainText("54 fit");
});
test("no line runs through the encrypted text", async ({ page }) => { await page.goto("/work/secure-p2p-chat/"); const p = page.locator("pre.bytes").first(); await p.scrollIntoViewIfNeeded(); await expect(p).toBeVisible(); expect(await p.evaluate((e) => getComputedStyle(e, "::before").content)).toBe("none"); });
test("a renamed setting starts without a word, unless the referee's asked", async ({ page }) => {
  await page.goto("/notes/arati-sim/"); const x = page.locator(".x").first(), say = x.locator(".readout"), b = (name: string) => x.getByRole("button", { name, exact: true }).click(); await x.scrollIntoViewIfNeeded();
  await b("Rename it on one side"); await b("Start it"); await expect(say).toContainText("what it was yesterday"); await b("Ask the referee first"); await b("Start it"); await expect(say).toContainText("won’t start"); await b("Put the name back"); await b("Start it"); await expect(say).toContainText("1.2 metres. Lovely");
});
test("nobody's fault on the robot you bought", async ({ page }) => {
  await page.goto("/notes/compasless-photon-to-thrust/"); const x = page.locator(".x").first(), say = x.locator(".readout"), b = (name: string) => x.getByRole("button", { name, exact: true }).click(); await x.scrollIntoViewIfNeeded();
  for (let i = 0; i < 4; i++) await b("Ask the next one"); await expect(say).toContainText("closed the ticket"); await b("The one you built"); for (let i = 0; i < 4; i++) await b("Open the next one"); await expect(say).toContainText("places to hide");
});
test.describe("no note needs a sideways scroll", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true });
  test("tables and drawings fit a phone", async ({ page }) => {
    for (const u of ["trust-issues", "four-leds", "interview-bottle", "passless", "dhrubotara", "the-2025-workbench"]) { await page.goto(`/notes/${u}/`); expect(await page.locator(".data-region, .diagram-region, .table-scroll").evaluateAll((a) => a.filter((e) => e.scrollWidth > e.clientWidth + 1).length), u).toBe(0); }
  });
});
test("say how long you've got and it fills the time", async ({ page }) => {
  await page.goto("/notes/"); const x = page.locator(".howlong"), t = x.getByRole("slider"), rows = x.locator("li a"), sum = () => x.locator(".howlong-bar i:not([data-left])").evaluateAll((a) => a.reduce((n, e) => n + +e.textContent!, 0));
  expect(await sum()).toBeGreaterThan(7); expect(await sum()).toBeLessThanOrEqual(10); await t.fill("30"); await expect(rows).not.toHaveCount(3); expect(await sum()).toBeGreaterThan(26); expect(await sum()).toBeLessThanOrEqual(30);
  const was = await rows.allTextContents(); await x.getByRole("button", { name: "Something else" }).click(); await expect.poll(() => rows.allTextContents()).not.toEqual(was); await t.fill("1"); await expect(rows).toHaveText(["One thing I was wrong about"]); await expect(rows).toHaveAttribute("href", "/lessons/");
});
test("the mouse gets lost on the sleeping computer, and Ctrl brings it home", async ({ page }) => {
  await page.goto("/work/den/"); const x = page.locator(".x").first(), say = x.locator(".readout"), cv = x.locator("canvas"), b = (name: string) => x.getByRole("button", { name, exact: true }).click(); await x.scrollIntoViewIfNeeded();
  await cv.focus(); for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowUp"); await expect(say).toContainText("can’t click “help”"); await page.keyboard.press("ArrowDown"); for (let i = 0; i < 2; i++) await page.keyboard.press("Control"); await expect(say).toContainText("can’t leave"); await page.waitForTimeout(600); for (let i = 0; i < 3; i++) await page.keyboard.press("Control"); await expect(say).toContainText("It’s home");
  await b("Homie’s awake"); await b("Go to Homie"); await expect(say).toContainText("Same mouse, same keyboard");
});
test("a minute without looking lands next door", async ({ page }) => {
  await page.goto("/work/meghdhut/"); const x = page.locator(".x").first(), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await x.getByRole("button", { name: "Fly for a minute" }).click(); await expect(say).toContainText("17.7 metres", { timeout: 40_000 });
  await x.getByRole("slider").fill("0"); await x.getByRole("button", { name: "Fly for a minute" }).click(); await expect(say).toContainText("29 centimetres", { timeout: 40_000 });
});
test("the bit that was listening is the green board", async ({ page }) => {
  await page.goto("/story/"); const x = page.locator(".x").first(), say = x.locator(".readout"), b = (name: string) => x.getByRole("button", { name, exact: true }).click(); await x.scrollIntoViewIfNeeded(); await expect(x).toContainText("Which bit’s listening?");
  await b("Press the remote"); await expect(say).toContainText("It goes!"); await b("The shell"); await b("The motor"); await b("Press the remote"); await expect(say).toContainText("Something heard you"); await b("The motor"); await b("The green board"); await b("Press the remote"); await expect(say).toContainText("the bit that was listening");
});
test.describe("on a tablet", () => {
  test.use({ viewport: { width: 820, height: 1180 }, hasTouch: true });
  test("every button is on the screen, and two people stand side by side", async ({ page }) => {
    await page.goto("/thinking/"); expect(await page.locator(".chair-tabs button").evaluateAll((a) => a.filter((e) => e.getBoundingClientRect().right > innerWidth).length)).toBe(0);
    await page.goto("/work/arati/"); const two = page.locator(".who2 > div"); const [a, b] = [await two.nth(0).boundingBox(), await two.nth(1).boundingBox()]; expect(Math.abs(a!.y - b!.y)).toBeLessThan(4); expect(b!.x).toBeGreaterThan(a!.x + 200);
  });
});
test("a card's reading time is set like its date", async ({ page }) => { await page.goto("/notes/"); expect(await page.locator(".folio-when").evaluateAll((a) => a.filter((e) => getComputedStyle(e).fontSize !== getComputedStyle(e.querySelector("time")!).fontSize).length)).toBe(0); });
test.describe("a phone on its side", () => {
  test.use({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true });
  test("the name, the machine and the choices share the first screen", async ({ page }) => {
    await page.goto("/"); const box = async (s: string) => (await page.locator(s).first().boundingBox())!, view = await box(".stage-view"), name = await box(".name"), pick = await box(".deck-pick"), links = await box(".hero-words a");
    expect(view.x).toBeGreaterThan(300); expect(view.y).toBeLessThan(80); expect(view.height).toBeGreaterThan(280); expect(name.y + name.height).toBeLessThan(260); expect(pick.y + pick.height).toBeLessThanOrEqual(392); expect(links.y + links.height).toBeLessThanOrEqual(pick.y + 2); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await page.goto("/work/arati/"); expect((await box(".stage-view")).x).toBeGreaterThan(300);
    for (const [width, height] of [[667, 375], [932, 430]]) { await page.setViewportSize({ width, height }); await page.goto("/"); const n = await box(".name"), v = await box(".stage-view"), k = await box(".deck-pick"), l = await page.locator(".hero-words a").last().boundingBox(); expect(n.y, `${width}`).toBeGreaterThan(48); expect(v.x).toBeGreaterThan(width * .4); expect(k.y + k.height).toBeLessThanOrEqual(height + 2); expect(l!.y + l!.height).toBeLessThanOrEqual(k.y + 2); }
  });
  test("every place in the menu is in view", async ({ page }) => {
    await page.goto("/notes/", { waitUntil: "networkidle" }); await page.getByRole("button", { name: /menu/i }).first().click(); const a = page.locator(".patch ul a"); await expect(a.first()).toBeVisible(); await page.waitForTimeout(700); expect(await a.count()).toBe(9); expect(await a.evaluateAll((l) => l.filter((e) => e.getBoundingClientRect().bottom > innerHeight).length)).toBe(0);
  });
});
test("nothing links to a repository nobody else can open", () => {
  const bad = /github\.com\/fh1m\/(Duburi-AI-Machine-Vision|durbin-prototype|Agentic-Harness|Homie|claude-harness|cipher-project|GUI|ECC|nvim-pde)(?![\w-])/i;
  expect(pages().filter((u) => bad.test(readFileSync(join(OUT, u, "index.html"), "utf8")))).toEqual([]);
});
test("a very big screen gets bigger words and a demo that starts at the edge", async ({ page }) => {
  await page.setViewportSize({ width: 2560, height: 1300 }); await page.goto("/story/"); const x = page.locator(".x").first(); await x.scrollIntoViewIfNeeded(); await expect(x.locator("canvas")).toBeVisible(); expect(await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize))).toBeGreaterThan(18.5);
  const a = (await x.boundingBox())!, c = (await x.locator("canvas").boundingBox())!; expect(c.x - a.x).toBeLessThan(60); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});
test("every page has its own words and its own picture when it's shared", () => {
  const seen = new Map<string, string>(), bad: string[] = [];
  for (const u of pages()) { const s = readFileSync(join(OUT, u, "index.html"), "utf8"); if (s.includes('http-equiv="refresh"') || /_not-found|404/.test(u)) continue; const m = (p: string) => s.match(new RegExp(`(?:property|name)="${p}" content="([^"]*)"`))?.[1] ?? "", img = m("og:image"), text = m("description");
    if (!img || !existsSync(join(OUT, new URL(img).pathname))) bad.push(`${u} has no picture ${img}`); else if (seen.has(img)) bad.push(`${u} shares a picture with ${seen.get(img)}`); seen.set(img, u); if (text.length < 20 || text.length > 230 || /\bHe makes\b/.test(text)) bad.push(`${u} says "${text}"`); }
  expect(bad).toEqual([]);
});
test("the printable résumé is set in the site's own type, on two pages, and says where the site is", async ({ page }) => {
  const pdf = readFileSync(join(OUT, "cv/fahim-faisal-cv.pdf")).toString("latin1"); expect(pdf).toContain("ArchivoPrint-Regular"); expect(pdf).not.toContain("/Type3"); expect(pdf.match(/\/Type \/Page\b/g)?.length).toBe(2); expect(pdf).toContain("https://fh1m.me/");
  await page.setViewportSize({ width: 794, height: 1123 }); await page.emulateMedia({ media: "print" }); await page.goto("/cv/"); const a = (await page.locator(".links > *").nth(0).boundingBox())!, b = (await page.locator(".links > *").nth(1).boundingBox())!; expect(b.x - a.x - a.width).toBeGreaterThan(8);
});
test("search engines are told who this is, once per page, and the feed holds every note", () => {
  const read = (u: string) => readFileSync(join(OUT, u, "index.html"), "utf8"), known = (u: string) => JSON.parse(read(u).match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
  const me = known("/")["@graph"].find((x: { "@type": string }) => x["@type"] === "Person"); expect(me.sameAs).toContain("https://github.com/fh1m"); expect(me.alternateName).toContain("ফাহিম ফয়সাল"); expect(known("/notes/dristy/").author.name).toBe("Fahim Faisal");
  for (const u of pages()) if (!/_not-found|404/.test(u)) expect(read(u).match(/rel="canonical"/g)?.length, u).toBe(1);
  const feed = readFileSync(join(OUT, "feed.xml"), "utf8"); expect(feed.match(/<item>/g)!.length).toBe(readdirSync("src/content/notes").filter((f) => f.endsWith(".mdx")).length); expect(feed).not.toContain("Invalid Date");
});
test.describe("a finger on a demo", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test("still scrolls the page", async ({ page, context }) => {
    const cdp = await context.newCDPSession(page);
    for (const u of ["/notes/dristy/", "/work/den/", "/lessons/the-sign-not-the-size/", "/story/", "/work/comma-calib/"]) {
      await page.goto(u); await page.locator(".x", { has: page.locator(".x-body") }).first().scrollIntoViewIfNeeded(); const cv = page.locator(".x canvas").first(); await expect(cv).toBeVisible({ timeout: 15_000 }); await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; const r = document.querySelector(".x canvas")!.getBoundingClientRect(); scrollTo(0, r.top + scrollY - 300); }); await page.waitForTimeout(300);
      const r = (await cv.boundingBox())!, x = r.x + r.width / 2, y = r.y + r.height * .8, was = await page.evaluate(() => scrollY), send = (type: "touchStart" | "touchMove" | "touchEnd", at = 0) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y: y - at }] });
      await send("touchStart"); for (let i = 1; i <= 12; i++) await send("touchMove", i * 14); await send("touchEnd"); await expect.poll(() => page.evaluate(() => scrollY), { message: u }).toBeGreaterThan(was + 60);
    }
  });
});
test("changing your mind quickly breaks nothing", async ({ page }) => {
  const bad: string[] = []; page.on("pageerror", (e) => bad.push(e.message)); await page.goto("/work/", { waitUntil: "networkidle" });
  await page.evaluate(async () => { for (const k of ["Robots", "Vision", "Boards", "All", "Software", "Robots", "All"]) { [...document.querySelectorAll<HTMLElement>("main button")].find((b) => b.textContent === k)!.click(); await new Promise((r) => setTimeout(r, 30)); } }); await page.waitForTimeout(900);
  expect(bad).toEqual([]); await expect(page.locator(".rack > li:visible, main li[data-slug]:visible")).toHaveCount(Object.keys((await import("../src/data/work")).work).length);
});
test.describe("turning the phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test("draws the demo again for its new shape", async ({ page }) => {
    await page.goto("/notes/tracking-without-detection/"); const x = page.locator(".x").first(); await x.scrollIntoViewIfNeeded(); const svg = x.locator("svg.x-svg").first(); await expect(svg).toBeVisible(); const w = async () => +(await svg.getAttribute("viewBox"))!.split(" ")[2]; expect(await w()).toBeLessThan(400);
    await page.setViewportSize({ width: 844, height: 390 }); await expect.poll(w).toBeGreaterThan(700); await page.setViewportSize({ width: 390, height: 844 }); await expect.poll(w).toBeLessThan(400); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await page.goto("/work/meghdhut/"); await page.locator(".x").first().scrollIntoViewIfNeeded(); const cv = page.locator(".x canvas").first(); await expect(cv).toBeVisible(); await page.setViewportSize({ width: 844, height: 390 }); await expect.poll(async () => (await cv.boundingBox())!.width).toBeGreaterThan(480); await expect(page.locator(".x canvas")).toHaveCount(1); await page.getByRole("button", { name: "Fly for a minute" }).click(); await expect(page.locator(".x .readout").first()).toContainText("Off it goes");
  });
});
test("search answers what a recruiter types, forgives a slip, and reads Bangla", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" }); await page.keyboard.press("/"); const f = page.locator(".patch-find"), first = page.locator(".patch-hits a b").first(); await expect(f).toBeVisible();
  for (const [q, want] of [["email", "Email me"], ["hire", "Hire me"], ["linkedin", "LinkedIn"], ["resume", "Résumé"], ["publications", "Résumé"], ["esp32", "Hengla"], ["kalman", "Arati"], ["আরতি", "Arati"], ["mother", "Story"]]) { await f.fill(q); await expect(first, q).toContainText(want); }
  await f.fill("kalmn"); await expect(page.locator(".patch-none")).toContainText("I looked for “kalman”"); await expect(first).toContainText("Arati"); await f.fill("xyzzy"); await expect(page.locator(".patch-none a")).toHaveAttribute("href", /^mailto:/);
});
test("each project says what it was built with", async ({ page }) => { await page.goto("/work/hengla/"); await expect(page.locator(".facts")).toContainText("Built withC, C++, ESP32"); });
test("the pool film has captions, and its moments take you there", async ({ page }) => {
  await page.goto("/notes/arati-water-tests/"); const v = page.locator("video[data-film=sauvc]"), m = page.locator(".moments button"); await expect(m).toHaveCount(5); await expect(v.locator("track[kind=captions]")).toHaveCount(1); expect(readFileSync(join(OUT, "media/arati/sauvc-pool.en.vtt"), "utf8")).toMatch(/^WEBVTT/);
  await m.nth(4).scrollIntoViewIfNeeded(); await m.nth(4).click(); await expect.poll(() => v.evaluate((e: HTMLVideoElement) => e.currentTime), { timeout: 30_000 }).toBeGreaterThanOrEqual(34.9); await expect(m.nth(4)).toHaveAttribute("aria-current", "true"); await expect(m.nth(1)).not.toHaveAttribute("aria-current", "true");
  await page.goto("/work/arati/"); await expect(page.locator(".film-plate .moments button")).toHaveCount(5);
});
test("on a short laptop the take-apart robots are whole, and clear of their headings", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 650 }); for (const u of ["/work/duburi/", "/work/arati/"]) { await page.goto(u); await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, document.querySelector(".pair")!.getBoundingClientRect().top + scrollY - 66); }); const s = (await page.locator(".pair-stage").boundingBox())!; expect(s.y + s.height * .98, u).toBeLessThan(650); expect(s.y, u).toBeGreaterThan(80); }
});
test.describe("on a phone the page comes first", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test("nothing leans or spins while nobody touches the remote, and icons wait for the scroll to stop", async ({ page }) => {
    await page.goto("/"); await page.waitForSelector(".bench[data-state=ready]", { timeout: 100_000 }); await page.waitForTimeout(1500); const n = await page.evaluate(() => new Promise<number>((ok) => { let k = 0; const o = new MutationObserver((l) => { k += l.length; }); o.observe(document.querySelector(".name")!, { attributes: true, subtree: true, attributeFilter: ["style"] }); setTimeout(() => { o.disconnect(); ok(k); }, 1500); })); expect(n).toBe(0);
    await page.goto("/work/"); await page.waitForTimeout(700); const awake = await page.evaluate(async () => { document.documentElement.style.scrollBehavior = "auto"; for (let i = 0; i < 20; i++) { scrollBy(0, 60); await new Promise((r) => setTimeout(r, 25)); } return [...document.querySelectorAll(".picto[data-live]:not([data-rest])")].filter((e) => !e.closest(".patrol")).length; }); expect(awake).toBe(0);
  });
});

test.describe("pictures sit in full rows", () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  for (const url of ["/story/", "/work/duburi/", "/work/aerd/", "/notes/duburi/", "/notes/arati/"]) test(`every row on ${url} reaches both edges at one height`, async ({ page }) => {
    await page.goto(url); const bad = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>(".row:not([data-beside])")].flatMap((row) => { const g = [...row.querySelectorAll<HTMLElement>(".glass")].map((e) => e.getBoundingClientRect()), box = row.getBoundingClientRect(); const high = g.map((q) => q.height), short = box.right - g.at(-1)!.right; return g.length < 2 || Math.max(...high) - Math.min(...high) > 2 || Math.abs(short) > 2 ? [`${g.length} pictures, ${Math.round(short)} px short, heights ${high.map(Math.round)}`] : []; }));
    expect(bad).toEqual([]);
  });
});
test("the pool replay shows the robot's own rows, and dragging moves through them", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/"); const pool = page.locator("#pool"); await pool.scrollIntoViewIfNeeded(); const row = pool.locator(".pool-row"); await expect(row).toHaveText(/^21:16:\d\d,ARMED,Auto,/, { timeout: 20_000 });
  await pool.getByRole("button", { name: "21:02" }).click(); await expect(row).toHaveText(/^21:02:/); const was = await row.textContent(); await pool.getByRole("slider").fill("30"); await expect(row).not.toHaveText(was!); await expect(pool.locator("code")).toContainText("grep -c ARMED");
});
test("one sentence grows up as you drag it", async ({ page }) => {
  await page.goto("/story/"); const same = page.locator(".same"), run = same.getByRole("slider"); await run.focus(); await run.press("Home"); await expect(same.locator(".same-say")).toHaveText(/a little green board listens\. my thumb decides\./i); await run.press("End"); await expect(same.locator(".same-say")).toContainText("a file you can read out loud"); await expect(same.locator(".same-taught a")).toHaveAttribute("href", "/work/arati/");
});

test("a hiring lead finds the page, a tool, and an address", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto("/"); await page.locator(".places a").filter({ visible: true }).click(); await expect(page).toHaveURL(/\/hire\/$/); await expect(page.getByRole("link", { name: "Email me" }).first()).toHaveAttribute("href", /^mailto:/);
  const tools = page.locator(".tools"); await tools.getByRole("button", { name: /^MAVLink/ }).click(); await expect(tools.locator(".tools-say")).toContainText("Arati"); expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});

test("scrolling opens the machine: each stop brings its own picture, and the words have a way out to Compasless", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto("/work/kutum/"); const reel = page.locator(".reel"); const seen = new Set<string>(); page.on("response", (r) => { if (/\/reel\/arati\/desktop\/\d+\.avif$/.test(r.url()) && r.ok()) seen.add(r.url()); });
  await reel.locator("li").nth(1).scrollIntoViewIfNeeded(); await expect.poll(() => seen.size, { timeout: 20_000 }).toBeGreaterThan(5); await expect.poll(() => reel.locator("canvas").evaluate((c: HTMLCanvasElement) => { const d = c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data; let lit = 0; for (let i = 0; i < d.length; i += 400) if (d[i] + d[i + 1] + d[i + 2] > 90) lit++; return lit; }), { timeout: 20_000 }).toBeGreaterThan(200);
  await expect(reel.locator(".reel-by a").last()).toHaveAttribute("href", /compasless\.github\.io/);
});
test("with motion off, looking inside is a set of plain pictures", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/work/hengla/"); const pics = page.locator(".reel li > img"); await expect(pics).toHaveCount(6); await pics.nth(2).scrollIntoViewIfNeeded(); await expect(pics.nth(2)).toBeVisible(); await expect(page.locator(".reel-stick")).toBeHidden();
});

test("jumping into the middle of a machine shows the picture that goes with the words", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto("/work/arati/"); await page.locator(".reel").evaluate((e) => { document.documentElement.style.scrollBehavior = "auto"; const q = e.querySelectorAll("li")[7].getBoundingClientRect(); scrollTo(0, q.top + q.height / 2 + scrollY - innerHeight / 2); });
  await expect.poll(() => page.locator(".reel canvas").evaluate((c: HTMLCanvasElement) => Math.abs(+(c.dataset.at ?? -999) - 288)), { timeout: 15_000 }).toBeLessThanOrEqual(2);
});

test.describe("a small graphics chip", () => {
  test.use({ storageState: { cookies: [], origins: [{ origin: "http://127.0.0.1:4322", localStorage: [{ name: "chip", value: "small" }] }] } });
  test("Home opens on a film, comes apart as you scroll, and builds nothing until somebody reaches for it", async ({ page }) => {
    const code: string[] = []; page.on("request", (r) => { if (/arati\.bin|worker/.test(r.url())) code.push(r.url()); });
    await page.goto("/"); await expect(page.locator('.bench[data-state="film"]')).toBeAttached({ timeout: 20_000 }); await expect.poll(() => page.locator(".bench-film video").evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 20_000 }).toBeGreaterThan(.2);
    await page.locator('.job[data-job="brain"]').evaluate((e) => { document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, e.getBoundingClientRect().top + scrollY - innerHeight * .15); }); await expect(page.locator(".bench-film")).toHaveAttribute("data-apart", "", { timeout: 20_000 }); await expect.poll(() => page.locator(".bench-film canvas").getAttribute("data-at"), { timeout: 20_000 }).toMatch(/^(3|4|5)\d$/);
    expect(await page.locator(".stage-view > canvas").count()).toBe(0); expect(code).toEqual([]);
    await page.evaluate(() => scrollTo(0, 0)); await page.locator('[data-id="arati"]').click(); await expect(page.locator(".bench")).toHaveAttribute("data-machine", "arati"); await expect(page.locator(".bench-film img")).toHaveAttribute("src", /arati/); await expect(page.locator('.bench[data-state="ready"]')).toBeAttached({ timeout: 100_000 }); await expect(page.locator(".bench")).toHaveAttribute("data-machine", "arati");
  });
});
test("the log: every dot is a commit, the filters count, and the arrow keys walk", async ({ page }) => {
  await page.goto("/log/"); const n = page.locator(".logf-n"), field = page.locator(".logf canvas"); await expect(field).toHaveAttribute("aria-valuemax", /^\d{4}$/, { timeout: 15_000 }); const all = +(await field.getAttribute("aria-valuemax"))!;
  await page.getByRole("button", { name: "Three words or fewer" }).click(); await expect(page.locator(".logf-words")).toHaveText("learning"); expect(+(await n.innerText()).replace(",", "")).toBeLessThan(all); const was = await page.locator(".logf-when").innerText(); await field.focus(); await page.keyboard.press("ArrowRight"); await expect(page.locator(".logf-when")).not.toHaveText(was);
  await expect(page.locator(".logf-words a")).toHaveAttribute("href", /^https:\/\/github\.com\/(fh1m|Compasless)\/[^/]+\/commit\/[0-9a-f]{7,}$/);
});
test("a trail opens one commit at a time, or all at once", async ({ page }) => {
  await page.goto("/log/"); const t = page.locator("#gates"), open = t.locator("li").filter({ visible: true }); await expect(open).toHaveCount(1); await t.getByRole("button", { name: /later/ }).click(); await expect(open).toHaveCount(2); await t.getByRole("button", { name: "Tell me how it ends" }).click(); await expect(open).toHaveCount(6); await expect(t.locator(".hunt-end").filter({ visible: true })).toContainText("politely");
  await expect(page.locator(".hunt")).toHaveCount(trails.length);
});
test("nothing asks the browser to walk along a curve while the page is opening", async ({ page }) => {
  // It once did, 663 times, and held every visit to Home still for a third of a second.
  await page.addInitScript(() => { const w = window as unknown as { walks: number }, p = SVGGeometryElement.prototype, was = p.getPointAtLength; w.walks = 0; p.getPointAtLength = function (d) { w.walks++; return was.call(this, d); }; });
  await page.goto("/"); await page.waitForTimeout(1500); expect(await page.evaluate(() => (window as unknown as { walks: number }).walks)).toBeLessThan(20);
});

test("a detector can teach itself up, and a dirtier pool teaches it down", async ({ page }) => {
  await page.goto("/notes/the-same-gate-in-different-water/"); const x = page.locator(".x").filter({ hasText: "Let it teach itself" }), say = x.locator(".readout"), teach = x.getByRole("button", { name: "Let it teach itself once" }); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("106 of 120", { timeout: 20_000 });
  await teach.click(); await teach.click(); await expect(say).toContainText("120 of 120"); await x.getByLabel("How dirty is the new pool?").fill("60"); await expect(say).toContainText("83 of 120"); for (let i = 0; i < 3; i++) await teach.click(); await expect(say).toContainText("stopped seeing gates");
});
test("the class robot can be broken, and the right part owns up", async ({ page }) => {
  await page.goto("/work/robot-class/"); const x = page.locator(".x").first(), say = x.locator(".readout"), b = (n: string) => x.getByRole("button", { name: n, exact: true }); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("nothing happens", { timeout: 20_000 }); await x.getByLabel("Where’s your hand?").fill("10"); await expect(say).toContainText("That’s a robot");
  await b("Break something").click(); await expect(say).toContainText("Which one’s lying"); for (const n of ["It’s the eye", "It’s the rule", "It’s the muscle"]) { await b(n).click(); if ((await say.innerText()).includes("Fixed.")) break; } await expect(say).toContainText("Fixed.");
});
test("somebody in Berlin can see whether Dhaka is up", async ({ browser }) => {
  const c = await browser.newContext({ timezoneId: "Europe/Berlin" }), page = await c.newPage(); await page.clock.setFixedTime(new Date("2026-12-24T09:00:00Z")); await page.goto("/hire/"); await expect(page.locator(".awake-now")).toContainText("15:00"); await expect(page.locator(".awake")).toContainText("5 hours ahead of you"); await expect(page.locator(".awake li[data-desk]")).toHaveCount(8); await c.close();
});
test("the half-minute film says what it is showing, and each line jumps to it", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/hire/"); const h = page.locator(".half"); await h.scrollIntoViewIfNeeded(); await expect(h.locator("li")).toHaveCount(6); await expect(h.locator("li").first()).toHaveAttribute("data-on", "true");
  await h.getByRole("button", { name: "Play from: Looking for a box" }).click(); await expect.poll(() => h.locator("video").evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 20_000 }).toBeGreaterThan(14.9); await expect(h.locator("li").nth(3)).toHaveAttribute("data-on", "true", { timeout: 20_000 });
});
test("the 2024 detector keeps its answer when the arrows turn, and changes it when the paint does", async ({ page }) => {
  await page.goto("/notes/red-from-blue/"); const x = page.locator(".x").first(), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("It got both", { timeout: 30_000 });
  await x.getByRole("button", { name: "Turn only the arrows" }).click(); await expect(say).toContainText("Both wrong"); await x.getByRole("button", { name: "Swap the paint" }).click(); await expect(say).toContainText("changes its mind"); await expect(x.locator("canvas")).toBeVisible();
});
test("Meghdhut's recorded flights play, and the smudged one reports success in the wrong place", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/work/meghdhut/"); const x = page.locator(".x", { hasText: "Four flights" }), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("1.3 cm", { timeout: 30_000 });
  await x.getByRole("button", { name: "Smudge the lens" }).click(); await expect(say).toContainText("90 cm"); await x.getByRole("button", { name: "Make it lighter than it thinks" }).click(); await expect(say).toContainText("3.2 seconds");
});
test("the whole evening can be stepped through, and it owns up to the hold at the surface", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/notes/an-hour-and-three-quarters/"); const x = page.locator(".x").first(), say = x.locator(".readout"), next = x.getByRole("button", { name: "Next moment" }); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("switched off", { timeout: 30_000 });
  await next.click(); await expect(say).toContainText("Stay there"); await next.click(); await expect(say).toContainText("Panic"); await next.click(); await expect(say).toContainText("was the surface"); await expect(x.locator("output")).toContainText("19:58");
});
test("thirteen versions steer the same, and three new numbers don't", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/notes/it-ran/"); const x = page.locator(".x").first(), say = x.locator(".readout"), s = x.locator("input[type=range]"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("45 times", { timeout: 30_000 });
  await s.fill("13"); await expect(say).toContainText("2,550 lines"); await expect(say).toContainText("45 times"); await x.getByRole("button", { name: "Three new ones" }).click(); await expect(say).toContainText("2.5 %");
});
test("a robot that carries on after a failure finishes more jobs", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/notes/i-read-the-winners-code/"); const x = page.locator(".x").first(), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("1 out of 4", { timeout: 30_000 });
  await x.getByRole("button", { name: "Carry on anyway" }).click(); await expect(say).toContainText("3 out of 4"); await x.getByRole("button", { name: "Break: octagon" }).click(); await expect(say).toContainText("All four");
});
test("the four newest projects have something that answers back", async ({ page }) => {
  test.setTimeout(150_000); await page.emulateMedia({ reducedMotion: "reduce" });
  const open = async (slug: string, first: string) => { await page.goto(`/work/${slug}/`); const x = page.locator(".x").first(), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText(first, { timeout: 30_000 }); return { x, say, press: (name: string) => x.getByRole("button", { name, exact: true }).click() }; };
  const b = await open("small-boards", "The carrier"); await b.press("Ask the checker"); await expect(b.say).toContainText("21 complaints"); await b.press("NavPuck"); await expect(b.say).toContainText("255 complaints");
  const r = await open("radio-lab", "People talking"); await r.x.locator("input").fill("19000"); await expect(r.say).toContainText("There it is"); await r.x.locator("input").fill("38000"); await expect(r.say).toContainText("difference between your ears");
  const e = await open("ekchokh", "As I wrote it"); await e.press("Forwards"); await expect(e.say).toContainText("going the other way"); await e.press("Fixed"); await e.press("Forwards"); await expect(e.say).toContainText("Right direction");
  const n = await open("northless", "nine satellites"); await n.x.locator("input").fill("100"); await expect(n.say).toContainText("60 seconds without them"); await n.press("Count your steps"); await expect(n.say).toContainText("counting its own steps");
});

test("you be the detector: a gate can be found, missed, and found by keyboard", async ({ page }) => {
  await page.goto("/notes/the-same-gate-in-different-water/");
  const pic = page.locator(".gate-pic"), say = page.locator(".gate-play .readout"), go = page.locator(".gate-play button");
  await pic.scrollIntoViewIfNeeded(); await expect(say).toContainText("There’s a gate in here");
  const b = (await pic.boundingBox())!;
  await pic.click({ position: { x: b.width * .47, y: b.height * .6 } }); await expect(say).toContainText("That’s it."); await expect(say).toContainText("51 shades");
  await go.click(); await pic.click({ position: { x: 6, y: 6 } }); await expect(say).toContainText("Not there");
  await go.click(); await go.click(); await expect(say).toContainText("It’s in the box");                 // “I can’t see one”
  await go.click(); await pic.focus(); await page.keyboard.press("ArrowDown"); await page.keyboard.press("ArrowDown"); await page.keyboard.press("Enter"); await expect(pic).not.toHaveAttribute("data-done", "");
});
test("a note's cover is as wide as the phone, not a sliver", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  for (const n of ["dhara", "passless", "the-engine-room"]) { await page.goto(`/notes/${n}/`); expect((await page.locator(".note-face, .note-drawn").boundingBox())!.width).toBeGreaterThan(280); }
});
test("turning off half always finds the broken change in four goes", async ({ page }) => {
  await page.goto("/work/nvim/"); const x = page.locator(".x").filter({ hasText: "It worked yesterday" }), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText("one of them broke it", { timeout: 20_000 });
  for (let i = 0; i < 4 && !(await say.innerText()).includes("It was “"); i++) { await x.getByRole("button", { name: "Turn off half" }).click(); await x.getByRole("button", { name: "Open the editor" }).click(); }
  await expect(say).toContainText("It was “");
});
test("a lesson shows the line it is about, and links the commit", async ({ page }) => {
  await page.goto("/lessons/age-since-arrival/"); const e = page.locator(".exhibit"); await expect(e).toContainText("self._latest_stamp = time.monotonic()"); await expect(e).toContainText("self._latest_stamp = stamp"); await expect(e.locator("a")).toHaveAttribute("href", /arati_ws\/commit\/60f812a/);
});
test("a finder with nobody listening waits, and a shop with two tills kept is never late", async ({ page }) => {
  test.setTimeout(90_000); const open = async (slug: string, first: string) => { await page.goto(`/work/${slug}/`); const x = page.locator(".x").first(), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).toContainText(first, { timeout: 30_000 }); return { say, press: (name: string) => x.getByRole("button", { name, exact: true }).click() }; };
  const p = await open("zondo", "Which do you start first"); await p.press("Start the finder"); await expect(p.say).toContainText("Nothing. No error either."); await p.press("Start the teller"); await expect(p.say).toContainText("there it goes"); await p.press("Stop the teller"); await expect(p.say).toContainText("both gone");
  const t = await open("punctual-pi", "Late "); await t.press("Keep two for the robot"); await expect(t.say).toContainText("a thousand times out of a thousand");
});
