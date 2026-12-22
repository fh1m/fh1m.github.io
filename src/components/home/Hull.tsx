"use client";
import { useEffect, useRef, useState } from "react";
import type { HullApi } from "@/machines/hull-scene";
/** A robot you can take hold of. The scene is loaded only when it is nearly on screen; a CAD render stands in until then. */
export default function Hull() {
  const box = useRef<HTMLDivElement>(null), api = useRef<HullApi>(null);
  const [ready, setReady] = useState(false), [ok, setOk] = useState(true);
  const [mode, setMode] = useState<"tuned" | "first" | "cut">("tuned"), [open, setOpen] = useState(false);
  useEffect(() => {
    const el = box.current!; let dead = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      try { const m = await import("@/machines/hull-scene"); if (dead) return; const a = await m.mountHull(el); if (dead) { a.dispose(); return; } api.current = a; setReady(true); }
      catch { setOk(false); }
    }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); api.current?.dispose(); };
  }, []);
  const pick = (m: typeof mode) => { setMode(m); api.current?.mode(m); };
  const LINE = { tuned: "It wants to be level, at the depth it was told. You are a disturbance.", first: "Our first night in the pool. Same robot, one gain too high: it shakes itself.", cut: "Someone pulled the switch. It’s a little heavier than water, so down it goes." };
  return (
    <section className="hull" data-ground="#0b1a1c" aria-labelledby="hull-h">
      <div ref={box} className="hull-stage" data-ready={ready || undefined} role="img" aria-label="A three dimensional model of an early Arati hull holding its depth. Drag it, or use the Push it down button.">
        <img src="/media/arati-docs/arati-iso.webp" alt="" loading="lazy" hidden={ready} />
      </div>
      <div className="hull-top"><h2 id="hull-h">Go on. Grab it.</h2><p>{LINE[mode]}</p></div>
      {ok && <div className="hull-ctl">
        <button className="grip" onClick={() => api.current?.push()} disabled={!ready}>Push it down</button>
        <div className="choice" role="group" aria-label="How is it tuned?">
          <button aria-pressed={mode === "tuned"} onClick={() => pick("tuned")}>Tuned</button>
          <button aria-pressed={mode === "first"} onClick={() => pick("first")}>First night</button>
          <button aria-pressed={mode === "cut"} onClick={() => pick("cut")}>Cut the power</button>
        </div>
        <div className="choice"><button aria-pressed={open} onClick={() => { api.current?.open(!open); setOpen(!open); }}>{open ? "Put it back together" : "Take it apart"}</button></div>
        <p className="small">An early hull from our own CAD, five thrusters. The one that swam has seven. The physics is a small model in your browser, with the first night’s shake exaggerated; <a href="/notes/arati-water-tests/">the real one is written up here</a>.</p>
      </div>}
    </section>
  );
}
