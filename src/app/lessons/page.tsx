import type { Metadata } from "next";
import { lessons } from "@/data/lessons";
import { cases } from "@/data/thinking";
import Picto from "@/components/Picto";
import { FACE } from "@/lib/lesson-face";
export const metadata: Metadata = { title: "Things I got wrong", description: "Beliefs the work proved wrong, with the commit that showed it.", alternates: { canonical: "/lessons/" } };
const plain = (s: string) => s.replace(/<[^>]+>/g, "");
export default function Lessons() {
  return (
    <div className="page">
      <header className="page-head"><h1>Things I was sure about</h1><p>And then wasn’t. Each one links to the commit that settled the argument.</p></header>
      <ul className="wrongs">{lessons.map((l) => <li key={l.slug}><a href={`/lessons/${l.slug}/`}><Picto name={FACE[l.slug] ?? l.project} /><s><span>{plain(l.believed)}</span></s><b>{plain(l.lesson)}</b>{cases.some((c) => c.lesson === l.slug) && <small>You can have a go at this one</small>}</a></li>)}</ul>
    </div>
  );
}
