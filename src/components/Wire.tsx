"use client";
import { useRef, useState, type CSSProperties } from "react";
/** The films that were cut to their own score. Bars are cut off in the files and captions sit on the page's own black, so they have no frame. Nothing loads until somebody presses play. */
const FILMS = {
  "the-wire": { title: "The wire", size: [1920, 932], label: "The wire. A cable is pulled out of a robot, and it swims by itself. Music, no talking.", says: "One wire, and then no wire. It’s a minute long, and better with the sound on.", fine: "18 December 2026, two phones. Nothing’s sped up. The colours are tuned, and the music’s made of sums by a program: no samples.", href: "/notes/arati-water-tests/", link: "What happened that night" },
  "taken-apart": { title: "Taken apart", size: [1920, 1080], label: "Taken apart. The next Arati, drawn from its real CAD, bursts into 53 pieces and goes back together. Then the one before it swims. Music, no talking.", says: "53 pieces, one of them with two names on it. Forty seconds, and it goes with the sound.", fine: "The real CAD of 22 December 2026, led by Rakibul Islam. The colours are ours. The swim at the end is the hull before this one.", href: "https://compasless.github.io/", link: "More of it, at Compasless" },
  "the-log": { title: "The same thing, from inside", size: [1920, 1080], label: "A flight through 3,224 commits. Each one is a point of light, placed by its day and its hour, in its project’s colour. Real messages pass by. Then all of them settle into one picture. Music, no talking.", says: "All 3,224, in order, in under a minute. Every high note is a commit as you reach it, and its pitch is the time of day.", fine: "The order, the hours and the messages are real. The quiet years are squeezed and the busy months stretched, or you’d be here till Thursday. A program plays the list: no samples.", href: "https://github.com/fh1m", link: "Where they all are" },
  "sure": { title: "I was sure", size: [1920, 1080], label: "I was sure. Things Fahim believed appear one at a time, and each gets a line through it on the drum. Faster and faster, until all 53 are on one wall. Then: I was sure, crossed out. I checked. Music, no talking.", says: "53 of them in 53 seconds. That’s a coincidence, and I checked. Turn the sound on, because the lines go through on the drum.", fine: "Every mistake’s from this site, word for word. The music’s made of sums by a program: no samples.", href: "https://github.com/fh1m/fh1m.github.io/tree/main/films/sure", link: "How it’s made" },
} as const;
export default function Wire({ id = "film", heading = true, film = "the-wire", says }: { id?: string; heading?: boolean; film?: keyof typeof FILMS; says?: string }) {
  const v = useRef<HTMLVideoElement>(null), [on, setOn] = useState(false), [ended, setEnded] = useState(false), f = FILMS[film];
  const play = () => { const el = v.current!; el.controls = true; if (ended) el.currentTime = 0; setEnded(false); setOn(true); el.focus({ preventScroll: true }); void el.play().catch(() => {}); };
  return (
    <section className="solo-film" id={id} aria-label={`A film: ${f.title}`} data-on={on && !ended ? "" : undefined}>
      <div className="solo-view" style={{ "--shape": f.size[0] / f.size[1] } as CSSProperties}>
        <video ref={v} playsInline preload="none" poster={`/media/reel/${film}.webp`} width={f.size[0]} height={f.size[1]} aria-label={f.label} onEnded={() => { setEnded(true); v.current!.controls = false; }}>
          <source src={`/media/reel/${film}-small.mp4`} type="video/mp4" media="(max-width: 56rem)" /><source src={`/media/reel/${film}.mp4`} type="video/mp4" />
        </video>
        {(!on || ended) && <button type="button" className="solo-play" onClick={play}><span aria-hidden="true" /><b>{ended ? "Again" : "Play"}</b></button>}
      </div>
      <div className="solo-words">
        {heading ? <h2>{f.title}</h2> : null}
        <p>{says ?? f.says}</p>
        <p className="solo-fine">{f.fine} <a href={f.href}>{f.link}</a></p>
      </div>
    </section>
  );
}
