import { Known, whoIs } from "@/lib/known";
import { HomeBench } from "@/components/Bench";
import ProofList from "@/components/ProofList";
import { Media } from "@/components/Media";
import Shelf from "@/components/Shelf";
import { cards } from "@/lib/cards";
import { kinds } from "@/data/work";
import NoteCard from "@/components/NoteCard";
import Picto from "@/components/Picto";
import Explore from "@/components/note/Explore";
import Cable from "@/components/Cable";
import Chair from "@/components/Chair";
import Wire from "@/components/Wire";
import Heartbeat from "@/components/Heartbeat";
import { proof, troubles } from "@/data/home";
import { person } from "@/data/facts";
import { noteBySlug } from "@/lib/notes";

/** The same places as the résumé (data/facts.ts, roles), in a line each: [who, what I was, when, what I did, page, pictogram]. */
const BEEN: [string, string, string, string, string, string][] = [
  ["Compasless", "Co-founder, with Rakibul Islam", "2026 to now", "Arati, an underwater robot. We make every layer of it, in public.", "/work/arati/", "arati"],
  ["BRACU Duburi", "Vision lead for 2025, engineering lead for 2026", "Sep 2023 to Sep 2026", "Teaching underwater robots to see. RoboSub, twice.", "/work/duburi/", "duburi"],
  ["Dubotech", "Junior autonomous engineer", "Oct 2025 to Feb 2026", "Sonar firmware, and finding your way in deep water.", "/notes/reading-the-ping360/", "hengla"],
  ["BRACU Mongol-Tori", "Autonomy", "Dec 2024 to May 2025", "A rover arm that types on a real keyboard.", "/work/mongol-tori/", "mongol-tori"],
  ["AERD, then the LASSET lab", "Guidance and control", "Feb 2023 to Feb 2025", "Rockets: where it’s going, and how it comes down.", "/work/aerd/", "aerd"],
];
const PICKS = ["green-at-depth", "e-bhapa", "179-identity-switches", "the-same-gate-in-different-water"];

