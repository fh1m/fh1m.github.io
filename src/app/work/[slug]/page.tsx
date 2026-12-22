import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, commitCount } from "@/data/elements";
import { projectContext } from "@/data/project-context";
import { mediaSize } from "@/lib/media-size";
import { href } from "@/lib/format";
import { codeFor, DOMAIN, tierFor } from "@/lib/codes";
import Explore from "@/components/note/Explore";
import { Lightbox } from "@/components/Lightbox";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/work/${p.slug}/` } } : {};
}

function Img({ src, alt }: { src: string; alt: string }) {
  const s = mediaSize(src);
  return <img src={src} alt={alt} width={s?.width} height={s?.height} loading="lazy" decoding="async" />;
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const ctx = projectContext[p.slug];
  const dom = DOMAIN[p.element];
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length];
  let fig = 0;
  const figN = () => `Fig ${String(++fig).padStart(2, "0")}`;
  return (
    <article className="wrap sheet" data-domain={dom.key}>
      <header className="sheet-head">
        <p className="sheet-crumb lbl"><Link href="/work/">Work</Link> / {dom.label} / {codeFor(p, projects)}</p>
        <p className="plat-code" data-reveal><b>{codeFor(p, projects)}</b><span className="lbl">{dom.label}</span><span className="tier" data-t={tierFor(p.status)}>{p.status}</span></p>
        <h1 data-reveal data-delay="60">{p.title}</h1>
        <p className="sheet-line" data-reveal data-delay="120">{p.line ?? p.summary}</p>
      </header>

      <div className="sheet-grid">
        <div className="sheet-main">
          {p.hero && (
            <figure data-reveal="clip">
              <div className="fig-frame"><span className="mk" aria-hidden="true" /><Img src={p.hero} alt={p.heroAlt ?? ""} /></div>
              <figcaption><span className="fig-id">{figN()}</span><span>{p.heroAlt}</span></figcaption>
            </figure>
          )}
          <div className="sheet-prose">
            {ctx ? (
              <>
                <h2>The problem</h2><p>{ctx.problem}</p>
                <h2>What I did</h2><p>{ctx.approach}</p>
              </>
            ) : <p>{p.summary}</p>}
            {ctx && <div className="outcome"><p className="lbl">What the evidence covers</p><p>{ctx.boundary}</p></div>}
          </div>
        </div>
        <aside className="sheet-side" aria-label="Specification">
          <dl className="spec">
            <div><dt>Years</dt><dd>{p.years}</dd></div>
            <div><dt>My part</dt><dd>{p.role}</dd></div>
            <div><dt>Status</dt><dd>{p.status}</dd></div>
            {p.repo && <div><dt>Source</dt><dd><a href={`https://github.com/${p.repo}`}>{p.repo}</a>{p.commitsKey && <small className="meta"> · {commitCount(p.commitsKey)} commits in the snapshot</small>}</dd></div>}
          </dl>
          {p.figures && p.figures.length > 0 && (
            <dl className="sheet-figs">
              {p.figures.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}
            </dl>
          )}
          {p.notes.length > 0 && (
            <nav className="sheet-notes" aria-label="Read further">
              <p className="lbl">Read further</p>
              <ul>{p.notes.map((n) => <li key={n.href}><a href={href(n.href)}>{n.label} <span className="arrow">→</span></a></li>)}</ul>
            </nav>
          )}
        </aside>
      </div>

      {p.bench && (
        <section className="sheet-bench" aria-label="Instrument">
          <Explore bench={p.bench[0]} n={figN()} title={p.bench[1]} hint={p.bench[2]} />
        </section>
      )}

      {p.gallery && p.gallery.length > 0 && (
        <section className="sheet-gallery" aria-labelledby="gal-h">
          <h2 id="gal-h" className="sub-h">Plates</h2>
          <ul className="moments">
            {p.gallery.map(([src, cap]) => (
              <li key={src} data-reveal="clip">
                <a href={src} data-lightbox={cap}><Img src={src} alt={cap} /><span className="mo-cap">{cap}</span></a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="sheet-pager" aria-label="More projects">
        <Link href={`/work/${prev.slug}/`}><span className="lbl">← Previous</span><b>{prev.title}</b></Link>
        <Link href={`/work/${next.slug}/`}><span className="lbl">Next →</span><b>{next.title}</b></Link>
      </nav>
      <Lightbox />
    </article>
  );
}
