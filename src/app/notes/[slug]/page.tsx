import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allNotes, noteBySlug, seriesTitle } from "@/lib/notes";
import { formatDate } from "@/lib/format";
import { Media } from "@/components/Media";

export const dynamicParams = false;
export function generateStaticParams() {
  return allNotes().map((n) => ({ slug: n.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const n = noteBySlug((await params).slug);
  return n ? { title: n.title, description: n.dek, alternates: { canonical: `/notes/${n.slug}/` } } : {};
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = noteBySlug(slug);
  if (!n) notFound();
  const { default: Body } = await import(`@/content/notes/${slug}.mdx`);
  return (
    <article className="page">
      <header className="page-head">
        <h1>{n.title}</h1>
        <p>{n.dek}</p>
        <p className="meta"><Link href="/notes/">Notes</Link> · {seriesTitle[n.series]} · {formatDate(n.date)}</p>
      </header>
      {n.hero && !n.heroInline && <div className="wide"><Media src={n.hero} alt={n.heroAlt ?? ""} plot={n.heroPlot} /></div>}
      <div className="prose">
        <Body />
      </div>
      {n.sources.length > 0 && (
        <section className="section" aria-labelledby="sources-h">
          <h2 id="sources-h">Sources</h2>
          <ol className="prose-list">
            {n.sources.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}
          </ol>
        </section>
      )}
    </article>
  );
}
