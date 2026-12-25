import { test, expect, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";

const START = ["/", "/work/", "/story/", "/thinking/", "/notes/", "/hire/", "/resume/", "/log/", "/now/", "/lessons/"];
const LOOK = new Set(["/", "/work/", "/work/arati/", "/work/duburi/", "/work/comma-calib/", "/work/rupsha/", "/work/half-a-second/", "/work/kutum/", "/log/", "/hire/", "/story/", "/notes/arati/"]);

async function pages(page: Page) {
  const all = new Set(START);
  for (const s of START) for (const m of (await (await page.request.get(s)).text()).matchAll(/href="(\/(?:work|notes)\/[a-z0-9-]+\/)"/g)) all.add(m[1]);
  return [...all];
}
for (const [name, width, height] of [["desktop", 1366, 768], ["phone", 390, 844]] as const) test(`every page opens clean, ${name}`, async ({ page }, info) => {
  mkdirSync("browsers/shots", { recursive: true }); await page.setViewportSize({ width, height });
  const wrong: string[] = []; let at = ""; page.on("pageerror", (e) => wrong.push(`${at} error: ${e.message.slice(0, 160)}`));
  const list = await pages(page); expect(list.length).toBeGreaterThan(90);
  for (at of list) {
    if ((await (await page.request.get(at)).text()).includes('http-equiv="refresh"')) continue; // an old address that forwards
    const r = await page.goto(at, { waitUntil: "load" }).catch((e) => { wrong.push(`${at} did not open: ${String(e).slice(0, 120)}`); return null; });
    if (!r) continue; if (r.status() !== 200) wrong.push(`${at} answered ${r.status()}`);
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise((f) => setTimeout(f, 60)); } });
    if (await page.evaluate(() => [...document.images].some((i) => i.complete && !i.naturalWidth && i.currentSrc))) await page.waitForTimeout(6000); // a lost picture is asked for twice more; it only counts if it never comes
    const seen = await page.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, broken: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.currentSrc).map((i) => i.currentSrc), twice: [...document.querySelectorAll("[id]")].map((e) => e.id).filter((x, i, l) => l.indexOf(x) !== i && !document.querySelector(`svg #${CSS.escape(x)}`)) }));
    if (seen.over > 1) wrong.push(`${at} is ${seen.over} px too wide`); if (seen.broken.length) wrong.push(`${at} broken picture ${seen.broken[0]}`);
    if (seen.twice.length) wrong.push(`${at} two things named ${seen.twice[0]}`);
    if (LOOK.has(at)) { await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(1500); await page.screenshot({ path: `browsers/shots/${info.project.name}-${name}${at.replaceAll("/", "_")}.png` }); }
  }
  console.log(`${list.length} pages, ${wrong.length} things wrong`); expect(wrong).toEqual([]);
});
for (const [where, id] of [["/", "film"], ["/work/arati/", "taken-apart"], ["/log/", "film"], ["/lessons/", "film"]] as const) test(`the film on ${where} plays`, async ({ page }, info) => {
  mkdirSync("browsers/shots", { recursive: true }); await page.goto(where); const film = page.locator(`#${id}`); await film.scrollIntoViewIfNeeded(); await film.getByRole("button", { name: "Play" }).click();
  const state = () => film.locator("video").evaluate((v: HTMLVideoElement) => ({ t: v.currentTime, error: v.error?.message ?? null }));
  await expect.poll(async () => (await state()).t, { timeout: 60_000 }).toBeGreaterThan(4).catch(async () => { throw new Error(JSON.stringify(await state())); });
  await film.screenshot({ path: `browsers/shots/${info.project.name}-film${where.replaceAll("/", "_")}.png` });
});
const TRY = [["/work/comma-calib/", "Now let it vote", "One minus sign later", "0.17 % wrong"], ["/work/rupsha/", "Drive up to the post", "17° up", "Close enough"], ["/work/drowsy-driver/", "Wake him up", "Forgive a blink", ""]] as const;
for (const [where, title, press, says] of TRY) test(`${title}: pressing it does something`, async ({ page }) => {
  await page.goto(where); const x = page.locator(".x", { hasText: title }).first(), say = x.locator(".readout"); await x.scrollIntoViewIfNeeded(); await expect(say).not.toBeEmpty({ timeout: 20_000 });
  if (where === "/work/rupsha/") await x.locator("input[type=range]").fill("1.5");
  const before = await say.textContent(); await x.getByRole("button", { name: press }).click(); await expect(say).not.toHaveText(before ?? ""); if (says) await expect(say).toContainText(says);
});
