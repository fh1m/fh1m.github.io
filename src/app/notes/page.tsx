import { share } from "@/lib/share";
import type { Metadata } from "next";
import { allNotes, seriesTitle, type Note } from "@/lib/notes";
import NoteCard from "@/components/NoteCard";
import HowLong from "@/components/HowLong";
import { noteMinutes } from "@/lib/deep";
import { onTone } from "@/data/tone";
export const metadata: Metadata = share("/notes/", "Notes", "What broke, in detail: robots, cameras, clocks, and old work graded again. There’s something to play with in every one.");
/** What each chapter is about, and the note that opens it. */
const CHAPTERS: Record<Note["series"], [string, string]> = {
  machines: ["The robots themselves, and how each one came to be.", "arati-water-tests"],
  water: ["What it does to light, radio and good ideas.", "green-at-depth"],
  seeing: ["Cameras, detectors, and what they really look at.", "the-anchor-that-learned-to-look-twice"],
  time: ["Everything a robot knows is already a little old.", "half-a-second"],
  truth: ["How I check, and how my checks were wrong.", "happy-little-trees"],
  build: ["Making it work the second time.", "e-bhapa"],
};
const COLOUR: Record<Note["series"], string> = { machines: "#3b8bff", water: "#2fc4b2", seeing: "#eef3f8", time: "#ffb340", truth: "#c58bff", build: "#ff7a4d" };
export default function Notes() {
  const notes = allNotes(), series = Object.keys(seriesTitle) as Note["series"][];
  return (
    <div className="page">
      <header className="page-head"><h1>Notes</h1><p>What broke, in detail. The robot doesn’t work at the beginning of any of them, and there’s something in every one for you to break yourself.</p></header>
      <HowLong reads={notes.map((n) => ({ slug: n.slug, title: n.title, minutes: noteMinutes(n.slug), chapter: seriesTitle[n.series], colour: COLOUR[n.series], ink: onTone(COLOUR[n.series]) }))} />
      <nav className="chapters" aria-label="Chapters">{series.map((s) => <a key={s} className="key" href={`#${s}`}>{seriesTitle[s]}</a>)}<a className="key" href="/feed.xml">RSS</a></nav>
      {series.map((s) => {
        const [says, first] = CHAPTERS[s], list = notes.filter((n) => n.series === s).sort((a, b) => +(b.slug === first) - +(a.slug === first) || a.part - b.part);
        return (
          <section key={s} id={s} className="folio" aria-labelledby={`${s}-h`}>
            <header><h2 id={`${s}-h`}>{seriesTitle[s]}</h2><p>{says}</p></header>
            <ul data-cols={(list.length - 1) % 5 === 0 ? 5 : (list.length - 1) % 4 === 0 ? 4 : (list.length - 1) % 3 === 0 ? 3 : 4}>{list.map((n, i) => <li key={n.slug}><NoteCard n={n} eager={s === "machines" && i < 4} /></li>)}</ul>
          </section>
        );
      })}
    </div>
  );
}
