import { share } from "@/lib/share";
import type { Metadata } from "next";
import { person, education, roles, results, publications, skills, chosen } from "@/data/facts";

export const metadata: Metadata = share("/cv/", "Résumé", "Autonomy engineer: perception, control and the firmware between them. Two pages, printable.");

export default function CV() {
  const { source: _s, ...skillRows } = skills;
  return (
    <div className="page cv">
      <header className="page-head">
        <h1>{person.fullName}</h1><p>{person.line} Open to a job or a project.</p>
        <p className="links"><span>{person.place}</span><a href={`mailto:${person.email}`}>{person.email}</a><a className="onpaper" href="/">fh1m.me</a><a href={person.github}>github.com/{person.handle}</a>{person.linkedin && <a href={person.linkedin}>LinkedIn</a>}<a className="noprint" href="/cv/fahim-faisal-cv.pdf">Download the PDF</a></p>
      </header>
      <section aria-labelledby="exp-h"><h2 id="exp-h">Experience</h2>
        {roles.map((r) => <div key={r.org + r.title} className="cv-row"><div><h3>{r.url ? <a href={r.url}>{r.org}</a> : r.org}</h3><p className="small">{r.dates}</p></div><div><p>{r.title}</p><ul>{r.points.map((pt, i) => <li key={i}>{pt}</li>)}</ul></div></div>)}
      </section>
      <section aria-labelledby="res-h"><h2 id="res-h">Results</h2>{results.map((r) => <div key={r.event} className="cv-row"><div><h3>{r.url ? <a href={r.url}>{r.event}</a> : r.event}</h3><p className="small">{r.team}</p></div><div><p>{r.result}</p>{r.detail && <p className="small">{r.detail}</p>}</div></div>)}</section>
      <section aria-labelledby="own-h"><h2 id="own-h">Projects of my own</h2>{chosen.map((c) => <div key={c.name} className="cv-row"><div><h3><a href={c.href}>{c.name}</a></h3></div><div><p className="small">{c.line}</p></div></div>)}</section>
      <section aria-labelledby="pub-h"><h2 id="pub-h">Publications</h2>{publications.map((p) => <div key={p.title} className="cv-row"><div><p className="small">{p.venue}</p></div><div><p><a href={p.url}>{p.title}</a></p><p className="small">{p.authors}</p></div></div>)}</section>
      <section aria-labelledby="edu-h"><h2 id="edu-h">Education</h2>{education.map((e) => <div key={e.org} className="cv-row"><div><p className="small">{e.dates}</p></div><div><p>{e.degree}</p><p className="small">{e.org}</p></div></div>)}</section>
      <section aria-labelledby="sk-h"><h2 id="sk-h">Tools I reach for</h2>{Object.entries(skillRows).map(([k, v]) => <div key={k} className="cv-row"><div><p className="small">{k}</p></div><div><p>{v}</p></div></div>)}</section>
    </div>
  );
}
