import { share } from "@/lib/share";
import type { Metadata } from "next";
import { lessons } from "@/data/lessons";
import { cases } from "@/data/thinking";
import Picto from "@/components/Picto";
import Wire from "@/components/Wire";
import { FACE } from "@/lib/lesson-face";
import { TRY } from "@/data/wrong";
export const metadata: Metadata = share("/lessons/", "Things I got wrong", "Things I was sure about, and then wasn’t. You can get every one of them wrong yourself.");
const plain = (s: string) => s.replace(/<[^>]+>/g, "");
export default function Lessons() {
  return (
    <div className="page">
      <header className="page-head"><h1>Things I was sure about</h1><p>And then wasn’t. You can get every one of them wrong yourself, and each links to the thing that settled the argument.</p></header>
      <ul className="wrongs">{lessons.map((l) => <li key={l.slug}><a href={`/lessons/${l.slug}/`}><Picto name={FACE[l.slug] ?? l.project} live /><s><span>{plain(l.believed)}</span></s><b>{plain(l.lesson)}</b><small>{TRY[l.slug]?.title ?? cases.find((c) => c.lesson === l.slug)?.title}</small></a></li>)}</ul>
      <Wire film="sure" />
      <p className="go"><a href="/log/">Eight more, told by the commits</a></p>
    </div>
  );
}
