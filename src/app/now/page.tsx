import type { Metadata } from "next";
import { education } from "@/data/facts";
import { projects } from "@/data/elements";
import Roll from "@/components/Roll";
import { isPlot } from "@/lib/format";
import github from "@/data/github.json";
export const metadata: Metadata = { title: "Now", alternates: { canonical: "/now/" } };
export default function Now() {
  const study = education.find((e) => e.current);
  return (
    <div className="page">
      <header className="page-head"><h1>What I’m on now</h1><p>{study && <>Studying computer science at {study.org}. The rest of the time, these.</>}</p></header>
      <Roll items={projects.filter((p) => p.years.trim().endsWith("→")).map((p) => ({ href: `/work/${p.slug}/`, title: p.title, line: p.line ?? p.summary, when: p.status.replace(" · ", ", "), img: p.hero, plot: isPlot(p.hero) }))} />
      <p className="small section">GitHub counted {github.commitsLastYear.toLocaleString("en-US")} commits from me in the year to {github.generatedAtLabel}. That measures typing. <a href="https://github.com/fh1m/fh1m/blob/output/evidence.md">Here’s how it’s counted</a>, and <a href="/#proof">here’s what came of it</a>.</p>
    </div>
  );
}
