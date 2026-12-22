import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, commitCount } from "@/data/elements";
import { projectContext } from "@/data/project-context";
import { mediaSize } from "@/lib/media-size";
import { href } from "@/lib/format";
import { Media } from "@/components/Media";
import Explore from "@/components/note/Explore";
import Eyes from "@/components/home/Eyes";
import Hull from "@/components/home/Hull";
import Turns from "@/components/Turns";

/** The room a project is shown in, taken from its own photograph. */
const ROOM: Record<string, string> = { arati: "#0b2224", duburi: "#0c2230", "e-bhapa": "#1f150c", aerd: "#1b1410", dristy: "#07130f", den: "#1c0f18", durbin: "#14121a", "arati-sim": "#101d28", "mongol-tori": "#151715" };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params, p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/work/${p.slug}/` } } : {};
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const ctx = projectContext[p.slug], next = projects[(projects.indexOf(p) + 1) % projects.length], s = p.hero ? mediaSize(p.hero) : undefined;
  const photo = !!s && s.width >= 850 && !/\/notes\/|\.svg$|pipeline|detail/.test(p.hero!);
  return (
    <article className="project" data-ground={ROOM[slug]} data-photo={photo || undefined}>
      <header className="project-head">
        {photo && <img src={p.hero} alt={p.heroAlt ?? ""} width={s!.width} height={s!.height} fetchPriority="high" />}
        <div><h1>{p.title}</h1><p>{p.line ?? p.summary}</p></div>
      </header>
      {!photo && p.hero && <div className="project-plate"><Media src={p.hero} alt={p.heroAlt ?? ""} caption={p.heroAlt} /></div>}
      {slug === "durbin" && <section className="project-eyes" aria-label="Why both shutters must fire together"><Eyes /></section>}
      <div className="project-body">
        <dl className="project-facts">
          <div><dt>When</dt><dd>{p.years}</dd></div><div><dt>My part</dt><dd>{p.role}</dd></div><div><dt>How far it got</dt><dd>{p.status.replace(" · ", ", ")}</dd></div>
          {p.repo && <div><dt>Code</dt><dd><a href={`https://github.com/${p.repo}`}>{p.repo}</a>{p.commitsKey && <span className="small">, {commitCount(p.commitsKey)} commits when last counted</span>}</dd></div>}
        </dl>
        <div className="project-words">
          {ctx ? <><p className="project-lead">{ctx.problem}</p><p>{ctx.approach}</p><h2>What it doesn’t prove</h2><p>{ctx.boundary}</p></> : <p className="project-lead">{p.summary}</p>}
          {p.notes.length > 0 && <ul className="project-links">{p.notes.map((n) => <li key={n.href}><a href={href(n.href)}>{n.label}</a></li>)}</ul>}
        </div>
      </div>
      {p.figures && p.figures.length > 0 && <dl className="project-nums">{p.figures.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>}
      {slug === "arati" && <><Turns /><Hull /></>}
      {p.bench && slug !== "arati" && <section className="project-wide" aria-label={p.bench[1]}><Explore bench={p.bench[0]} title={p.bench[1]} hint={p.bench[2]} /></section>}
      {p.gallery && p.gallery.length > 0 && <div className="project-pics">{p.gallery.map(([src, cap]) => <Media key={src} src={src} alt={cap} caption={cap} />)}</div>}
      <a className="project-next" href={`/work/${next.slug}/`}><span>Next</span><b>{next.title}</b></a>
    </article>
  );
}
