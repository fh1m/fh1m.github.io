import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, commitCount } from "@/data/elements";
import { projectContext } from "@/data/project-context";
import { Media } from "@/components/Media";
import { href } from "@/lib/format";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/work/${p.slug}/` } } : {};
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const ctx = projectContext[p.slug];
  return (
    <article className="page">
      <header className="page-head">
        <h1>{p.title}</h1>
        <p>{p.line ?? p.summary}</p>
        <p className="meta"><Link href="/work/">Work</Link></p>
      </header>
      <dl className="facts">
        <dt>Years</dt><dd>{p.years}</dd>
        <dt>My part</dt><dd>{p.role}</dd>
        <dt>Status</dt><dd>{p.status}</dd>
        {p.repo && <><dt>Source</dt><dd><a href={`https://github.com/${p.repo}`}>{p.repo}</a>{p.commitsKey && <span className="meta"> · {commitCount(p.commitsKey)} commits in the snapshot</span>}</dd></>}
      </dl>
      {p.hero && <div className="wide section"><Media src={p.hero} alt={p.heroAlt ?? ""} /></div>}
      <div className="prose">
        {ctx ? (
          <>
            <h2>The problem</h2>
            <p>{ctx.problem}</p>
            <h2>What I did</h2>
            <p>{ctx.approach}</p>
            <h2>What the evidence covers</h2>
            <p>{ctx.boundary}</p>
          </>
        ) : (
          <p>{p.summary}</p>
        )}
        {p.notes.length > 0 && (
          <>
            <h2>Read further</h2>
            <ul>{p.notes.map((n) => <li key={n.href}><a href={href(n.href)}>{n.label}</a></li>)}</ul>
          </>
        )}
      </div>
    </article>
  );
}
