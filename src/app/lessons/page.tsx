import type { Metadata } from "next";
import Link from "next/link";
import { lessons } from "@/data/lessons";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Lessons", alternates: { canonical: "/lessons/" } };

export default function Lessons() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Lessons</h1>
        <p>Each one is a belief the work proved wrong, with the commit or record that showed it.</p>
      </header>
      <ul className="rows">
        {lessons.map((l) => (
          <li key={l.slug}>
            <Link href={`/lessons/${l.slug}/`}>
              <span className="row-title">{l.title}</span>
              <span className="row-meta">{l.id} · {formatDate(l.date)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
