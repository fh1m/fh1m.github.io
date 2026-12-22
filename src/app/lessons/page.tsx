import type { Metadata } from "next";
import { lessons } from "@/data/lessons";
export const metadata: Metadata = { title: "Things I got wrong", description: "Beliefs the work proved wrong, with the commit that showed it.", alternates: { canonical: "/lessons/" } };
const plain = (s: string) => s.replace(/<[^>]+>/g, "");
export default function Lessons() {
  return (
    <div className="page">
      <header className="page-head"><h1>Things I was sure about</h1><p>What we believed, crossed out by what was true. Each one links to the commit that settled it.</p></header>
      <ul className="wrongs">{lessons.map((l) => <li key={l.slug}><a href={`/lessons/${l.slug}/`}><s>{plain(l.believed)}</s><b>{plain(l.lesson)}</b></a></li>)}</ul>
    </div>
  );
}
