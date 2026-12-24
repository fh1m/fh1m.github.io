import { Known, noteIs } from "@/lib/known";
import { share } from "@/lib/share";
import { projects } from "@/data/elements";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allNotes, noteBySlug, seriesTitle } from "@/lib/notes";
import { formatDate } from "@/lib/format";
import { Media } from "@/components/Media";
import { NoteWindow } from "@/components/NoteCard";
import Explore from "@/components/note/Explore";
import Picto from "@/components/Picto";
import NoteArt, { SAYS } from "@/components/NoteArt";
import Chain from "@/components/Chain";
import Gauge from "@/components/deep/Gauge";
import { noteMinutes } from "@/lib/deep";
/** Notes with no photograph open with the working demo that makes their point: [bench, title, hint]. */
const OPENS: Record<string, [string, string, string]> = {
  "arati-depth-control": ["dive", "Dive to 20 cm and stop", "The first one is how our robot really behaved, simplified."],
  "arati-hold-anchor": ["dwell", "Has it arrived yet?", "Slow the camera down and see which rule still notices."],
  "srot-power-and-hull": ["magnet", "Pull the magnet", "Then take away the radio, and try to arm it."],
};
const FACE: Record<string, string> = { "the-71-transposes": "dristy", dhara: "dhara", "e-bhapa": "e-bhapa", dristy: "dristy", passless: "passless", "four-leds": "four-leds", "from-worked-once-to-works-every-time": "evals", "happy-little-trees": "happy-little-trees", "interview-bottle": "interview-bottle", "nobody-asked-what-the-camera-decided": "see", pareidolia: "pareidolia", "round-7-closes-no-twice": "trust-issues", "the-sign-flip-at-the-mavlink-boundary": "arati", "the-tree-the-launcher-would-not-forward-signals-to": "secure-p2p-chat", "tracking-without-detection": "half-a-second", "reading-the-ping360": "hengla", "the-engine-room": "move", "the-frame-age-problem": "see", "what-thirty-minutes-of-sitting-still-taught-us": "durbin" };
export const dynamicParams = false;
export const generateStaticParams = () => allNotes().map((n) => ({ slug: n.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const n = noteBySlug((await params).slug);
  return n ? share(`/notes/${n.slug}/`, projects.some((p) => p.title === n.title) ? `${n.title}, the whole story` : n.title, n.dek) : {}; // a project and its note can share a name; two tabs shouldn't
}
/** A note wears the colour of the project it came out of. */
const toneOf = (slug: string) => projects.find((p) => p.notes.some((n) => n.href.replace(/\/$/, "") === `/notes/${slug}`))?.slug;
export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, n = noteBySlug(slug);
  if (!n) notFound();
  const { default: Body } = await import(`@/content/notes/${slug}.mdx`);
  const top = n.hero && !n.heroInline, open = OPENS[slug];
  const shelf = allNotes().filter((x) => x.series === n.series).sort((a, b) => a.part - b.part), next = shelf[(shelf.findIndex((x) => x.slug === slug) + 1) % shelf.length];
  return (
    <article className="page note" data-tone={toneOf(slug)}>
      <Known data={noteIs(n)} />
      <header className="page-head" data-face={top ? "picture" : !open && (SAYS[slug] || FACE[slug]) ? "icon" : undefined}><h1>{n.title}</h1><p>{n.dek}</p><p className="meta"><a href="/notes/">{seriesTitle[n.series]}</a>, {formatDate(n.date)}</p>
        {top ? <Media src={n.hero!} alt={n.heroAlt ?? ""} caption={n.heroCaption} max={1100} tall={760} plot={n.heroPlot} shared /> : !open && (SAYS[slug] || FACE[slug]) ? SAYS[slug] ? <figure className="plate note-drawn"><span className="glass"><NoteArt slug={slug} /></span><figcaption>{SAYS[slug]}</figcaption></figure> : <div className="note-face"><Picto name={FACE[slug]} live /></div> : null}</header>
      {open ? <div className="note-open"><Explore bench={open[0]} title={open[1]} hint={open[2]} /></div>
        : slug === "compasless-photon-to-thrust" ? <div className="note-open"><Chain /></div> : null}
      <div className="note-read"><div className="note-side"><Gauge minutes={noteMinutes(slug)} label="In this note" /></div><div className="prose"><Body /></div></div>
      {n.sources.length > 0 && <section className="prose section" aria-labelledby="sources-h"><h2 id="sources-h">Sources</h2><ol>{n.sources.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ol></section>}
      {next.slug !== slug && <a className="next" href={`/notes/${next.slug}/`}><span>Next in {seriesTitle[n.series]}</span><b>{next.title}</b><span className="next-line">{next.dek}</span><span className="card next-window" aria-hidden="true"><NoteWindow n={next} /></span></a>}
    </article>
  );
}
