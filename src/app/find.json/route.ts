import { readFileSync } from "node:fs";
import { cards } from "@/lib/cards";
import { allNotes } from "@/lib/notes";
import { lessons } from "@/data/lessons";
import { projects } from "@/data/elements";
import { projectContext } from "@/data/project-context";
import { deep } from "@/lib/deep";
import { education, publications, roles, skills } from "@/data/facts";
/** What the menu's search looks through: every page, with enough of its words to be found by them. Built once, fetched when the menu first opens. */
export const dynamic = "force-static";
export interface Found { t: string; h: string; k: string; s: string; w: string }
const plain = (x: string) => x.replace(/<[^>]+>|[{}[\]"`*#_|]/g, " ").replace(/\s+/g, " ").toLowerCase();
const words = (x: string) => [...new Set(plain(x).split(/[^\p{L}\p{N}.+-]+/u).filter((v) => v.length > 2))].join(" ");
const read = (p: string) => { try { return readFileSync(p, "utf8"); } catch { return ""; } };
export function GET() {
  const all: Found[] = [
    ...[["Work", "/work/", "Every project"], ["How I think", "/thinking/", "Six faults for you to solve"], ["Story", "/story/", "From toy cars to now"], ["Notes", "/notes/", "What broke, at length"], ["What I got wrong", "/lessons/", "With the commits"], ["Now", "/now/", "What I’m on this week"], ["Résumé", "/cv/", "CV: experience, results, papers, skills, education"]].map(([t, h, s]) => ({ t, h, s, k: "Page", w: words(`${t} ${s} ${h === "/cv/" ? JSON.stringify([roles, publications, skills, education]) : ""}`) })),
    ...cards.map((c) => { const p = projects.find((x) => x.slug === c.slug)!, x = projectContext[c.slug]; return { t: c.title, h: c.href, k: "Project", s: c.line, w: words(`${c.title} ${c.bn ?? ""} ${c.line} ${p.role} ${p.summary} ${x?.problem} ${x?.approach} ${c.kind.join(" ")} ${deep(c.slug) ? read(`src/content/projects/${c.slug}.mdx`) : ""}`) }; }),
    ...allNotes().map((n) => ({ t: n.title, h: `/notes/${n.slug}/`, k: "Note", s: n.dek, w: words(`${n.title} ${n.dek} ${n.series} ${read(`src/content/notes/${n.slug}.mdx`).split("---").slice(2).join(" ").slice(0, 6000)}`) })),
    ...lessons.map((l) => ({ t: l.title, h: `/lessons/${l.slug}/`, k: "Mistake", s: l.lesson, w: words(Object.values(l).filter((v) => typeof v === "string").join(" ")) })),
  ];
  return Response.json(all);
}
