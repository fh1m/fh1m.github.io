/** Writes src/data/blur.json: a 12-pixel version of every picture, shown in its frame until the real one arrives. Run after adding pictures: node scripts/blur.mjs */
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
const root = "public", out = {};
for (const f of readdirSync(join(root, "media"), { recursive: true }).filter((f) => f.endsWith(".webp") && !f.startsWith("_s/")).sort()) {
  const b = await sharp(join(root, "media", f)).resize(12).webp({ quality: 35, alphaQuality: 0 }).toBuffer();
  out[`/media/${f}`] = b.toString("base64");
}
writeFileSync("src/data/blur.json", JSON.stringify(out)); console.log(Object.keys(out).length, "pictures");
