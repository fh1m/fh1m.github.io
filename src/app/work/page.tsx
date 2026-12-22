import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/elements";

export const metadata: Metadata = { title: "Work", alternates: { canonical: "/work/" } };

const GROUPS: { id: string; title: string }[] = [
  { id: "water", title: "Underwater" },
  { id: "air", title: "Flight and rockets" },
  { id: "earth", title: "Ground robots" },
  { id: "fire", title: "Silicon: vision, firmware and tools" },
];

export default function Work() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Work</h1>
        <p>Projects, each with my part, the team's part and what the evidence covers.</p>
      </header>
      {GROUPS.map((g) => (
        <section key={g.id} className="section" aria-labelledby={`g-${g.id}`}>
          <h2 id={`g-${g.id}`}>{g.title}</h2>
          <ul className="rows">
            {projects.filter((p) => p.element === g.id).map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}/`}>
                  <span className="row-title">{p.title}</span>
                  <span className="row-meta">{p.years}</span>
                  <span className="row-text">{p.role} · {p.status}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
