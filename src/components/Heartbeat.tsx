"use client";
import { useState } from "react";
/** Fahim's own line, as a thing you can check: the lamp only ever knows about the wire. */
export default function Heartbeat() {
  const [off, setOff] = useState(false);
  return (
    <section className="beat" aria-labelledby="beat-h" data-off={off || undefined}>
      <blockquote><h2 id="beat-h">A heartbeat message tells you the wire is fine. It has never once told you the propeller is still attached to the shaft.</h2></blockquote>
      <figure className="beat-rig">
        <svg viewBox="0 0 420 250" aria-hidden="true">
          <path className="beat-cable" pathLength={1} d="M58 128C110 128 104 196 160 196s52-68 100-68" /><path className="beat-pulse" pathLength={1} d="M58 128C110 128 104 196 160 196s52-68 100-68" />
          <rect className="beat-body" x="14" y="94" width="66" height="68" rx="8" /><circle className="beat-well" cx="47" cy="128" r="17" /><circle className="beat-lamp" cx="47" cy="128" r="12" />
          <rect className="beat-body" x="252" y="98" width="72" height="60" rx="8" /><rect className="beat-shaft" x="322" y="123" width="40" height="10" />
          <g className="beat-prop"><g className="beat-spin"><path d="M346 128c-9-22-12-58 5-78 14 18 12 54 5 78Z" /><path d="M356 128c9 22 12 58-5 78-14-18-12-54-5-78Z" /></g><rect x="342" y="116" width="19" height="24" rx="6" /></g>
          <path className="beat-floor" d="M14 236h392" />
        </svg>
        <figcaption><button className="push" type="button" aria-pressed={off} onClick={() => setOff(!off)}><i />{off ? "Put the propeller back" : "Pull the propeller off"}</button><p aria-live="polite">Heartbeat: fine.{off && " Still fine."}</p></figcaption>
      </figure>
      <div className="beat-rules">
        <h3>Things I hold as load-bearing</h3>
        <ul><li>A system I didn’t build, I don’t extend blind. I take it apart until I can explain every piece back in my own words.</li><li>A claim without a method attached is a rumor wearing a lab coat.</li><li>Hardware doesn’t negotiate.</li></ul>
        <p className="soft">Not load-bearing, but close: Uncle Shifu and B99.</p>
      </div>
    </section>
  );
}
