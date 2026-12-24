import { share } from "@/lib/share";
import type { Metadata } from "next";
import { chapters } from "@/data/story";
import { Media, Rows, shownPic, type Shown } from "@/components/Media";
import { mediaSize } from "@/lib/media-size";
import ArchiveFilm from "@/components/ArchiveFilm";
import Same from "@/components/Same";
import Explore from "@/components/note/Explore";
import { href } from "@/lib/format";
import { typed } from "@/data/trails";
import { bare, commit, day, time } from "@/lib/commits";

export const metadata: Metadata = share("/story/", "Story", "I took apart remote-control cars to find what listened to the remote. Now I build robots that leave the remote behind.");

type Shot = (typeof chapters)[number]["media"][number];
const film = (m: Shot): Shown => { const z = mediaSize(m.src) ?? { width: 16, height: 9 }; return { key: m.src, r: z.width / z.height, h: z.height, says: m.caption, node: (bare) => <ArchiveFilm name={m.film!} caption={bare ? "" : m.caption ?? ""} label={m.alt} /> }; };
const shown = (m: Shot) => m.film ? film(m) : shownPic({ src: m.src, alt: m.alt, caption: m.caption });
const One = ({ m }: { m: Shot }) => m.film ? <ArchiveFilm name={m.film} caption={m.caption ?? ""} label={m.alt} /> : <Media src={m.src} alt={m.alt} caption={m.caption} max={1100} tall={760} />;
/** How a chapter is laid out. `beside`: words next to its first picture. `under`: words next to the title, and every picture in full rows below, for chapters whose pictures only look right together. `side`: one upright picture down the right of everything. */
const wayOf = (media: Shot[]) => { const upright = media[0] && shown(media[0]).r < 1; return upright && media.length === 1 ? "side" : !media.length || media.length === 2 || (upright && media.length < 4) ? "under" : "beside"; };

/** What the log says I typed, and when. */
function Typed({ hash }: { hash: string }) { const c = commit(hash); return <p className="typed"><span>From the log, {day(c)}, {time(c)}</span><a href={c.href}><q>{bare(c.says)}</q></a></p>; }

export default function Story() {
  return (
    <div className="page story">
      <header className="page-head"><h1>Story</h1><p>I took apart remote-control cars to find what listened to the remote. Now I build robots that leave the remote behind.</p></header>
      <Same />
      {chapters.map((c) => {
        const way = wayOf(c.media), [lead, ...rest] = way === "under" ? [undefined, ...c.media] : [c.media[0], ...c.media.slice(1)];
        return (
          <section key={c.id} id={c.id} className="chapter" data-way={way} aria-labelledby={`c-${c.id}`}>
            <header><p className="meta">{c.when}</p><h2 id={`c-${c.id}`}>{c.title} <span lang="bn" title={c.bnGloss}>{c.bn}</span></h2><p>{c.kicker}</p></header>
            {lead && <div className="chapter-lead"><One m={lead} /></div>}
            <div className="prose">
              {c.body.map((para, i) => <p key={i} dangerouslySetInnerHTML={{ __html: para }} />)}
              {c.numbers && <div className="numbers"><p>{c.numbers.says}</p><dl>{c.numbers.two.map(([n, w]) => <div key={n}><dt>{n}</dt><dd>{w}</dd></div>)}</dl><p>{c.numbers.end}</p></div>}
              {typed[c.id] && <Typed hash={typed[c.id]} />}
              {c.split && <dl className="split"><dt>Me</dt><dd dangerouslySetInnerHTML={{ __html: c.split.me }} />{c.split.team && <><dt>The team</dt><dd dangerouslySetInnerHTML={{ __html: c.split.team }} /></>}{c.split.others && <><dt>Others</dt><dd dangerouslySetInnerHTML={{ __html: c.split.others }} /></>}</dl>}
              {c.notes.length > 0 && <p className="links">{c.notes.map((n) => <a key={n.href} href={href(n.href)}>{n.label}</a>)}</p>}
            </div>
            {rest.length > 0 && <div className="chapter-shots">{rest.length > 1 ? <Rows items={rest.map((m) => shown(m!))} /> : <One m={rest[0]!} />}</div>}
            {c.benches?.slice(0, 1).map((b) => <div key={b.key} className="chapter-play"><Explore bench={b.key} title={b.title} /></div>)}
            {c.heritage && <aside className="before-me"><h3><span lang="bn">{c.heritage.bn}</span> {c.heritage.who}</h3><p>{c.heritage.line} <a href={c.heritage.href}>{c.heritage.more}</a></p></aside>}
          </section>
        );
      })}
      <section id="ma" className="ma" aria-labelledby="ma-h">
        <div><h2 id="ma-h" lang="bn">মা, যন্ত্রটা কী করে চলে, তার একটা নকশা আছে। আমি কী করে এত দূর এলাম, সে গল্পটা তোমার।</h2>
        <p className="ma-en">Ma, there’s a drawing that explains how the machine works. The story of how I came this far is yours.</p>
        <p className="soft">The last lines of a letter I wrote for her, and for Rakibul, about leaving work I loved and beginning again. <a href="https://compasless.github.io/arati_ws/why-arati.html">Read the whole letter</a></p></div>
        <Media src="/media/arati-docs/arati-plan.webp" alt="Arati’s hull from above, in CAD" caption="The drawing that explains how the machine works." max={820} />
      </section>
    </div>
  );
}
