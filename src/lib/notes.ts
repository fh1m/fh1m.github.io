import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const DIR = join(process.cwd(), "src/content/notes");

/** Frontmatter contract for every note. A note that breaks it fails the build. */
export const NoteMeta = z.object({
  title: z.string(),
  dek: z.string(),
  date: z.string(),
  series: z.enum(["machines", "water", "seeing", "time", "truth", "build"]),
  part: z.number().int().positive(),
  kind: z.enum(["project", "essay", "regrade", "story"]),
  repo: z.string().optional(),
  sources: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  hero: z.string().optional(),
  heroAlt: z.string().optional(),
  heroCaption: z.string().optional(),
  heroPlot: z.boolean().default(false),
  /** The picture belongs further down, where the text talks about it. Cards still use it; the page opens with a pictogram. */
  heroInline: z.boolean().default(false),
});
export type Note = z.infer<typeof NoteMeta> & { slug: string };

export function allNotes(): Note[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const slug = f.replace(/\.mdx$/, "");
      const parsed = NoteMeta.safeParse(matter(readFileSync(join(DIR, f), "utf8")).data);
      if (!parsed.success) throw new Error(`Bad frontmatter in ${f}: ${parsed.error.message}`);
      return { ...parsed.data, slug };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const noteBySlug = (slug: string) => allNotes().find((n) => n.slug === slug);

export const seriesTitle: Record<Note["series"], string> = {
  machines: "Machines", water: "Water", seeing: "Seeing", time: "Time", truth: "Truth", build: "Build",
};
