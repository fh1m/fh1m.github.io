import type { Metadata } from "next";
import { person, education, roles, results, publications, skills } from "@/data/facts";

export const metadata: Metadata = { title: "CV", alternates: { canonical: "/cv/" } };

export default function CV() {
  const { source: _s, ...skillRows } = skills;
  return (
    <div className="page">
      <header className="page-head">
        <h1>{person.fullName}</h1>
        <p>{person.line}</p>
        <p className="meta">{person.place} · <a href={`mailto:${person.email}`}>{person.email}</a> · <a href={person.github}>github.com/{person.handle}</a> · <a href="/cv/fahim-faisal-cv.pdf">PDF</a></p>
      </header>
      <section aria-labelledby="exp-h">
        <h2 id="exp-h">Experience</h2>
        {roles.map((r) => (
          <div key={r.org + r.title} className="section" style={{ marginTop: "2rem" }}>
            <h3>{r.url ? <a href={r.url}>{r.org}</a> : r.org}</h3>
            <p className="meta">{r.title} · {r.dates}</p>
            <ul>{r.points.map((pt, i) => <li key={i}>{pt}</li>)}</ul>
          </div>
        ))}
      </section>
      <section className="section" aria-labelledby="edu-h">
        <h2 id="edu-h">Education</h2>
        {education.map((e) => <p key={e.org}>{e.degree}, {e.org}. <span className="meta">{e.dates}</span></p>)}
      </section>
      <section className="section" aria-labelledby="res-h">
        <h2 id="res-h">Results</h2>
        <ul>{results.map((r) => <li key={r.event}><strong>{r.event}</strong>, {r.team}: {r.result}.{r.detail && <> {r.detail}</>}</li>)}</ul>
      </section>
      <section className="section" aria-labelledby="pub-h">
        <h2 id="pub-h">Publications</h2>
        <ul>{publications.map((p) => <li key={p.title}><a href={p.url}>{p.title}</a>. {p.authors}. {p.venue}.</li>)}</ul>
      </section>
      <section className="section" aria-labelledby="sk-h">
        <h2 id="sk-h">Skills</h2>
        <dl className="facts">{Object.entries(skillRows).map(([k, v]) => <><dt key={k}>{k}</dt><dd key={k + "v"}>{v}</dd></>)}</dl>
      </section>
    </div>
  );
}
