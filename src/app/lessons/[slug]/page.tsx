import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lessons } from "@/data/lessons";
import { formatDate } from "@/lib/format";

export const dynamicParams = false;
export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = lessons.find((x) => x.slug === slug);
  return l ? { title: l.title, alternates: { canonical: `/lessons/${l.slug}/` } } : {};
}

export default async function Lesson({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = lessons.find((x) => x.slug === slug);
  if (!l) notFound();
  return (
    <article className="page">
      <header className="page-head">
        <h1>{l.title}</h1>
        <p className="meta"><Link href="/lessons/">Lessons</Link> · {l.id} · {formatDate(l.date)}</p>
      </header>
      <div className="prose">
        <h2>What happened</h2><p dangerouslySetInnerHTML={{ __html: l.driving }} />
        <h2>What we believed</h2><p dangerouslySetInnerHTML={{ __html: l.believed }} />
        <h2>What was true</h2><p dangerouslySetInnerHTML={{ __html: l.truth }} />
        <h2>The lesson</h2><p dangerouslySetInnerHTML={{ __html: l.lesson }} />
        <h2>What I do now</h2><p dangerouslySetInnerHTML={{ __html: l.recommendation }} />
        {l.refs.length > 0 && <><h2>Evidence</h2><ul>{l.refs.map((r) => <li key={r.href}><a href={r.href}>{r.label}</a></li>)}</ul></>}
      </div>
    </article>
  );
}
