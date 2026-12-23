import type { Metadata } from "next";
import { allNotes, seriesTitle, type Note } from "@/lib/notes";
import Picto from "@/components/Picto";
import { formatDate } from "@/lib/format";
import { mediaSize } from "@/lib/media-size";
export const metadata: Metadata = { title: "Notes", description: "What broke, in detail: robots, cameras, clocks, and old work graded again.", alternates: { canonical: "/notes/" } };
/** What each chapter is about, and the note that opens it. */
const CHAPTERS: Record<Note["series"], [string, string]> = {
  machines: ["The robots themselves, and how each one came to be.", "arati-water-tests"],
  water: ["What it does to light, radio and good ideas.", "green-at-depth"],
  seeing: ["Cameras, detectors, and what they really look at.", "the-anchor-that-learned-to-look-twice"],
  time: ["Everything a robot knows is already a little old.", "half-a-second"],
  truth: ["How I check, and how my checks were wrong.", "happy-little-trees"],
  build: ["Making it work the second time.", "e-bhapa"],
};
/** A picture for the card where the note has none, or shares one with its neighbour. `p:` is a pictogram. */
const FACE: Record<string, string> = {
  "arati-depth-control": "p:hengla", "arati-hold-anchor": "p:see", "compasless-photon-to-thrust": "/media/bench/arati-card.webp", "srot-power-and-hull": "p:srot-boards", dhara: "p:dhara", "the-71-transposes": "p:dristy", "reading-the-ping360": "/media/archive/sonar-view-2025.webp",
  "the-engine-room": "/media/tools/batighor-cockpit.webp", "the-frame-age-problem": "p:half-a-second", "what-thirty-minutes-of-sitting-still-taught-us": "p:evals", "one-lens-two-fields-of-view": "/media/archive/two-cameras.webp",
  "the-anchor-that-learned-to-look-twice": "/media/arati-docs/robosub-octagon.webp", "tracking-without-detection": "/media/arati-docs/hud_murky.webp",
};
export default function Notes() {
  const notes = allNotes(), series = Object.keys(seriesTitle) as Note["series"][];
  return (
    <div className="page">
      <header className="page-head"><h1>Notes</h1><p>What broke, in detail. Start anywhere. The robot doesn’t work at the beginning of any of them.</p></header>
      <nav className="chapters" aria-label="Chapters">{series.map((s) => <a key={s} className="key" href={`#${s}`}>{seriesTitle[s]}</a>)}</nav>
      {series.map((s) => {
        const [says, first] = CHAPTERS[s], list = notes.filter((n) => n.series === s).sort((a, b) => +(b.slug === first) - +(a.slug === first) || a.part - b.part);
        return (
          <section key={s} id={s} className="folio" aria-labelledby={`${s}-h`}>
            <header><h2 id={`${s}-h`}>{seriesTitle[s]}</h2><p>{says}</p></header>
            <ul>{list.map((n, i) => { const face = FACE[n.slug] ?? n.hero ?? "p:see"; return (
              <li key={n.slug}><a href={`/notes/${n.slug}/`} data-carry>
                <span className="plate" style={i || face.startsWith("p:") ? undefined : { maxWidth: mediaSize(face)?.width }}><span className={`glass${n.heroPlot && face === n.hero ? " glass-plot" : ""}`}>{face.startsWith("p:") ? <Picto name={face.slice(2)} live /> : <img src={face} alt="" loading={s === "machines" && i < 4 ? "eager" : "lazy"} decoding="async" />}</span></span>
                <span className="folio-words"><b>{n.title}</b><span>{n.dek}</span><time>{formatDate(n.date)}</time></span>
              </a></li>); })}</ul>
          </section>
        );
      })}
    </div>
  );
}
