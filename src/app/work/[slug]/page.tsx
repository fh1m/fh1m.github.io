import Chain from "@/components/Chain";
import ArchiveFilm from "@/components/ArchiveFilm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, commitCount } from "@/data/elements";
import { projectContext } from "@/data/project-context";
import { mediaSize } from "@/lib/media-size";
import { href } from "@/lib/format";
import { Media } from "@/components/Media";
import Explore from "@/components/note/Explore";
import Turns from "@/components/Turns";
import Freeze from "@/components/Freeze";
import Picto from "@/components/Picto";
import { SoloBench } from "@/components/Bench";
import { bench } from "@/data/bench";
import { bangla } from "@/data/bangla";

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
  const ctx = projectContext[p.slug], next = projects[(projects.indexOf(p) + 1) % projects.length], solo = bench.find((b) => b.slug === slug), bn = bangla[slug];
  const long = p.title.length > 12, title = <div className="project-title"><h1 data-long={long || undefined}>{p.title}</h1>{bn && <p className="project-bn"><span lang="bn">{bn[0]}</span> {bn[1]}</p>}<p className="project-line">{p.line ?? p.summary}</p></div>;
  return (
    <article className="project">
      {solo ? <SoloBench id={solo.id}>{title}</SoloBench> : <header className="project-top">{title}<Picto name={slug} live /></header>}
      <dl className="facts">
        <div><dt>When</dt><dd>{p.years.replace(/\s*→\s*$/, " to now").replace(/\s*[→–]\s*/, " to ")}</dd></div><div><dt>My part</dt><dd>{p.role[0].toUpperCase() + p.role.slice(1)}</dd></div><div><dt>How far it got</dt><dd>{(p.status[0].toUpperCase() + p.status.slice(1)).replace(" · ", ", ")}</dd></div>
        {p.repo && <div><dt>Code</dt><dd><a href={`https://github.com/${p.repo}`}>{p.repo}</a>{p.commitsKey && <span className="soft">, {commitCount(p.commitsKey)} commits when last counted</span>}</dd></div>}
      </dl>
      {slug === "arati" && <Film />}
      {FILMS[slug] && <div className="plates project-film"><ArchiveFilm {...FILMS[slug]} /></div>}
      <section className="tell">
        {ctx ? <><h2>{ctx.problem.split(". ")[0].replace(/\.$/, "")}.</h2><div className="tell-words">{ctx.problem.includes(". ") && <p>{ctx.problem.split(". ").slice(1).join(". ")}</p>}<p>{ctx.approach}</p></div><div className="tell-edge"><h3>What it doesn’t prove</h3><p>{ctx.boundary}</p></div></> : <h2>{p.summary}</h2>}
      </section>
      {slug === "arati" && <><Who /><NameOf /><Chain /><Freeze /><Turns /></>}
      {p.figures && p.figures.length > 0 && <dl className="figures">{p.figures.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l.replace(" · ", ", ")}</dd></div>)}</dl>}
      {p.bench && slug !== "arati" && <section className="project-play" aria-label={p.bench[1]}><Explore bench={p.bench[0]} title={p.bench[1]} hint={p.bench[2]} /></section>}
      {(p.hero || p.gallery) && slug !== "arati" && p.hero && <div className="plates"><Media src={p.hero} alt={p.heroAlt ?? ""} caption={p.heroAlt} max={960} />{p.gallery?.map(([src, cap]) => <Media key={src} src={src} alt={cap} caption={cap} max={620} />)}</div>}
      {slug === "arati" && <div className="plates">{p.gallery?.map(([src, cap]) => <Media key={src} src={src} alt={cap} caption={cap} max={620} />)}</div>}
      {p.notes.length > 0 && <section className="more"><h2>Read on</h2><ul>{p.notes.map((n) => <li key={n.href}><a href={href(n.href)}>{n.label[0].toUpperCase() + n.label.slice(1)}</a></li>)}</ul></section>}
      <a className="next" href={`/work/${next.slug}/`}><span>Next on the shelf</span><b>{next.title}</b><Picto name={next.slug} /></a>
    </article>
  );
}

function Film() {
  return <figure className="film-plate"><video controls preload="none" playsInline poster="/media/arati/sauvc-pool.webp" width={1280} height={720} aria-label="Arati’s pre-qualification run in a pool"><source src="/media/arati/sauvc-pool.mp4" type="video/mp4" /></video><figcaption><b>No cable, nobody steering.</b> Our entry film for SAUVC 2027, 18 December 2026. It finds its way by depth, heading and a clock, not by camera. Five attempts, five finished. The entry is in and we’re waiting to hear.</figcaption></figure>;
}
const FILMS: Record<string, { name: string; label: string; caption: string }> = {
  aerd: { name: "engine-test", label: "A hybrid rocket engine firing on a test stand at night", caption: "The team’s hybrid engine on its stand. I didn’t design it. My part was where the rocket goes next." },
  duburi: { name: "heading-lock", label: "A Duburi vehicle holding its heading in a pool", caption: "The first time it held a heading. Undated, but I kept the file name." },
};
function NameOf() {
  return <section className="name-of" aria-labelledby="name-h"><h2 id="name-h">She took the letter to work twice</h2>
    <div><p>In Satyajit Ray’s <i>Mahanagar</i>, Arati carries a resignation letter in her bag. The first time, somebody else wanted her to hand it in. The second time, the decision is hers.</p><p>Rakibul and I had just left a team we loved. We needed a name. <span lang="bn">আরতি</span> also means hope.</p><p className="go"><a href="https://compasless.github.io/arati_ws/why-arati.html">Why Arati, the whole letter</a></p></div>
  </section>;
}
function Who() {
  return <section className="who2" aria-labelledby="who-h"><h2 id="who-h">Two people, one robot</h2>
    <div><Picto name="move" live /><h3>Rakibul Islam</h3><p>Leads the hardware: the vehicle, the control board and its firmware. The reflexes.</p></div>
    <div><Picto name="decide" live /><h3>Me</h3><p>I write the autonomy: what it sees, where it thinks it is, what it does next. I also contribute to the board’s firmware.</p></div>
  </section>;
}
