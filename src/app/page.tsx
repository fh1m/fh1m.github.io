import Link from "next/link";
import { person } from "@/data/facts";
import { projects } from "@/data/elements";
import { allNotes } from "@/lib/notes";
import { formatDate } from "@/lib/format";
import github from "@/data/github.json";

const FEATURED = ["arati", "dristy", "duburi", "arati-sim", "mongol-tori", "aerd"];

export default function Home() {
  const featured = FEATURED.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);
  const notes = allNotes().slice(0, 6);
  return (
    <div className="page">
      <header className="page-head">
        <h1>{person.fullName}</h1>
        <p>{person.line} Based in {person.place.split(",")[0]}. This is a notebook of the machines, the measurements and the failures.</p>
      </header>

      <section className="section" aria-labelledby="work-h">
        <h2 id="work-h">Work</h2>
        <ul className="rows">
          {featured.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}/`}>
                <span className="row-title">{p.title}</span>
                <span className="row-meta">{p.years}</span>
                <span className="row-text">{p.summary.split(". ")[0]}.</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="meta" style={{ marginTop: "1rem" }}><Link href="/work/">All {projects.length} projects</Link></p>
      </section>

      <section className="section" aria-labelledby="notes-h">
        <h2 id="notes-h">Recent notes</h2>
        <ul className="rows">
          {notes.map((n) => (
            <li key={n.slug}>
              <Link href={`/notes/${n.slug}/`}>
                <span className="row-title">{n.title}</span>
                <span className="row-meta">{formatDate(n.date)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="meta" style={{ marginTop: "1rem" }}><Link href="/notes/">All {allNotes().length} notes</Link></p>
      </section>

      <section className="section" aria-labelledby="now-h">
        <h2 id="now-h">Now</h2>
        <p>
          {github.commitsLastYear.toLocaleString("en-US")} public commits in the last year across {github.ownRepos} repositories
          <span className="meta"> (GitHub, {github.generatedAtLabel})</span>. <Link href="/now/">What I am working on</Link>.
        </p>
      </section>
    </div>
  );
}
