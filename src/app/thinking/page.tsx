import { share } from "@/lib/share";
import type { Metadata } from "next";
import Chair from "@/components/Chair";
import OneFix from "@/components/OneFix";
import Spot from "@/components/Spot";
import Refused from "@/components/Refused";
import Picto from "@/components/Picto";
import { rungs } from "@/data/thinking";
import { cards } from "@/lib/cards";
export const metadata: Metadata = share("/thinking/", "How I think", "Six real robot faults for you to solve with what I had, one fix read line by line, the things I said no to, and how far every project really got.");
export default function Thinking() {
  return (
    <div className="page think">
      <header className="page-head"><h1>How I think</h1><p>Mostly by being wrong, then finding out where. Have a go.</p></header>
      <section id="chair" aria-labelledby="chair-h"><h2 id="chair-h">Sit in my chair</h2><p className="think-lead">Six things that really broke. You get what I had. Pick what to check, and you’ll see what I found when I checked it.</p><Chair /></section>
      <section id="spot" aria-labelledby="spot-h"><h2 id="spot-h">One word is wrong</h2><p className="think-lead">Five real lines of mine. They all ran. Nobody complained, least of all the computer.</p><Spot /></section>
      <section id="fix" aria-labelledby="fix-h"><h2 id="fix-h">One fix, line by line</h2><p className="think-lead">The robot pauses and says “I stayed exactly here.” It was saying it with a frozen camera. Break it yourself and watch which line catches it.</p><OneFix /><p className="go"><a href="https://github.com/Compasless/arati_ws/commit/e47dd3870a510db14115a53aa7c8edb60a9e5a73">The whole commit</a></p><p className="small">Shortened to the lines that decide. Tested in software. It hasn’t been in the water.</p></section>
      <section id="no" aria-labelledby="no-h"><h2 id="no-h">Things I said no to</h2><p className="think-lead">All good ideas. Go on, switch one on.</p><Refused /></section>
      <section id="far" aria-labelledby="far-h"><h2 id="far-h">How far did it really get?</h2><p className="think-lead">All {cards.length} projects. Working on my desk and working in a pool are different jobs, so I keep them apart.</p>
        <ol className="rungs">{rungs.map((r) => <li key={r.name}><div><h3>{r.name}</h3><p>{r.note}</p></div><ul>{r.slugs.map((s) => { const c = cards.find((x) => x.slug === s)!; return <li key={s}><a href={c.href}><Picto name={s} /><b>{c.title}</b><span>{c.how}</span></a></li>; })}</ul></li>)}</ol></section>
    </div>
  );
}
