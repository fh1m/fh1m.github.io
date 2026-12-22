import type { Metadata } from "next";
import { allNotes, seriesTitle, type Note } from "@/lib/notes";
import Index from "@/components/Index";
import { Media } from "@/components/Media";
import { formatDate } from "@/lib/format";
export const metadata: Metadata = { title: "Notes", description: "Field notes, investigations, and old work graded again.", alternates: { canonical: "/notes/" } };
export default function Notes() {
  const notes = allNotes();
  const list = (Object.keys(seriesTitle) as Note["series"][]).flatMap((s) => notes.filter((n) => n.series === s).sort((a, b) => a.part - b.part).map((n, i) => ({ n, group: i ? undefined : seriesTitle[s] })));
  return (
    <div className="page">
      <header className="page-head"><h1>Notes</h1><p>What broke, in detail. Start anywhere. The robot doesn’t work at the beginning of any of them.</p></header>
      <Index size="m" rows={list.map(({ n, group }) => ({ href: `/notes/${n.slug}/`, title: n.title, line: n.dek, meta: formatDate(n.date), group }))} panes={list.map(({ n }) => n.hero ? <Media key={n.slug} src={n.hero} alt="" max={460} plot={n.heroPlot} /> : null)} />
    </div>
  );
}
