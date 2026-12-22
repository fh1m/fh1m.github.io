import type { Metadata } from "next";
import Link from "next/link";
import { education } from "@/data/facts";
import { projects } from "@/data/elements";
import github from "@/data/github.json";

export const metadata: Metadata = { title: "Now", alternates: { canonical: "/now/" } };

export default function Now() {
  const active = projects.filter((p) => p.years.includes("→"));
  const study = education.find((e) => e.current);
  return (
    <div className="page">
      <header className="page-head">
        <h1>Now</h1>
        <p className="meta">GitHub figures refreshed {github.generatedAtLabel}</p>
      </header>
      <section aria-labelledby="active-h">
        <h2 id="active-h">Active projects</h2>
        <ul className="rows" style={{ marginTop: "1.75rem" }}>
          {active.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}/`}>
                <span className="row-title">{p.title}</span>
                <span className="row-meta">{p.status}</span>
                <span className="row-text">{p.role}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {study && (
        <section className="section" aria-labelledby="study-h">
          <h2 id="study-h">Study</h2>
          <p>{study.degree}, {study.org}, {study.dates}.</p>
        </section>
      )}
      <section className="section" aria-labelledby="gh-h">
        <h2 id="gh-h">The public record</h2>
        <dl className="facts">
          <dt>Commits, last year</dt><dd className="num">{github.commitsLastYear.toLocaleString("en-US")}</dd>
          <dt>Contributions, last year</dt><dd className="num">{github.contributionsLastYear.toLocaleString("en-US")}</dd>
          <dt>Own repositories</dt><dd className="num">{github.ownRepos}</dd>
          <dt>Busiest day</dt><dd className="num">{github.busiestDay[0]}, {github.busiestDay[1]} contributions</dd>
        </dl>
        <p className="source">From the GitHub API at build time. The site rebuilds daily; if a refresh fails, the date above stays honest.</p>
      </section>
    </div>
  );
}
