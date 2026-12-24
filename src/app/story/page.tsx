import { share } from "@/lib/share";
import type { Metadata } from "next";
import { chapters } from "@/data/story";
import { Media, Shots } from "@/components/Media";
import ArchiveFilm from "@/components/ArchiveFilm";
import Picto from "@/components/Picto";
import Explore from "@/components/note/Explore";
import { href } from "@/lib/format";

export const metadata: Metadata = share("/story/", "Story", "I took apart remote-control cars to find what listened to the remote. Now I build robots that leave the remote behind.");

type Shot = (typeof chapters)[number]["media"][number];
const Shown = ({ m, max }: { m: Shot; max?: number }) => m.film ? <ArchiveFilm name={m.film} caption={m.caption} label={m.alt} /> : <Media src={m.src} alt={m.alt} caption={m.caption} max={max} />;

/** Chapters with no photograph to show get their pictogram, working. */
const FACE: Record<string, string> = { origin: "e-bhapa", mohona: "arati" };

export default function Story() {
  return (
    <div className="page story">
      <header className="page-head"><h1>Story</h1><p>I took apart remote-control cars to find what listened to the remote. Now I build robots that leave the remote behind.</p></header>
      {chapters.map((c) => {
        const [lead, ...rest] = c.media;
        return (
          <section key={c.id} id={c.id} className="chapter" aria-labelledby={`c-${c.id}`}>
            <header><p className="meta">{c.when}</p><h2 id={`c-${c.id}`}>{c.title} <span lang="bn" title={c.bnGloss}>{c.bn}</span></h2><p>{c.kicker}</p></header>
            <div className="chapter-lead">{lead ? <Shown m={lead} max={860} /> : <Picto name={FACE[c.id]} live />}</div>
            <div className="prose">
              {c.body.map((para, i) => <p key={i} dangerouslySetInnerHTML={{ __html: para }} />)}
              {c.split && <dl className="split"><dt>Me</dt><dd dangerouslySetInnerHTML={{ __html: c.split.me }} />{c.split.team && <><dt>The team</dt><dd dangerouslySetInnerHTML={{ __html: c.split.team }} /></>}{c.split.others && <><dt>Others</dt><dd dangerouslySetInnerHTML={{ __html: c.split.others }} /></>}</dl>}
              {c.notes.length > 0 && <p className="links">{c.notes.map((n) => <a key={n.href} href={href(n.href)}>{n.label}</a>)}</p>}
            </div>
            {rest.length > 0 && <div className="chapter-shots">{rest.filter((m) => m.film).map((m) => <Shown key={m.src} m={m} />)}<Shots items={rest.filter((m) => !m.film)} tall={rest.length < 4 ? 20 : 15} /></div>}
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
