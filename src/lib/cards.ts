import { onPaper } from "@/lib/paper";
import { projects } from "@/data/elements";
import { work } from "@/data/work";
import { standIn } from "@/lib/blur";
import { bangla } from "@/data/bangla";
export interface Card { slug: string; href: string; title: string; bn?: string; line: string; when: string; how: string; kind: string[]; img?: string; at?: string; img2?: string; at2?: string; plot?: boolean; bg?: React.CSSProperties }
export const when = (y: string) => y.replace(/\s*→\s*$/, " to now").replace(/\s*[→–]\s*/, " to ");
export const cap = (s: string) => (s[0].toUpperCase() + s.slice(1)).replace(" · ", ", ");
/** Every project, in the order it appears on the shelf (the order of data/work.ts). */
export const cards: Card[] = Object.entries(work).map(([slug, w]) => {
  const p = projects.find((x) => x.slug === slug)!;
  return { slug, href: `/work/${slug}/`, title: w.name ?? p.title, bn: bangla[slug]?.[0], line: p.line ?? p.summary, when: cap(when(p.years)), how: cap(p.status), kind: w.kind, img: w.win?.[0], at: w.win?.[1], img2: w.win2?.[0], at2: w.win2?.[1], plot: w.plot || onPaper(w.win?.[0] ?? ""), bg: standIn(w.win?.[0]) };
});
