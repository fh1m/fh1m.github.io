import type { Note } from "@/lib/notes";
import { formatDate } from "@/lib/format";
import { mediaSize } from "@/lib/media-size";
import { standIn } from "@/lib/blur";
import Picto from "./Picto";
import { onPaper } from "@/lib/paper";
import NoteArt, { hasArt } from "./NoteArt";
import { sized } from "@/lib/sized";
import { noteMinutes } from "@/lib/deep";
/** A picture for the card where the note has none, or shares one with its neighbour. NoteArt draws the rest; `p:` is a pictogram. */
const FACE: Record<string, string> = {
  "compasless-photon-to-thrust": "/media/bench/arati-card.webp", "reading-the-ping360": "/media/archive/sonar-view-2025.webp",
  "the-engine-room": "/media/tools/batighor-cockpit.webp", "one-lens-two-fields-of-view": "/media/archive/two-cameras.webp",
  "the-anchor-that-learned-to-look-twice": "/media/arati-docs/robosub-octagon.webp", "tracking-without-detection": "/media/arati-docs/hud_murky.webp",
};
const faceOf = (n: Note) => FACE[n.slug] ?? n.hero ?? "p:see";
/** What a note looks like through its window. */
export function NoteWindow({ n, eager }: { n: Note; eager?: boolean }) {
  if (hasArt(n.slug)) return <span className="glass"><NoteArt slug={n.slug} /></span>;
  const face = faceOf(n);
  return <span className={`glass${(n.heroPlot && face === n.hero) || onPaper(face) ? " glass-plot" : ""}`}>{face.startsWith("p:") ? <Picto name={face.slice(2)} live /> : <img src={face} {...sized(face, "(max-width: 56rem) 94vw, 54vw", eager)} alt="" loading={eager ? "eager" : "lazy"} decoding="async" style={standIn(face)} />}</span>;
}
/** One note as a window and three lines. The window never grows past the picture’s own width. */
export default function NoteCard({ n, eager }: { n: Note; eager?: boolean }) {
  const face = faceOf(n);
  return (
    <a href={`/notes/${n.slug}/`} data-carry>
      <span className="plate" style={hasArt(n.slug) || face.startsWith("p:") ? undefined : { maxWidth: mediaSize(face)?.width }}><NoteWindow n={n} eager={eager} /></span>
      <span className="folio-words"><b>{n.title}</b><span>{n.dek}</span><span className="folio-when"><time>{formatDate(n.date)}</time>, {noteMinutes(n.slug)} minutes</span></span>
    </a>
  );
}
