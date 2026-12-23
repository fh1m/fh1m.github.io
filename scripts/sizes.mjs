/** Makes the smaller copies that cards and thumbnails show, in public/media/_s, and lists them in src/data/sizes.json. Unpacking a full-size photo to fill a small card is what made scrolling stutter. Run after adding pictures: node scripts/sizes.mjs */
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";
const root = "public/media", out = {}; let made = 0;
for (const f of readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".webp") && !/^(_s|turn)\//.test(f)).sort()) {
  const from = join(root, f), { width = 0 } = await sharp(from).metadata(), has = [];
  for (const w of [560, 1000]) {
    if (width < w * 1.35) continue; const to = join(root, "_s", f.replace(/\.webp$/, `-${w}.webp`)); has.push(w);
    if (existsSync(to) && statSync(to).mtimeMs >= statSync(from).mtimeMs) continue;
    mkdirSync(dirname(to), { recursive: true }); await sharp(from).resize(w).webp({ quality: 80, effort: 5 }).toFile(to); made++;
  }
  if (has.length) out[`/media/${f}`] = [width, ...has];
}
writeFileSync("src/data/sizes.json", JSON.stringify(out)); console.log(Object.keys(out).length, "pictures have smaller copies;", made, "made now");
