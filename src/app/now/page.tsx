import { share } from "@/lib/share";
import type { Metadata } from "next";
import { education } from "@/data/facts";
import { projects } from "@/data/elements";
import Picto from "@/components/Picto";
import { cap } from "@/lib/cards";
import { bangla } from "@/data/bangla";
import { formatDate } from "@/lib/format";
import Explore from "@/components/note/Explore";
import github from "@/data/github.json";
export const metadata: Metadata = share("/now/", "Now", "What’s on my desk this month, what I haven’t worked out yet, and my year one square a day.");
/** Open questions, each with where it stands. When one is answered it moves to a note. */
const STUCK: [string, string, string, string][] = [
  ["Why is turn three always short?", "Five runs, four turns each, and the third was the shortest every time. Random mistakes don’t queue up like that. Something is doing it, and I haven’t caught it.", "https://github.com/Compasless/community/discussions/5", "The evidence. Have a go"],
  ["Can it find its own way?", "Arati has swum by depth, heading and a clock. Its cameras watched. The next job is letting them have an opinion.", "/notes/arati-water-tests/", "Three nights in a pool"],
  ["How heavy is it, really?", "I know the new hull to the millimetre and I don’t know what it weighs. That needs a scale and some water. The drawing won’t tell me.", "https://github.com/Compasless/community/discussions/15", "How would you weigh it?"],
  ["Does Durbin know how far away anything is?", "Two cameras, perfectly in step, and no distances yet. I did the timing first because everything after it would have been wrong.", "/work/durbin/", "Where it’s got to"],
];
const n = (v: number) => v.toLocaleString("en-US");
export default function Now() {
  const study = education.find((e) => e.current);
  return (
    <div className="page">
      <header className="page-head"><h1>Now</h1><p>{study && <>Studying computer science at {study.org}. The rest of the time, these. Most of them are on the desk at once, which is part of the problem.</>}</p></header>
      <ul className="desk">{projects.filter((p) => p.years.trim().endsWith("→")).map((p) => <li key={p.slug}><a href={`/work/${p.slug}/`}><Picto name={p.slug} live /><span><b>{p.title}{bangla[p.slug] && <> <span lang="bn">{bangla[p.slug][0]}</span></>}</b><span>{p.line ?? p.summary}</span><small>{cap(p.status)}</small></span></a></li>)}</ul>
      <section className="stuck" aria-labelledby="stuck-h"><h2 id="stuck-h">What I haven’t worked out</h2><ul>{STUCK.map(([q, a, h, l]) => <li key={q}><h3>{q}</h3><p>{a}</p><p className="go"><a href={h}>{l}</a></p></li>)}</ul></section>
      <div className="now-year"><Explore bench="recorder" title="My year, one square a day" hint="Drag along it." /></div>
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
