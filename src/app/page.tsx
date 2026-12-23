import { HomeBench } from "@/components/Bench";
import ProofList from "@/components/ProofList";
import { Media } from "@/components/Media";
import Shelf from "@/components/Shelf";
import { cards } from "@/lib/cards";
import { kinds } from "@/data/work";
import Picto from "@/components/Picto";
import Cable from "@/components/Cable";
import Chair from "@/components/Chair";
import Heartbeat from "@/components/Heartbeat";
import { proof } from "@/data/home";
import { person } from "@/data/facts";
import { noteBySlug } from "@/lib/notes";

const PICKS = ["the-frame-age-problem", "e-bhapa", "179-identity-switches", "happy-little-trees"];

export default function Home() {
  return (
    <>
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

      <section className="proof" id="proof" aria-labelledby="proof-h">
        <h2 id="proof-h">Hiring? Check my working.</h2>
        <ProofList items={proof} plates={proof.map((p) => p.img ? <Media key={p.href} src={p.img} alt={p.alt!} caption={p.cap} max={620} /> : <figure key={p.href} className="proof-picto"><Picto name={p.picto} live /><figcaption>{p.cap}</figcaption></figure>)} />
        <p className="go"><a href="/cv/fahim-faisal-cv.pdf">Résumé as PDF</a><a href="/now/#github">My GitHub numbers, with sources</a></p>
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

      <Cable run="back" />
      <section className="reads" aria-labelledby="reads-h">
        <h2 id="reads-h">I write down what broke</h2>
        <ul>{PICKS.map((s) => { const n = noteBySlug(s)!; return <li key={s}><a href={`/notes/${s}/`}><b>{n.title}</b><span>{n.dek}</span></a></li>; })}</ul>
        <p className="go"><a href="/notes/">All the notes</a></p>
      </section>
    </>
  );
}
