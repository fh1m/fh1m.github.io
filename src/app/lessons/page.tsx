import { share } from "@/lib/share";
import type { Metadata } from "next";
import { lessons } from "@/data/lessons";
import { work } from "@/data/work";
import { trails } from "@/data/trails";
import { inWords } from "@/lib/format";
import { cases } from "@/data/thinking";
import Picto from "@/components/Picto";
import Wire from "@/components/Wire";
import { FACE } from "@/lib/lesson-face";
import { TRY } from "@/data/wrong";
export const metadata: Metadata = share("/lessons/", "Things I got wrong", "Things I was sure about, and then wasn’t. You can get every one of them wrong yourself.");
const plain = (s: string) => s.replace(/<[^>]+>/g, "");
/** The film was made on 25 December 2026, when there were 53. The page keeps counting, so the film never has to. */
const since = Object.values(work).filter((w) => w.turn).length + lessons.length - 53;
export default function Lessons() {
  return (
    <div className="page">
      <header className="page-head"><h1>Things I was sure about</h1><p>And then wasn’t. You can get every one of them wrong yourself, and each links to the thing that settled the argument.</p></header>
      <ul className="wrongs">{lessons.map((l) => <li key={l.slug}><a href={`/lessons/${l.slug}/`}><Picto name={FACE[l.slug] ?? l.project} live /><s><span>{plain(l.believed)}</span></s><b>{plain(l.lesson)}</b><small>{TRY[l.slug]?.title ?? cases.find((c) => c.lesson === l.slug)?.title}</small></a></li>)}</ul>
      <Wire film="sure" says={since > 0 ? `53 of them in 53 seconds. I’ve been wrong ${since === 1 ? "once" : `${since} times`} more since then. Turn the sound on, because the lines go through on the drum.` : undefined} />
      <p className="go"><a href="/log/">{inWords(trails.length)} more, told by the commits</a></p>
    </div>
  );
}
