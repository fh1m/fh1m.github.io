import type { Metadata } from "next";
import LogField from "@/components/LogField";
import Trails from "@/components/Trails";
import Wire from "@/components/Wire";
import { trails } from "@/data/trails";
import { bare, commit, day, gap, hours, log, time } from "@/lib/commits";
import { formatDate, inWords } from "@/lib/format";
import { share } from "@/lib/share";
export const metadata: Metadata = share("/log/", "I forget. The log doesn’t.", "Every public change I’ve made to anything, when it happened and what the message said. Including the times I was wrong.");
const total = log.rows.length.toLocaleString("en-GB"), top = hours.indexOf(Math.max(...hours)), OPEN = commit("93514f3");
const HOUR = ["midnight", "one in the morning", "two in the morning", "three in the morning", "four in the morning", "five in the morning", "six in the morning", "seven in the morning", "eight in the morning", "nine in the morning", "ten in the morning", "eleven in the morning", "noon", "one in the afternoon", "two in the afternoon", "three in the afternoon", "four in the afternoon", "five in the afternoon", "six in the evening", "seven in the evening", "eight in the evening", "nine at night", "ten at night", "eleven at night"];
export default function Log() {
  return (
    <div className="page logp">
      <header className="page-head"><h1>I forget. The log doesn’t.</h1><p>Every change gets a line about what changed, and usually why. Here are {total} of them, all public, from {formatDate(log.first.slice(0, 10))} to {formatDate(log.taken)}. Days go across, hours go down. Point at one.</p></header>
      <LogField total={total} start={{ hash: OPEN.hash, repo: OPEN.repo, says: OPEN.says, at: +OPEN.at }} />
      <p className="logp-hour">My busiest hour is {HOUR[top]}. I’d like to say I get up early.</p>
      <Wire film="the-log" />
      <section className="logp-trails" aria-labelledby="trails-h"><header><h2 id="trails-h">{inWords(trails.length)} things it remembers better than I do</h2><p>The big words are the messages, with only the labels trimmed off. The small ones are me, now. Guess before you press.</p></header>
        <Trails all={trails.map((t) => { const c = t.steps.map((s) => commit(s.hash)); return { ...t, steps: t.steps.map((s, i) => ({ ...s, hash: c[i].hash, href: c[i].href, says: bare(c[i].says), day: day(c[i]), time: time(c[i]), gap: i ? gap(c[i - 1], c[i]) : null })) }; })} />
      </section>
      <p className="logp-fine">Some numbers in there were taken back later. That’s what a log is for. It’s only what’s public and has my name on it, without the merges. Some had a co-writer. <a href="https://github.com/fh1m/fh1m.github.io/blob/main/scripts/commit-log.mjs">This is how I counted.</a></p>
      <p className="go"><a href="/lessons/">What I got wrong, as puzzles</a><a href="/thinking/">How I think</a><a href="https://github.com/fh1m">GitHub</a></p>
    </div>
  );
}
