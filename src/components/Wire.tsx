"use client";
import { useRef, useState } from "react";
/** "The wire": a minute from the pool, cut to its own score. Its bars are cut off in the file, and its captions sit on the page's own black, so it has no frame. Nothing loads until somebody presses play. */
export default function Wire({ id = "film", heading = true }: { id?: string; heading?: boolean }) {
  const v = useRef<HTMLVideoElement>(null), [on, setOn] = useState(false), [ended, setEnded] = useState(false);
  const play = () => { const el = v.current!; el.controls = true; if (ended) el.currentTime = 0; setEnded(false); setOn(true); el.focus({ preventScroll: true }); void el.play().catch(() => {}); };
  return (
    <section className="solo-film" id={id} aria-label="A film: The wire" data-on={on && !ended ? "" : undefined}>
      <div className="solo-view">
        <video ref={v} playsInline preload="none" poster="/media/reel/the-wire.webp" width={1920} height={932} aria-label="The wire. A cable is pulled out of a robot, and it swims by itself. Music, no talking." onEnded={() => { setEnded(true); v.current!.controls = false; }}>
          <source src="/media/reel/the-wire-small.mp4" type="video/mp4" media="(max-width: 56rem)" /><source src="/media/reel/the-wire.mp4" type="video/mp4" />
        </video>
        {(!on || ended) && <button type="button" className="solo-play" onClick={play}><span aria-hidden="true" /><b>{ended ? "Again" : "Play"}</b></button>}
      </div>
      <div className="solo-words">
        {heading ? <h2>The wire</h2> : null}
        <p>One wire, and then no wire. It’s a minute long, and better with the sound on.</p>
        <p className="solo-fine">18 December 2026, two phones. Nothing’s sped up. The colours are tuned, and the music’s made of sums by a program: no samples. <a href="/notes/arati-water-tests/">What happened that night</a></p>
      </div>
    </section>
  );
}
