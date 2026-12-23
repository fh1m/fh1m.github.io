import type { Metadata } from "next";
import { education } from "@/data/facts";
import { projects } from "@/data/elements";
import Picto from "@/components/Picto";
import { cap } from "@/lib/cards";
import { bangla } from "@/data/bangla";
import { formatDate } from "@/lib/format";
import github from "@/data/github.json";
export const metadata: Metadata = { title: "Now", alternates: { canonical: "/now/" } };
const n = (v: number) => v.toLocaleString("en-US");
export default function Now() {
  const study = education.find((e) => e.current);
  return (
    <div className="page">
      <header className="page-head"><h1>Now</h1><p>{study && <>Studying computer science at {study.org}. The rest of the time, these.</>}</p></header>
      <ul className="desk">{projects.filter((p) => p.years.trim().endsWith("→")).map((p) => <li key={p.slug}><a href={`/work/${p.slug}/`}><Picto name={p.slug} live /><span><b>{p.title}{bangla[p.slug] && <> <span lang="bn">{bangla[p.slug][0]}</span></>}</b><span>{p.line ?? p.summary}</span><small>{cap(p.status)}</small></span></a></li>)}</ul>
      <section id="github" className="counted" aria-labelledby="gh-h">
        <h2 id="gh-h">GitHub keeps count, so here it is.</h2>
        <dl>
          <div><dt>{n(github.contributionsLastYear)}</dt><dd>contributions in the year to {formatDate(github.generatedAtLabel)}: commits, pull requests, issues and reviews. <a href="https://github.com/fh1m">The graph on my profile</a> shows the same rolling year, live, so expect it to be a few off.</dd></div>
          <div><dt>{n(github.commitsLastYear)}</dt><dd>of those are commits. GitHub’s API says so but the profile doesn’t, so <a href="https://github.com/fh1m/fh1m.github.io/blob/main/scripts/github-stats.mjs">here is the query I ask it</a>.</dd></div>
          <div><dt>{n(github.trail.commits)}</dt><dd>public commits and {n(github.trail.mergedPrs)} merged pull requests in the {github.trail.days} days to {formatDate(github.trail.updated)}. A separate, public-only count that includes upkeep of my profile and pull requests I merged myself. <a href="https://github.com/fh1m/fh1m/blob/output/evidence.md">The list it comes from</a> is refreshed daily.</dd></div>
        </dl>
        <p className="small">All of that measures typing. <a href="/#proof">This is what came of it.</a></p>
      </section>
    </div>
  );
}
