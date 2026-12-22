import type { Metadata } from "next";
import Link from "next/link";
import { allNotes, seriesTitle, type Note } from "@/lib/notes";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Notes", alternates: { canonical: "/notes/" } };

export default function Notes() {
  const notes = allNotes();
  const series = Object.keys(seriesTitle) as Note["series"][];
  return (
    <div className="page">
      <header className="page-head">
        <h1>Notes</h1>
        <p>Field notes, investigations and re-graded old work, grouped by the question they keep returning to.</p>
      </header>
      {series.map((s) => {
        const list = notes.filter((n) => n.series === s).sort((a, b) => a.part - b.part);
        if (!list.length) return null;
        return (
          <section key={s} className="section" aria-labelledby={`s-${s}`}>
            <h2 id={`s-${s}`}>{seriesTitle[s]}</h2>
            <ul className="rows">
              {list.map((n) => (
                <li key={n.slug}>
                  <Link href={`/notes/${n.slug}/`}>
                    <span className="row-title">{n.title}</span>
                    <span className="row-meta">{formatDate(n.date)}</span>
                    <span className="row-text">{n.dek}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
