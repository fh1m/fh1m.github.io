import Moments from "@/components/Moments";
import Said from "@/components/Said";
import { built } from "@/data/built";
import { parts } from "@/data/parts";
import { reels } from "@/data/reel";
import Reel from "@/components/Reel";
import { share } from "@/lib/share";
import Tabs from "@/components/Tabs";
import Pair from "@/components/Pair";
import { duburiPair, firstHull } from "@/data/pair";
import Wipe from "@/components/Wipe";
import Roll from "@/components/Roll";
import Window from "@/components/Window";
import { Redirect } from "@/components/Redirect";
import { cards, cap, when } from "@/lib/cards";
import { work } from "@/data/work";
import Chain from "@/components/Chain";
import ArchiveFilm from "@/components/ArchiveFilm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, commitCount, commitsTaken } from "@/data/elements";
import { projectContext } from "@/data/project-context";
import { mediaSize } from "@/lib/media-size";
import { href } from "@/lib/format";
import { Media, Shots, type Pic } from "@/components/Media";
import Explore from "@/components/note/Explore";
import Turns from "@/components/Turns";
import Freeze from "@/components/Freeze";
import Picto from "@/components/Picto";
import NoteCard from "@/components/NoteCard";
import { noteBySlug } from "@/lib/notes";
import { SoloBench } from "@/components/Bench";
import { bench } from "@/data/bench";
import { bangla } from "@/data/bangla";
import { deep } from "@/lib/deep";
import Gauge from "@/components/deep/Gauge";

