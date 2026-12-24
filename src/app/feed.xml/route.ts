import { allNotes, seriesTitle } from "@/lib/notes";
/** The notes, for anybody who still uses a feed reader. A note dated only to the month carries no day here either. */
export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function GET() {
  const items = allNotes().map((n) => { const url = `https://fh1m.me/notes/${n.slug}/`; return `<item><title>${esc(n.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><category>${esc(seriesTitle[n.series])}</category>${/^\d{4}-\d\d-\d\d$/.test(n.date) ? `<pubDate>${new Date(`${n.date}T00:00:00Z`).toUTCString()}</pubDate>` : ""}<description>${esc(n.dek)}</description></item>`; });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Fahim Faisal: Notes</title><link>https://fh1m.me/notes/</link><atom:link href="https://fh1m.me/feed.xml" rel="self" type="application/rss+xml"/><description>What broke, in detail.</description><language>en-gb</language>\n${items.join("\n")}\n</channel></rss>\n`, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
