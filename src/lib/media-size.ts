import { readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { imageSize } from "image-size";

const publicDir = resolve("public");

/** Server-only: read a public image's own dimensions so layout never shifts. */
export function mediaSize(src: string) {
  if (!src.startsWith("/") || src.startsWith("//")) return undefined;
  const path = resolve(publicDir, `.${decodeURIComponent(src.split(/[?#]/, 1)[0])}`);
  if (!path.startsWith(publicDir + sep)) throw new Error(`Not a public asset: ${src}`);
  try {
    const { width = 0, height = 0 } = imageSize(readFileSync(path));
    return width && height ? { width, height } : undefined;
  } catch {
    return undefined;
  }
}
