import type { Metadata } from "next";
import Rack from "@/components/Rack";
import { cards } from "@/lib/cards";
import { also, kinds } from "@/data/work";
export const metadata: Metadata = { title: "Work", description: "Everything Fahim has built or helped build, with who did what and how it was tested.", alternates: { canonical: "/work/" } };
export default function Work() {
  return (
    <div className="page">
      <header className="page-head"><h1>Work</h1><p>Robots that swim, drive and type. Rockets. The tools I built to get them there. Every page has something to play with, and says which part was mine.</p></header>
      <Rack cards={cards} kinds={Object.entries(kinds)} />
      <section className="also" aria-labelledby="also-h"><h2 id="also-h">Also mine, smaller</h2><ul>{also.map(([n, l, h]) => <li key={h}><a href={h}><b>{n}</b><span>{l}</span></a></li>)}</ul></section>
    </div>
  );
}
