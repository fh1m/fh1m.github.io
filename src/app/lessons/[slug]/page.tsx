import { share } from "@/lib/share";
import { TONES } from "@/data/tone";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lessons } from "@/data/lessons";
import { formatDate } from "@/lib/format";
import { cases } from "@/data/thinking";
import Chair from "@/components/Chair";
import Picto from "@/components/Picto";
import { FACE } from "@/lib/lesson-face";
import { TRY } from "@/data/wrong";
import { EXHIBITS } from "@/data/exhibits";
import Explore from "@/components/note/Explore";

export const dynamicParams = false;
export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = lessons.find((x) => x.slug === slug);
  return l ? share(`/lessons/${l.slug}/`, l.title, l.lesson) : {};
}

export default async function Lesson({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = lessons.find((x) => x.slug === slug);
  if (!l) notFound();
  const c = cases.find((x) => x.lesson === slug), play = TRY[slug], ex = EXHIBITS[slug], next = lessons[(lessons.indexOf(l) + 1) % lessons.length];
  return (
    <article className="page lesson" data-tone={[FACE[slug], l.project].find((k) => k && k in TONES)}>
      <header className="page-head">
        <h1>{l.title}</h1>
        <p className="meta"><a href="/lessons/">Things I got wrong</a>, {formatDate(l.date)}</p>
      </header>
      {c && <section className="lesson-try" aria-label="Try it first"><p className="think-lead">Have a go before you read it. The answer’s below.</p><Chair only={c.id} top /></section>}
      {!c && play && <section className="lesson-try" aria-label="Try it first"><p className="think-lead">Have a go before you read it. The answer’s below.</p><Explore {...play} /></section>}
      <div className="lesson-body" data-bare={!c || undefined}>{!c && <div className="lesson-face"><Picto name={FACE[l.slug] ?? l.project} live /></div>}
      <div className="prose">
        <h2>What happened</h2><p dangerouslySetInnerHTML={{ __html: l.driving }} />
        <h2>What I was sure of</h2><p className="was"><s><span dangerouslySetInnerHTML={{ __html: l.believed }} /></s></p>
        <h2>What was going on</h2><p dangerouslySetInnerHTML={{ __html: l.truth }} />
        {ex && <figure className="exhibit"><figcaption><b>{ex.lines.some(([k]) => k === "-") ? "The line itself" : "What it said"}</b><a href={ex.href}>{ex.file}</a></figcaption><pre tabIndex={0} role="region" aria-label="The code or the log. Scroll sideways if needed"><code>{ex.lines.map(([k, t], i) => <span key={i} data-k={k === "-" ? "out" : k === "+" ? "in" : k === "=" ? "said" : undefined}>{k === "-" && <span className="sr">Was: </span>}{k === "+" && <span className="sr">Now: </span>}{t || " "}{"\n"}</span>)}</code></pre><p dangerouslySetInnerHTML={{ __html: ex.look }} /></figure>}
        <h2>So</h2><p className="so" dangerouslySetInnerHTML={{ __html: l.lesson }} />
        <h2>What I do now</h2><p dangerouslySetInnerHTML={{ __html: l.recommendation }} />
        {l.refs.length > 0 && <><h2>Proof</h2><ul>{l.refs.map((r) => <li key={r.href}><a href={r.href}>{/^[0-9a-f]{7,}$/.test(r.label) ? `The commit, ${r.label.slice(0, 7)}` : r.label}</a></li>)}</ul></>}
      </div></div>
      <a className="next" href={`/lessons/${next.slug}/`}><span>The next thing I was sure about</span><b>{next.title}</b><span className="next-line">{next.lesson.replace(/<[^>]+>/g, "")}</span><span className="card next-window" aria-hidden="true"><span className="glass"><Picto name={FACE[next.slug] ?? next.project} live /></span></span></a>
    </article>
  );
}
