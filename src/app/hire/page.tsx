import type { Metadata } from "next";
import { share } from "@/lib/share";
import { me, time, us, type Job } from "@/data/hire";
import { person } from "@/data/facts";
import { built } from "@/data/built";
import { cards } from "@/lib/cards";
import Tools, { type Used } from "@/components/Tools";
import Picto from "@/components/Picto";
import Awake from "@/components/Awake";
import HalfMinute from "@/components/HalfMinute";
import { hours, log } from "@/lib/commits";
export const metadata: Metadata = share("/hire/", "Hire me, or both of us", "One of us writes what a robot sees and decides. The other makes it hold still. What to hand each of us, where each tool was used, and how to get hold of us.");
const mail = (subject: string) => `mailto:${person.email}?subject=${encodeURIComponent(subject)}`;
const Jobs = ({ list }: { list: Job[] }) => <ul className="jobs">{list.map((j) => <li key={j.hand}><h3>{j.hand}</h3><p>{j.do} <a href={j.href}>{j.link}</a></p></li>)}</ul>;
/** Every tool, most used first, with the projects it was used in. */
const tools = (): [string, Used[]][] => { const m = new Map<string, Used[]>(); for (const c of cards) for (const t of built[c.slug] ?? []) m.set(t, [...(m.get(t) ?? []), { slug: c.slug, href: c.href, title: c.title, how: c.how }]); return [...m].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])); };
export default function Hire() {
  return (
    <div className="page hire">
      <header className="page-head"><h1>Hire me,<br /> or both of us</h1><p>One of us writes what a robot sees and decides. The other makes it hold still. You can have either. The good bit’s where they meet.</p></header>
      <HalfMinute />
      <div className="two">
        <section aria-labelledby="me-h"><Picto name="see" live /><h2 id="me-h">Just me</h2><p className="two-lead">I’m Fahim. I do the seeing and the deciding. I’m in Dhaka, I’m studying computer science, and I’m open to work: a job, a project, or one stubborn fault.</p><p className="two-hand">Hand me</p><Jobs list={me} />
          <p className="go"><a href={mail("Something for you to look at")}>Email me</a><a href="/cv/fahim-faisal-cv.pdf">Résumé</a><a href={person.linkedin!}>LinkedIn</a></p></section>
        <section aria-labelledby="us-h"><Picto name="board" live /><h2 id="us-h">Compasless</h2><p className="two-lead">Rakibul Islam designs the boards and writes the firmware that keeps a machine level. With both of us, you get everything between the battery and the screen, and somebody who can open any of it.</p><p className="two-hand">Hand us</p><Jobs list={us} />
          <p className="go"><a href={mail("Something for Compasless")}>Email us</a><a href="https://compasless.github.io/">Compasless</a><a href="https://rakibulislam1.github.io/portfolio/">Rakibul’s work</a></p></section>
      </div>
      <p className="hire-open">The code’s public, each part with its licence. Take what you need, for nothing. Write to us when you’d like it to fit <em>your</em> machine.</p>
      <section className="section" id="tools" aria-labelledby="tools-h"><h2 id="tools-h">Looking for a word?</h2><p className="hire-lead">Every tool I’ve built something with. Press one and see where, and how far that thing got.</p><Tools list={tools()} /></section>
      <section className="section" id="time" aria-labelledby="time-h"><h2 id="time-h">How long have you got?</h2><div className="time">{time.map((t) => <div key={t.have}><h3>{t.have}</h3><ul>{t.see.map(([n, h, w]) => <li key={h}><a href={h}><b>{n}</b><span>{w}</span></a></li>)}</ul></div>)}</div></section>
      <section className="section" id="awake" aria-labelledby="awake-h"><h2 id="awake-h">Will I be up?</h2><Awake hours={hours} total={log.rows.length.toLocaleString("en-GB")} /></section>
      <section className="section hire-write" aria-labelledby="write-h"><h2 id="write-h">What to put in the email</h2><p>What it’s meant to do. What it does instead. What you’ve already tried. A shaky phone video of it going wrong is worth ten pages of explaining.</p></section>
    </div>
  );
}
