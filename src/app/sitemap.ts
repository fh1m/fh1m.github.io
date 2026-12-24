import type { MetadataRoute } from "next";
import { allNotes } from "@/lib/notes";
import { projects } from "@/data/elements";
import { lessons } from "@/data/lessons";

export const dynamic = "force-static";
const SITE = "https://fh1m.me";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/work/", "/notes/", "/story/", "/now/", "/cv/", "/lessons/", "/log/", "/thinking/", "/hire/",
    ...projects.map((p) => `/work/${p.slug}/`), ...allNotes().map((n) => `/notes/${n.slug}/`), ...lessons.map((l) => `/lessons/${l.slug}/`)];
  return paths.map((p) => ({ url: SITE + p }));
}
