import Release from "@/components/home/Release";
import Bhapa from "@/components/home/Bhapa";
import Hull from "@/components/home/Hull";
import Frozen from "@/components/home/Frozen";
import Eyes from "@/components/home/Eyes";
import Loop from "@/components/Loop";
import { proof, letGo } from "@/data/home";
import { noteBySlug } from "@/lib/notes";
import { person } from "@/data/facts";

const PICKS = ["the-frame-age-problem", "e-bhapa", "why-radar-doesnt-work-underwater", "179-identity-switches", "happy-little-trees"];

export default function Home() {
  return (
    <>
      <Release>
        <h1>I build machines you can let go of.</h1>
        <p>I’m Fahim, an autonomy engineer in Dhaka. I do perception, control, and the firmware in between.</p>
      </Release>

      <section className="who" data-ground="#0f2233" aria-labelledby="who-h">
        <img className="who-face" src="/media/archive/fahim-portrait.webp" width={1152} height={1536} alt="Fahim on a cliff path by the sea, squinting and grinning into the wind" loading="lazy" />
        <div className="who-words">
          <h2 id="who-h">I took apart every remote control car I was given.</h2>
          <p>I wanted to know what connects the button to the wheel. I still do. The answer has more parts now, and I’m expected to put it back together.</p>
          <ul className="solve">
            <li><a href="https://github.com/Compasless/arati_ws/commit/e47dd3870a510db14115a53aa7c8edb60a9e5a73"><b>Make a robot see, and say so when it can’t.</b><span>The commit</span></a></li>
            <li><a href="/notes/arati-water-tests/"><b>Make it move, and stop when it’s told.</b><span>The film</span></a></li>
            <li><a href="/lessons/"><b>Find out why it did <em>that</em>.</b><span>The list</span></a></li>
          </ul>
          <p className="links"><a href={`mailto:${person.email}`}>{person.email}</a><a href="/cv/">Résumé</a></p>
        </div>
      </section>

      <section className="gone" data-ground="#15110e" aria-labelledby="gone-h">
        <div className="strips">
          {letGo.map((s) => (
            <a key={s.href} href={s.href} className="strip">
              {s.video ? <Loop src={s.video} poster={s.img} label={s.alt} /> : <img src={s.img} alt={s.alt} loading="lazy" style={{ objectPosition: s.at }} />}
              <span className="strip-words"><b>{s.title}</b><span>{s.line}</span></span>
            </a>
          ))}
        </div>
        <h2 id="gone-h">Four things we let go of. Usually on purpose.</h2>
      </section>

      <section className="bhapa" data-ground="#1f150c" aria-labelledby="bhapa-h">
        <div className="bhapa-words">
          <h2 id="bhapa-h">Six hours, four coffees, no reverse gear.</h2>
          <p>The team bailed and the last servo burnt out, so <span className="nb">E-Bhapa</span> got one sensor and a lot of confidence. It’s named after a campus cat who has her own university ID.</p>
          <p>Two years later I read my code properly. I had asked for −255. The motor library heard 1. Flawless logic, backing calmly into a wall.</p>
          <p className="links"><a href="/notes/e-bhapa/">The whole autopsy</a></p>
        </div>
        <Bhapa />
        <figure className="bhapa-real"><img src="/media/e-bhapa/robot-preview.webp" width={901} height={680} alt="E-Bhapa, a small wooden robot with two round ultrasonic eyes and yellow wheels, on a workbench" loading="lazy" /></figure>
        <figure className="bhapa-cat"><img src="/media/e-bhapa/bhapa.webp" width={687} height={916} alt="Bhapa, a ginger and white cat, wearing her university ID card" loading="lazy" /><figcaption className="small">Bhapa. Still the more sophisticated system.</figcaption></figure>
      </section>

      <section className="tv" data-ground="#07130f" aria-labelledby="tv-h">
        <img src="/media/dristy/object.webp" width={960} height={720} alt="A small camera’s view of a laptop, boxed and labelled tvmonitor, 61 percent" loading="lazy" />
        <div className="tv-words">
          <h2 id="tv-h">It’s 61% sure my laptop is a television.</h2>
          <p>Fair enough. This one lives on a chip with 8 MB of memory, so it throws the picture away and only passes on the answer. All 22 bytes of it.</p>
          <p className="links"><a href="/work/dristy/">Meet Dristy</a></p>
        </div>
      </section>

      <section className="boring" data-ground="#0b2620" aria-labelledby="boring-h">
        <Loop src="/media/v1/boring.mp4" poster="/media/v1/boring.webp" label="Underwater, a small yellow and black robot drives steadily past with no cable attached" />
        <div className="boring-words">
          <h2 id="boring-h">The shot I would keep is the boring one.</h2>
          <p>No cable. Nobody steering. It just goes.</p>
        </div>
      </section>
      <section className="us" data-ground="#0b2620" aria-label="Compasless">
        <p className="us-lead">Compasless is Rakibul Islam and me, building robots where anyone can watch.</p>
        <div className="us-two">
          <p><b>Rakibul</b> leads the board and its firmware, the reflexes.</p>
          <p><b>I</b> write what it sees and what it decides.</p>
        </div>
        <p className="us-fact">Five runs of the route out of five on 18 December 2026, by depth, heading and a clock. No camera steering yet. The film is in for SAUVC 2027 and we’re waiting to hear.</p>
        <p className="links"><a href="/notes/arati-water-tests/">Watch the full run</a><a href="https://github.com/Compasless/arati_ws">Read the autonomy code, MIT</a></p>
      </section>

      <Hull />

      <section className="eyes" data-ground="#14121a" aria-labelledby="eyes-h">
        <div className="eyes-words">
          <h2 id="eyes-h">Two eyes, one blink.</h2>
          <p>Durbin is a stereo camera I’m building for robots that move. One pulse fires both shutters. In a twelve-minute bench run, all 86,456 of them landed, in each eye.</p>
          <p className="small">On a bench. It can’t measure depth yet and it hasn’t been near water. <a href="/work/durbin/">Where it stands</a></p>
        </div>
        <Eyes />
      </section>

      <Frozen />

      <section className="scene pad proof" id="proof" data-ground="#121311" aria-labelledby="proof-h">
        <h2 id="proof-h">Hiring? Start here and check my working.</h2>
        <ul>
          {proof.map((p) => (
            <li key={p.claim}><a href={p.href}><span className="proof-claim">{p.claim}</span><span className="proof-kind">{p.kind}</span></a></li>
          ))}
        </ul>
        <p className="links"><a href="/cv/fahim-faisal-cv.pdf">Résumé, PDF</a><a href="/work/">All the work</a><a href="https://github.com/fh1m/fh1m/blob/output/evidence.md">How my GitHub numbers are counted</a></p>
      </section>

      <section className="scene pad reads" data-ground="#121311" aria-labelledby="reads-h">
        <h2 id="reads-h">I write down what broke.</h2>
        <ul>
          {PICKS.map((s) => { const n = noteBySlug(s)!; return <li key={s}><a href={`/notes/${s}/`}><b>{n.title}</b><span>{n.dek}</span></a></li>; })}
        </ul>
        <p className="links"><a href="/notes/">All the notes</a></p>
        <p className="reads-people">Rick Rubin, Anthony Bourdain and George Hotz have never heard of me. I found them online at the right times, and I still work like someone who watched too much of all three.</p>
      </section>
    </>
  );
}
