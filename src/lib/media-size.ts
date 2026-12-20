import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { imageMetadata } from "astro/assets/utils";

const publicDir = resolve("public");

/** Server-only: local originals provide their own dimensions, including new archive assets. */
export async function mediaSize(src: string) {
  if (!src.startsWith("/") || src.startsWith("//")) return undefined;
  const path = resolve(publicDir, `.${decodeURIComponent(src.split(/[?#]/, 1)[0])}`);
  if (!path.startsWith(publicDir + sep)) throw new Error(`Not a public asset: ${src}`);
  const { width, height } = await imageMetadata(await readFile(path), src);
  return { width, height, aspect: width / height };
}
