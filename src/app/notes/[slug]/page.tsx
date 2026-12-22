import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allNotes, noteBySlug, seriesTitle } from "@/lib/notes";
import { formatDate } from "@/lib/format";
import { Media } from "@/components/Media";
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
  const shelf = allNotes().filter((x) => x.series === n.series).sort((a, b) => a.part - b.part), next = shelf[(shelf.findIndex((x) => x.slug === slug) + 1) % shelf.length];
  return (
    <article className="page note">
      <header className="page-head"><h1>{n.title}</h1><p>{n.dek}</p><p className="meta"><a href="/notes/">{seriesTitle[n.series]}</a>, {formatDate(n.date)}</p></header>
      {n.hero && !n.heroInline && <div className="note-hero"><Media src={n.hero} alt={n.heroAlt ?? ""} max={960} plot={n.heroPlot} /></div>}
      <div className="prose"><Body /></div>
      {n.sources.length > 0 && <section className="prose section" aria-labelledby="sources-h"><h2 id="sources-h">Sources</h2><ol>{n.sources.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ol></section>}
      {next.slug !== slug && <a className="next" href={`/notes/${next.slug}/`}><span>Next in {seriesTitle[n.series]}</span><b>{next.title}</b></a>}
    </article>
  );
}
