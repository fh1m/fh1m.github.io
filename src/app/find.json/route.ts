import { readFileSync } from "node:fs";
import { cards } from "@/lib/cards";
import { allNotes } from "@/lib/notes";
import { lessons } from "@/data/lessons";
import { projects } from "@/data/elements";
import { projectContext } from "@/data/project-context";
import { deep } from "@/lib/deep";
import { education, person, publications, roles, skills } from "@/data/facts";
import { built } from "@/data/built";
import { chapters } from "@/data/story";
import { rungs } from "@/data/thinking";
/** When two projects answer equally well, the one that got further goes first. */
const rung = (slug: string) => rungs.findIndex((r) => r.slugs.includes(slug));
/** What the menu's search looks through: every page, with enough of its words to be found by them. Built once, fetched when the menu first opens. */
export const dynamic = "force-static";
/** t title, h address, k kind, s the line under it, g words it should be found by first, w every other word */
export interface Found { t: string; h: string; k: string; s: string; g?: string; w: string }
const plain = (x: string) => x.replace(/<[^>]+>|[{}[\]"`*#_|]/g, " ").replace(/\s+/g, " ").toLowerCase();
const words = (x: string) => [...new Set(plain(x).split(/[^\p{L}\p{M}\p{N}.+#-]+/u).map((v) => v.replace(/^[.+-]+|[.-]+$/g, "")).filter((v) => v.length > 2 || /^c\+*$|^\p{L}\p{M}/u.test(v)))].join(" ");
const read = (p: string) => { try { return readFileSync(p, "utf8"); } catch { return ""; } };
const PAGE: Record<string, string> = { "/hire/": "hire hiring job jobs work freelance contract consulting company client recruiter available availability compasless rakibul tools stack skills", "/cv/": "resume résumé cv experience education university publications papers skills awards results jobs hire", "/story/": "about who childhood mother ma family bio biography me", "/thinking/": "puzzles debugging mindset how think", "/notes/": "blog writing articles posts", "/lessons/": "mistakes failures wrong lessons", "/log/": "commits commit messages history git log timeline trails retractions", "/now/": "current today github stats commits", "/work/": "projects portfolio robots everything" };
export function GET() {
  const all: Found[] = [
    ...[["Work", "/work/", "Every project"], ["How I think", "/thinking/", "Six faults for you to solve"], ["Story", "/story/", "From toy cars to now"], ["Notes", "/notes/", "What broke, at length"], ["What I got wrong", "/lessons/", "With the commits"], ["The log", "/log/", "Every public commit, and eight bugs told by theirs"], ["Now", "/now/", "What I’m on this week"], ["Hire me", "/hire/", "Or both of us. What to hand each of us"], ["Résumé", "/cv/", "CV: experience, results, papers, skills, education"]].map(([t, h, s]) => ({ t, h, s, k: "Page", w: words(`${t} ${s} ${h === "/cv/" ? JSON.stringify([roles, publications, skills, education]) : h === "/story/" ? JSON.stringify(chapters) : ""}`), g: PAGE[h] })),
    { t: "Email me", h: `mailto:${person.email}`, k: "Contact", s: person.email, g: "email mail contact hire hiring job work reach message talk phone touch internship freelance recruiter", w: "" },
    { t: "LinkedIn", h: person.linkedin!, k: "Contact", s: "The grown-up one", g: "linkedin contact hire profile social", w: "" }, { t: "GitHub", h: person.github, k: "Contact", s: "Where the code is", g: "github git code repository repositories source social", w: "" }, { t: "Résumé as a PDF", h: "/cv/fahim-faisal-cv.pdf", k: "Page", s: "Two pages, printable", g: "resume résumé cv pdf download print hire", w: "" },
    ...[...cards].sort((a, b) => rung(a.slug) - rung(b.slug)).map((c) => { const p = projects.find((x) => x.slug === c.slug)!, x = projectContext[c.slug]; return { t: c.title, h: c.href, k: "Project", s: c.line, g: [c.bn, ...(built[c.slug] ?? [])].filter(Boolean).join(" ").toLowerCase(), w: words(`${c.title} ${c.bn ?? ""} ${c.line} ${p.role} ${p.summary} ${x?.problem} ${x?.approach} ${c.kind.join(" ")} ${deep(c.slug) ? read(`src/content/projects/${c.slug}.mdx`) : ""}`) }; }),
    ...allNotes().map((n) => ({ t: n.title, h: `/notes/${n.slug}/`, k: "Note", s: n.dek, w: words(`${n.title} ${n.dek} ${n.series} ${read(`src/content/notes/${n.slug}.mdx`).split("---").slice(2).join(" ")}`) })),
    ...lessons.map((l) => ({ t: l.title, h: `/lessons/${l.slug}/`, k: "Mistake", s: l.lesson, w: words(Object.values(l).filter((v) => typeof v === "string").join(" ")) })),
  ];
  return Response.json(all);
}
