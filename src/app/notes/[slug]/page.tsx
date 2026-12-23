import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allNotes, noteBySlug, seriesTitle } from "@/lib/notes";
import { formatDate } from "@/lib/format";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Media } from "@/components/Media";
import Fig from "@/components/note/Fig";
import Explore from "@/components/note/Explore";
import Picto from "@/components/Picto";
import Chain from "@/components/Chain";
/** Notes with no photograph open with the working demo that makes their point: [bench, title, hint]. */
const OPENS: Record<string, [string, string, string]> = {
  "arati-depth-control": ["dive", "Dive to 20 cm and stop", "The first one is how our robot really behaved, simplified."],
  "arati-hold-anchor": ["dwell", "Has it arrived yet?", "Slow the camera down and see which rule still notices."],
  "srot-power-and-hull": ["magnet", "Pull the magnet", "Then take away the radio, and try to arm it."],
};
const FACE: Record<string, string> = { dhara: "dhara", "reading-the-ping360": "hengla", "the-engine-room": "arati", "the-frame-age-problem": "see", "what-thirty-minutes-of-sitting-still-taught-us": "durbin" };
/** The picture at the top belongs to the note, so it takes the note's own caption and isn't shown again further down. */
const captionOf = (slug: string, src?: string) => src && readFileSync(join(process.cwd(), "src/content/notes", `${slug}.mdx`), "utf8").match(new RegExp(`<Fig[^>]*src="${src}"[^>]*?caption="([^"]*)"`))?.[1];
export const dynamicParams = false;
export const generateStaticParams = () => allNotes().map((n) => ({ slug: n.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const n = noteBySlug((await params).slug);
  return n ? { title: n.title, description: n.dek, alternates: { canonical: `/notes/${n.slug}/` } } : {};
}
export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, n = noteBySlug(slug);
  if (!n) notFound();
  const { default: Body } = await import(`@/content/notes/${slug}.mdx`);
  const caption = captionOf(slug, n.hero), top = n.hero && !n.heroInline, open = OPENS[slug];
  const shelf = allNotes().filter((x) => x.series === n.series).sort((a, b) => a.part - b.part), next = shelf[(shelf.findIndex((x) => x.slug === slug) + 1) % shelf.length];
  return (
    <article className="page note">
      <header className="page-head"><h1>{n.title}</h1><p>{n.dek}</p><p className="meta"><a href="/notes/">{seriesTitle[n.series]}</a>, {formatDate(n.date)}</p></header>
      {top ? <div className="note-hero"><Media src={n.hero!} alt={n.heroAlt ?? ""} caption={caption || undefined} max={960} plot={n.heroPlot} /></div>
        : open ? <div className="note-open"><Explore bench={open[0]} title={open[1]} hint={open[2]} /></div>
        : slug === "compasless-photon-to-thrust" ? <div className="note-open"><Chain /></div>
        : FACE[slug] ? <div className="note-face"><Picto name={FACE[slug]} live /></div> : null}
      <div className="prose"><Body components={{ Fig: (p: React.ComponentProps<typeof Fig>) => (top && caption && p.src === n.hero ? null : <Fig {...p} />) }} /></div>
      {n.sources.length > 0 && <section className="prose section" aria-labelledby="sources-h"><h2 id="sources-h">Sources</h2><ol>{n.sources.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ol></section>}
      {next.slug !== slug && <a className="next" href={`/notes/${next.slug}/`}><span>Next in {seriesTitle[n.series]}</span><b>{next.title}</b></a>}
    </article>
  );
}