export const dynamicParams = false;
/** Pages that used to exist under another name. */
const MOVED: Record<string, string> = { tools: "/work/?show=software" };
export const generateStaticParams = () => [...projects.map((p) => ({ slug: p.slug })), ...Object.keys(MOVED).map((slug) => ({ slug }))];
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params, p = projects.find((x) => x.slug === slug);
  return p ? share(`/work/${p.slug}/`, p.title, p.summary) : {};
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (MOVED[slug]) return <Redirect to={MOVED[slug]} />;
  const p = projects.find((x) => x.slug === slug), w = work[slug];
  if (!p || !w) notFound();
  const ctx = projectContext[slug], i = cards.findIndex((c) => c.slug === slug), next = cards[(i + 1) % cards.length], solo = bench.find((b) => b.slug === slug), bn = bangla[slug], top = !solo && w.win?.[0];
  const noteOf = (h: string) => noteBySlug(h.match(/^\/notes\/([^/#]+)/)?.[1] ?? ""), notes = p.notes.map((n) => noteOf(n.href)).filter((n) => !!n), others = p.notes.filter((n) => !noteOf(n.href));
  const long = deep(slug), Long = long && (await import(`@/content/projects/${slug}.mdx`)).default as React.ComponentType;
  const title = <div className="project-title"><h1 data-long={p.title.length > 12 || undefined} style={{ "--letters": Math.max(...p.title.split(/[\s-]/).map((t) => t.length)) } as React.CSSProperties}>{p.title}</h1>{bn && <p className="project-bn"><span lang="bn">{bn[0]}</span> {bn[1]}</p>}<p className="project-line">{p.line ?? p.summary}</p></div>;
  const play: [string, string, string?][] = [...(p.bench && slug !== "arati" ? [p.bench] : []), ...(w.play ?? [])];
  const seen = new Set<unknown>([top, ...(w.tabs?.items.map((t) => t.src) ?? []), w.wipe?.a[0], w.wipe?.b[0]]), shots: Pic[] = [...(p.hero ? [[p.hero, p.heroAlt ?? ""] as [string, string]] : []), ...(p.gallery ?? []), ...(w.shots ?? [])].filter(([src]) => !seen.has(src) && seen.add(src)).map(([src, caption]) => ({ src, alt: caption, caption, plot: PLOT.test(src) }));
  const turn = w.turn && <section className="turn" aria-label="What I got wrong"><p><span>I thought</span><s>{w.turn.thought}</s></p><p><span>It turned out</span><b>{w.turn.found}</b></p>{w.turn.href && <p className="go"><a href={href(w.turn.href)}>{w.turn.link}</a></p>}</section>;
  return (
    <article className="project" data-tone={slug}>
      {solo ? <SoloBench id={solo.id}>{title}</SoloBench> : <header className="project-top">{title}{top ? <Media src={top} alt={p.heroAlt ?? p.title} max={820} tall={520} plot={PLOT.test(top)} shared /> : <Picto name={slug} live />}</header>}
      <dl className="facts">
        <div><dt>When</dt><dd>{when(p.years)}</dd></div><div><dt>My part</dt><dd>{cap(p.role)}</dd></div><div><dt>How far it got</dt><dd>{cap(p.status)}</dd></div>
        {built[slug] && <div><dt>Built with</dt><dd>{built[slug].map((x, i, l) => <span key={x}><span className="whole">{x}{i < l.length - 1 ? "," : ""}</span>{i < l.length - 1 ? " " : ""}</span>)}</dd></div>}
        {p.repo && <div><dt>Code</dt><dd><a href={`https://github.com/${p.repo}`}>{p.repo}</a>{p.commitsKey && <span className="soft commits">{commitCount(p.commitsKey)} commits on {commitsTaken}</span>}</dd></div>}
      </dl>
      {slug === "arati" && <><Film /><Pair robots={firstHull} title="This is the one you just watched" lead="Arati’s hull on the night of the film. It doesn’t look like this any more. The one at the top of the page is the next one, and it hasn’t been in the water yet." credit="From our own CAD, September 2026. By December it had a few more things strapped to it. Rakibul Islam leads the hardware." /></>}
      {slug === "duburi" && <Pair robots={duburiPair} title="Turn them round. Take them apart." lead="These are the team’s own drawings, down to the bolts. You can’t break these two." credit="CAD: BRACU Duburi. The hulls are the team’s mechanical work. I made these pictures from it, and the drawings stay with them." />}
      <section className="tell"><h2>{ctx.problem.split(". ")[0].replace(/\.$/, "")}.</h2><div className="tell-words">{ctx.problem.includes(". ") && <p>{ctx.problem.split(". ").slice(1).join(". ")}</p>}<p>{ctx.approach}</p></div><div className="tell-edge"><h3>To be fair</h3><p>{ctx.boundary}</p></div></section>
      {play.map(([id, t, hint]) => <section key={id} className="project-play" aria-label={t}><Explore bench={id} title={t} hint={hint} /></section>)}
      {w.wipe && <section className="project-wipe" aria-labelledby="wipe-h"><Wipe a={{ src: w.wipe.a[0], alt: w.wipe.a[1] }} b={{ src: w.wipe.b[0], alt: w.wipe.b[1] }} w={w.wipe.w} h={w.wipe.h} label="Wipe between the two pictures" /><div><h2 id="wipe-h">{w.wipe.title}</h2><p>Slide the handle.</p><dl><div><dt>Left</dt><dd>{w.wipe.a[2]}</dd></div><div><dt>Right</dt><dd>{w.wipe.b[2]}</dd></div></dl></div></section>}
      {w.how && <section className="how" aria-labelledby="how-h"><h2 id="how-h">{slug === "meghdhut" ? "What it has to do" : "How it works"}</h2><ol style={{ "--n": w.how.length } as React.CSSProperties}>{w.how.map(([t, x], k) => <li key={t} style={{ "--k": k } as React.CSSProperties}><b>{t}</b><p>{x}</p></li>)}</ol></section>}
      {reels[slug] && <Reel data={reels[slug]} id={slug} />}
      {OURS[slug] && <aside className="ours"><img src="/media/reel/compasless.webp" alt="" width={96} height={96} /><div><p><b>{OURS[slug][0]}</b> {OURS[slug][1]}</p><p className="go">{OURS[slug][2].map(([t, h]) => <a key={h} href={h}>{t}</a>)}</p></div></aside>}
      {parts[slug] && <section className="parts" aria-labelledby="parts-h"><h2 id="parts-h">What’s in it</h2><dl data-n={parts[slug].length}>{parts[slug].map(([n, what]) => <div key={n}><dt>{n}</dt><dd>{what}</dd></div>)}</dl></section>}
      {slug === "arati" && <><Who /><NameOf /><Chain /><Freeze /><Turns /></>}
      {FILMS[slug] ? <div className="film-turn"><ArchiveFilm {...FILMS[slug]} />{turn}</div> : turn}
      {w.fixes && <section className="fixes" aria-labelledby="fixes-h"><h2 id="fixes-h">Look closer</h2><ul>{w.fixes.map(([t, x, h]) => <li key={t}><a href={h}><b>{t}</b><span>{x}</span></a></li>)}</ul></section>}
      {w.tabs && <Tabs {...w.tabs} start={Math.max(0, w.tabs.items.findIndex((t) => t.src !== top))} size={w.tabs.items.map((t) => mediaSize(t.src)!)} />}
      {p.figures && p.figures.length > 0 && <dl className="figures">{p.figures.map(([n, l]) => <div key={l}><dt><Roll>{n}</Roll></dt><dd>{l.replace(" · ", ", ")}</dd></div>)}</dl>}
      {shots.length > 0 && <section className="project-shots" aria-label="Pictures">{shots.length > 1 ? <Shots items={shots} /> : <Media {...shots[0]} />}</section>}
      {Long && <section className="deep" aria-labelledby="long-h"><header><h2 id="long-h">The long version</h2></header><Gauge minutes={long.minutes} /><div className="deep-words"><Long /></div></section>}
      <Said slug={slug} />
      {p.notes.length > 0 && <section className="more"><h2>Read on</h2>{notes.length > 0 && <ul className="more-notes folio-row" data-n={notes.length}>{notes.map((n) => <li key={n.slug}><NoteCard n={n} /></li>)}</ul>}{others.length > 0 && <p className="go">{others.map((n) => <a key={n.href} href={href(n.href)}>{cap(n.label)}</a>)}</p>}</section>}
      <a className="next" href={next.href} data-carry><span>Next on the shelf</span><b>{next.title}</b><span className="next-line">{next.line}</span><span className="card next-window" aria-hidden="true"><Window c={{ ...next, img2: undefined }} /></span></a>
    </article>
  );
}
/** Where the same thing lives at Compasless, for the projects that belong to both of us and have no reel of their own: [who, what, links]. */
const C = "https://compasless.github.io", OURS: Record<string, [string, string, [string, string][]]> = {
  bondor: ["Go on, drive it.", "Compasless keeps a copy of Bondor that runs in your browser, with a pretend robot on the other end. You can’t sink this one.", [["Fly it in your browser", `${C}/bondor/index.html`], ["Bondor, at Compasless", `${C}/work/index.html#bondor`]]],
  batighor: ["The film’s next door.", "Batighor in motion, on Compasless’s page, watching recorded pool footage.", [["Batighor, at Compasless", `${C}/work/index.html#batighor`], ["The company", `${C}/`]]],
};
/** Charts drawn on white paper. They are shown dark so they belong to the page. */
const PLOT = /(four-leds|trust-issues|e-bhapa-three|error_vs|replay_2024|three_seconds|happy-little|iou_vs|ap_vs|training_2023|breakdown|calibrate|pareidolia-rotation)/;

function Film() {
  return <figure className="film-plate"><span className="plate"><span className="glass"><video controls preload="none" playsInline poster="/media/arati/sauvc-pool.webp" width={1280} height={720} data-film="sauvc" aria-label="Arati’s pre-qualification run in a pool"><source src="/media/arati/sauvc-pool.mp4" type="video/mp4" /><track kind="captions" srcLang="en" label="English" src="/media/arati/sauvc-pool.en.vtt" /></video></span></span><figcaption><b>No cable, nobody steering.</b> Our entry film for SAUVC 2027, 18 December 2026. It finds its way by depth, heading and a clock, not by camera. Five attempts, five finished. The entry is in and we’re waiting to hear.<Moments brief /></figcaption></figure>;
}
const FILMS: Record<string, { name: string; label: string; caption: string }> = {
  aerd: { name: "engine-test", label: "A hybrid rocket engine firing on a test stand at night", caption: "The team’s hybrid engine on its stand. I didn’t design it. My part was where the rocket goes next." },
  duburi: { name: "robot-eyes", label: "The view from the robot at RoboSub: a gate with a shark hung on it, boxed by a detector", caption: "What the robot saw at RoboSub, August 2025, with my detector run over it that winter. It’s 90 % sure where the shark is. It tried to print an arrow and got ???. Footage: BRACU Duburi." },
  "mongol-tori": { name: "typing", label: "A rover arm pressing keys on a keyboard while the letters URC25 appear on a laptop", caption: "It’s typing URC25. The laptop’s plugged into that keyboard, so there’s nowhere to hide. Film: BRACU Mongol-Tori, February 2025." },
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
