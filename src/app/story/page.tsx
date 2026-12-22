import type { Metadata } from "next";
import { chapters } from "@/data/story";
import { Media } from "@/components/Media";
import { href } from "@/lib/format";

export const metadata: Metadata = { title: "Story", alternates: { canonical: "/story/" } };

export default function Story() {
  return (
    <div className="page story">
      <header className="page-head"><h1>Story</h1><p>I took apart remote-control cars to find what listened to the remote. Now I build robots that leave the remote behind.</p></header>
      {chapters.map((c) => {
        const [lead, ...rest] = c.media;
        return (
          <section key={c.id} id={c.id} className="chapter" aria-labelledby={`c-${c.id}`}>
            <header><p className="meta">{c.when}</p><h2 id={`c-${c.id}`}>{c.title}</h2><p>{c.kicker}</p></header>
            {lead && <div className="chapter-lead"><Media src={lead.src} alt={lead.alt} caption={lead.caption} max={860} /></div>}
            <div className="prose">
              {c.body.map((para, i) => <p key={i} dangerouslySetInnerHTML={{ __html: para }} />)}
              {c.split && <dl className="split"><dt>Me</dt><dd dangerouslySetInnerHTML={{ __html: c.split.me }} />{c.split.team && <><dt>The team</dt><dd dangerouslySetInnerHTML={{ __html: c.split.team }} /></>}{c.split.others && <><dt>Others</dt><dd dangerouslySetInnerHTML={{ __html: c.split.others }} /></>}</dl>}
              {rest.length > 0 && <div className="gallery wide">{rest.map((m) => <Media key={m.src} src={m.src} alt={m.alt} caption={m.caption} />)}</div>}
              {c.notes.length > 0 && <p className="links">{c.notes.map((n) => <a key={n.href} href={href(n.href)}>{n.label}</a>)}</p>}
            </div>
          </section>
        );
      })}
    </div>
  );
}
