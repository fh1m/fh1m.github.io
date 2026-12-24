#!/usr/bin/env node
/** A minimal static server for out/ (tests and the CV printer). Unknown paths serve out/404.html. */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".pdf": "application/pdf", ".mp4": "video/mp4", ".txt": "text/plain", ".vtt": "text/vtt", ".xml": "application/xml" };

export function serve(port = 0) {
  const server = createServer(async (req, res) => {
    const p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
    let file = join(OUT, p);
    if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, "index.html");
    try {
      const body = await readFile(file);
      const type = { "content-type": TYPES[extname(file)] ?? "application/octet-stream", "accept-ranges": "bytes" }, part = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? "");
      if (part && +part[1] < body.length) { const from = +part[1], to = Math.min(part[2] ? +part[2] : body.length - 1, body.length - 1); res.writeHead(206, { ...type, "content-range": `bytes ${from}-${to}/${body.length}`, "content-length": to - from + 1 }); res.end(body.subarray(from, to + 1)); return; } /* a film can only be jumped into if the server gives out pieces, as the real host does */
      res.writeHead(200, { ...type, "content-length": body.length });
      res.end(body);
    } catch {
      res.writeHead(404, { "content-type": TYPES[".html"] });
      res.end(await readFile(join(OUT, "404.html")).catch(() => ""));
    }
  });
  return new Promise((resolve) => server.listen(port, "127.0.0.1", () => resolve(server)));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const s = await serve(Number(process.argv[2] ?? 4322));
  console.log(`serving out/ on http://127.0.0.1:${s.address().port}`);
}
