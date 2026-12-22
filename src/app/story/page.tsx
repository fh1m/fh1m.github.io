import type { Metadata } from "next";
import { chapters } from "@/data/story";
import { Media } from "@/components/Media";
import { href } from "@/lib/format";

export const metadata: Metadata = { title: "Story", alternates: { canonical: "/story/" } };

export default function Story() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Story</h1>
        <p>The work in the order it happened, with what I did, what the team did and what others did.</p>
      </header>
      {chapters.map((c) => (
        <section key={c.id} id={c.id} className="section prose" aria-labelledby={`c-${c.id}`}>
          <p className="meta">{c.when}</p>
          <h2 id={`c-${c.id}`} style={{ marginTop: "0.4rem" }}>{c.title}</h2>
          <p style={{ color: "var(--dim)", fontStyle: "italic" }}>{c.kicker}</p>
          {c.body.map((para, i) => <p key={i} dangerouslySetInnerHTML={{ __html: para }} />)}
          {c.split && (
            <div className="split">
              <div><h3>I did</h3><p dangerouslySetInnerHTML={{ __html: c.split.me }} /></div>
              {c.split.team && <div><h3>The team did</h3><p dangerouslySetInnerHTML={{ __html: c.split.team }} /></div>}
              {c.split.others && <div><h3>Others did</h3><p dangerouslySetInnerHTML={{ __html: c.split.others }} /></div>}
            </div>
          )}
          {c.media.length > 0 && (
            <div className="gallery wide">
              {c.media.map((m) => <Media key={m.src} src={m.src} alt={m.alt} caption={`${m.caption} <span class="credit">[${m.tier}]</span>`} />)}
            </div>
          )}
          {c.notes.length > 0 && <p className="meta">{c.notes.map((n, i) => <span key={n.href}>{i > 0 && " · "}<a href={href(n.href)}>{n.label}</a></span>)}</p>}
        </section>
      ))}
    </div>
  );
}
