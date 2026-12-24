import type { Metadata } from "next";
/** What a page looks like when somebody pastes its address somewhere: its own words and its own picture (scripts/share.mjs draws them). */
const plain = (s: string) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
/** Whole sentences, up to about what a search result or a chat will show. */
export function brief(text: string, max = 165) {
  const s = plain(text); if (s.length <= max) return s; let out = ""; for (const part of s.match(/[^.!?]+[.!?]+["”’)]*\s*/g) ?? []) { if ((out + part).trim().length > max) break; out += part; }
  return out.trim().length > 60 ? out.trim() : `${s.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}
export function share(path: string, title: string, text: string): Metadata {
  const description = brief(text), image = `/media/share/${path.replace(/^\/|\/$/g, "").replaceAll("/", "-") || "home"}.jpg`;
  return { ...(path === "/" ? {} : { title }), description, alternates: { canonical: path, types: { "application/rss+xml": "/feed.xml" } }, openGraph: { type: "website", siteName: "Fahim Faisal", url: path, title, description, images: [{ url: image, width: 1200, height: 630, alt: `${title}. ${description}` }] }, twitter: { card: "summary_large_image", title, description, images: [image] } };
}