export const metadata = { alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } } };
export default function Home() {
  return (
    <>
      <Known data={whoIs} />
      <HomeBench all={cards.length}>
        <div className="hero-words">
          <p className="hero-line">Autonomy engineer in Dhaka. I make robots see, decide and move without anyone holding the remote.</p>
          <p className="go"><a href="#shelf">All work</a><a href="#proof">Proof</a><a href="/cv/">Résumé</a><a href={`mailto:${person.email}`}>Email</a></p>
        </div>
      </HomeBench>

      <Cable run="drop" />
      <section className="shelf" id="shelf" aria-labelledby="shelf-h">
        <h2 id="shelf-h">Those six come apart. There are {cards.length}.</h2>
        <Shelf cards={cards} />
        <p className="go"><a href="/work/">See all the work</a>{Object.entries(kinds).map(([k, t]) => <a key={k} href={`/work/?show=${k}`}>{t}</a>)}</p>
      </section>

      <Wire />

      <section className="proof" id="proof" aria-labelledby="proof-h">
        <h2 id="proof-h">Hiring? Check my working.</h2>
        <ProofList items={proof} plates={proof.map((p) => p.img ? <Media key={p.href} src={p.img} alt={p.alt!} caption={p.cap} max={620} /> : <figure key={p.href} className="proof-picto"><Picto name={p.picto} live /><figcaption>{p.cap}</figcaption></figure>)} />
        <p className="go"><a href="/cv/fahim-faisal-cv.pdf">Résumé as PDF</a><a href="/now/#github">My GitHub numbers, with sources</a><a href="/hire/#tools">Every tool, and where I used it</a></p>
      </section>

      <section className="project-play" id="pool" aria-labelledby="pool-h">
        <h2 id="pool-h">Or don’t take my word for it</h2><p className="think-lead">This is the robot’s own recording of 15 December 2026, one row a second. It says how deep it was, which way it faced and how tired the battery got. I haven’t tidied it.</p>
        <Explore bench="pool" title="Six runs with nobody steering" hint="Pick one. Drag through it." fallback="Six runs from the robot’s own recording. Asked for 20 centimetres, it dives past to about 30, comes back, and holds between 20 and 21 on average." />
        <div className="count-it"><p>And if you’ve got a terminal, count the seconds it was switched on. I get 314.</p><code tabIndex={0}>curl -sL https://raw.githubusercontent.com/Compasless/arati_ws/main/docs/evidence/recordings/2026-12-15-untethered-auto.csv | grep -c ARMED</code></div>
      </section>

      <section className="inside" id="inside" aria-labelledby="inside-h">
        <div><h2 id="inside-h">Every piece of it is ours to open</h2><p>That’s Arati’s next body, with a bit of air let in. The drawings, the control board and the code are ours, so when something’s wrong there’s nobody to phone. It’s annoying, and it’s the whole point.</p><p className="go"><a href="/work/arati/#arati-reel">Look inside Arati</a><a href="/work/hengla/#hengla-reel">Look at the board</a></p></div>
        <a href="/work/arati/#arati-reel" aria-label="Look inside Arati"><img src="/media/reel/arati-open.avif" alt="Arati’s real CAD taken apart: red ends, black shell, a square tube, two batteries and a stack of circuit boards" width={1500} height={924} loading="lazy" decoding="async" /></a>
      </section>

      <section className="been" id="been" aria-labelledby="been-h">
        <h2 id="been-h">Where I’ve been</h2>
        <ul>{BEEN.map(([org, role, when, what, h, icon]) => <li key={org}><a href={h}><Picto name={icon} live /><span><b>{org}</b><span>{role}</span></span><span>{what}</span><small>{when}</small></a></li>)}</ul>
        <p className="go"><a href="/cv/">All of it, on two pages</a><a href="/story/">How I got from one to the next</a></p>
      </section>

      <section className="your-go" id="your-go" aria-labelledby="your-go-h">
        <h2 id="your-go-h">Something broke. Your go.</h2>
        <Chair only="backwards" />
      </section>

      <Cable run="cross" />
      <section className="person" aria-labelledby="person-h">
        <h2 id="person-h"><span lang="bn">ফাহিম ফয়সাল</span></h2>
        <p className="person-sub">That’s my name. Fahim is fine.</p>
        <Media src="/media/archive/fahim-portrait.webp" alt="Fahim on a cliff path by the sea, squinting and grinning into the wind" caption="Me, losing to the wind." max={440} />
        <div className="person-words">
          <p>I like robots because they won’t take my word for it. Either it holds depth or it’s at the bottom of the pool.</p>
          <p>Rakibul Islam and I started <a href="https://github.com/Compasless">Compasless</a> to build ours in public. Rakibul leads the board and its firmware. I write what the robot sees and what it decides. Between us, <a href="/work/arati/#chain-h">every layer from the camera to the propeller</a>.</p>
          <p>Along the way I found Rick Rubin, Anthony Bourdain and George Hotz online. They have no idea. I still work like someone who watched too much of all three.</p>
          <p className="go"><a href="/story/">The long version</a><a href="/story/#ma">Who it’s for</a></p>
        </div>
        <Media src="/media/e-bhapa/bhapa.webp" alt="Bhapa, a ginger and white cat, wearing her university ID card" caption="Bhapa, campus cat. She has her own university ID. E-Bhapa is named after her and has fewer skills." max={300} />
      </section>

      <Heartbeat />

      <section className="troubles" id="troubles" aria-labelledby="troubles-h">
        <h2 id="troubles-h">Is yours doing one of these?</h2>
        <ul>{troubles.map((t) => <li key={t.says}><Picto name={t.picto} live /><h3>“{t.says}”</h3><div><p>{t.start}</p><p className="go"><a href={t.href}>{t.link}</a></p></div></li>)}</ul>
        <p className="troubles-end">Doing something else? Even better. <a href={`mailto:${person.email}?subject=${encodeURIComponent("My robot is doing something odd")}`}>Tell me what it’s doing</a>, and what you’ve already tried. Or see <a href="/hire/">what to hand each of us</a>.</p>
      </section>

      <Cable run="back" />
      <section className="reads folio-row" aria-labelledby="reads-h">
        <h2 id="reads-h">I write down what broke</h2>
        <ul>{PICKS.map((s) => <li key={s}><NoteCard n={noteBySlug(s)!} /></li>)}</ul>
        <p className="go"><a href="/notes/">All the notes</a><a href="/log/">Or every commit, wrong guesses included</a></p>
      </section>
    </>
  );
}
