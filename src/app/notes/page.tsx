import type { Metadata } from "next";
import { allNotes, seriesTitle, type Note } from "@/lib/notes";
import Roll from "@/components/Roll";
import { formatDate, isPlot } from "@/lib/format";
export const metadata: Metadata = { title: "Notes", description: "Field notes, investigations, and old work graded again.", alternates: { canonical: "/notes/" } };
export default function Notes() {
  const notes = allNotes();
  const items = (Object.keys(seriesTitle) as Note["series"][]).flatMap((s) => notes.filter((n) => n.series === s).sort((a, b) => a.part - b.part)
    .map((n, i) => ({ href: `/notes/${n.slug}/`, title: n.title, line: n.dek, when: formatDate(n.date), img: n.hero, plot: n.heroPlot || isPlot(n.hero), group: i ? undefined : seriesTitle[s] })));
  return (
    <div className="page dense">
      <header className="page-head"><h1>I write down what broke</h1><p>Long ones, mostly. Start anywhere; the robot doesn’t work at the beginning of any of them.</p></header>
      <Roll items={items} />
    </div>
  );
}
