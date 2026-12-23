import type { Note } from "@/lib/notes";
import { formatDate } from "@/lib/format";
import { mediaSize } from "@/lib/media-size";
import { standIn } from "@/lib/blur";
import Picto from "./Picto";
import { sized } from "@/lib/sized";
import { noteMinutes } from "@/lib/deep";
/** A picture for the card where the note has none, or shares one with its neighbour. `p:` is a pictogram. */
const FACE: Record<string, string> = {
  "arati-depth-control": "p:hengla", "arati-hold-anchor": "p:see", "compasless-photon-to-thrust": "/media/bench/arati-card.webp", "srot-power-and-hull": "p:srot-boards", dhara: "p:dhara", matra: "p:matra", "the-71-transposes": "p:dristy", "reading-the-ping360": "/media/archive/sonar-view-2025.webp",
  "the-engine-room": "/media/tools/batighor-cockpit.webp", "the-frame-age-problem": "p:half-a-second", "what-thirty-minutes-of-sitting-still-taught-us": "p:evals", "one-lens-two-fields-of-view": "/media/archive/two-cameras.webp",
  "the-anchor-that-learned-to-look-twice": "/media/arati-docs/robosub-octagon.webp", "tracking-without-detection": "/media/arati-docs/hud_murky.webp",
};
const faceOf = (n: Note) => FACE[n.slug] ?? n.hero ?? "p:see";
/** What a note looks like through its window. */
export function NoteWindow({ n, eager }: { n: Note; eager?: boolean }) {
  const face = faceOf(n);
  return <span className={`glass${n.heroPlot && face === n.hero ? " glass-plot" : ""}`}>{face.startsWith("p:") ? <Picto name={face.slice(2)} live /> : <img src={face} {...sized(face, "(max-width: 56rem) 94vw, 54vw", eager)} alt="" loading={eager ? "eager" : "lazy"} decoding="async" style={standIn(face)} />}</span>;
}
/** One note as a window and three lines. The window never grows past the picture’s own width. */
export default function NoteCard({ n, eager }: { n: Note; eager?: boolean }) {
  const face = faceOf(n);
  return (
    <a href={`/notes/${n.slug}/`} data-carry>
      <span className="plate" style={face.startsWith("p:") ? undefined : { maxWidth: mediaSize(face)?.width }}><NoteWindow n={n} eager={eager} /></span>
      <span className="folio-words"><b>{n.title}</b><span>{n.dek}</span><span className="folio-when"><time>{formatDate(n.date)}</time>, {noteMinutes(n.slug)} minutes</span></span>
    </a>
  );
}
