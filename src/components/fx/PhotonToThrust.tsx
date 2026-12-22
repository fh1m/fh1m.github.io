"use client";
/*
 * An explorable of the idea behind "The frame-age problem": the camera runs at
 * its own clock, the detector at a slower one, the board at 500 Hz. What sits
 * between them decides how old the world is when the vehicle acts on it.
 * Illustrative model (stated in the caption), not a measurement.
 */
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type Mode = "queue" | "mailbox";
const CAM_MS = 1000 / 60, DET_MS = 50, QCAP = 4;
const STAGES = [
  { x: 0.06, label: "Camera", sub: "60 fps" },
  { x: 0.24, label: "Buffer", sub: "" },
  { x: 0.42, label: "Detector", sub: "50 ms a frame" },
  { x: 0.6, label: "Mission", sub: "ROS 2 on the Pi" },
  { x: 0.76, label: "MAVLink", sub: "the boundary" },
  { x: 0.92, label: "Board", sub: "500 Hz loop" },
];
const ageColour = (a: number) => (a < 80 ? "#1650d0" : a < 160 ? "#0f7468" : a < 240 ? "#b07400" : "#c2410c");

export function PhotonToThrust() {
  const [mode, setMode] = useState<Mode>("mailbox");
  const [age, setAge] = useState<number | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const root = useRef<HTMLElement>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".p2t-stage", { y: 24, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out" });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const c = canvas.current; if (!c) return;
    const g = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    // Logic runs in simulated milliseconds; drawing is derived from it.
    type F = { born: number; y: number; state: "buf" | "det" | "done" | "drop"; at: number };
    let t = 0, last = performance.now(), nextCam = 0, busyUntil = 0, raf = 0, visible = true, mode = modeRef.current;
    let frames: F[] = [], buf: F[] = [], inDet: F | null = null;
    const ages: number[] = [];
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);
    const step = (to: number) => {
      while (true) {
        const tCam = nextCam, tDet = inDet ? busyUntil : Infinity;
        const tn = Math.min(tCam, tDet);
        if (tn > to) break;
        t = tn;
        if (tDet <= tCam && inDet) {
          inDet.state = "done"; inDet.at = t; ages.push(t - inDet.born); if (ages.length > 12) ages.shift();
          inDet = null;
        } else {
          const f: F = { born: t, y: (Math.random() - 0.5) * 16, state: "buf", at: t };
          frames.push(f);
          if (modeRef.current === "mailbox") { buf.forEach((b) => { b.state = "drop"; b.at = t; }); buf = [f]; }
          else if (buf.length < QCAP) buf.push(f);
          else { f.state = "drop"; f.at = t; }
          nextCam += CAM_MS;
        }
        if (!inDet && buf.length) { inDet = buf.shift()!; inDet.state = "det"; inDet.at = t; busyUntil = t + DET_MS; }
      }
      t = to;
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(50, now - last); last = now;
      if (!visible) return;
      if (mode !== modeRef.current) { mode = modeRef.current; ages.length = 0; if (mode === "mailbox" && buf.length > 1) { buf.slice(0, -1).forEach((b) => { b.state = "drop"; b.at = t; }); buf = buf.slice(-1); } }
      step(t + (reduce ? 0 : dt * 0.3));
      const W = c.clientWidth, H = c.clientHeight, dpr = Math.min(2, devicePixelRatio);
      if (c.width !== Math.round(W * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      const sx = (i: number) => STAGES[i].x * W, mid = H * 0.55;
      g.strokeStyle = css("--line-2"); g.lineWidth = 1;
      g.beginPath(); g.moveTo(sx(0), mid); g.lineTo(sx(5), mid); g.stroke();
      STAGES.forEach((s, i) => { g.beginPath(); g.arc(sx(i), mid, i === 5 ? 15 : 10, 0, Math.PI * 2); g.fillStyle = css("--card"); g.fill(); g.strokeStyle = i === 4 ? css("--estimate") : css("--ink-3"); g.stroke(); });
      const pr = ((now * (reduce ? 0 : 1)) % 400) / 400;
      g.globalAlpha = 0.6 * (1 - pr); g.beginPath(); g.arc(sx(5), mid, 15 + pr * 24, 0, Math.PI * 2); g.strokeStyle = css("--water"); g.stroke(); g.globalAlpha = 1;
      const ease = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);
      frames = frames.filter((f) => !((f.state === "drop" || f.state === "done") && t - f.at > 260));
      for (const f of frames) {
        let x = 0, y = mid + f.y, r = 4, a = 1;
        if (f.state === "buf") { const k = ease((t - f.born) / 40); const qi = buf.indexOf(f); x = sx(0) + (sx(1) - 22 - (modeRef.current === "queue" ? qi * 12 : 0) - sx(0)) * k; y = mid - 26 + f.y * 0.3; }
        else if (f.state === "det") { const k = ease((t - f.at) / 25); x = sx(1) + (sx(2) - sx(1)) * k; y = mid; r = 6; }
        else if (f.state === "done") { const k = ease((t - f.at) / 200); x = sx(2) + (sx(5) - sx(2)) * k; y = mid; a = 1 - Math.max(0, (t - f.at - 180) / 80); }
        else { const k = (t - f.at) / 260; x = sx(1) - 22; y = mid - 26 + k * 60; a = 1 - k; }
        g.globalAlpha = Math.max(0, a);
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
        g.fillStyle = f.state === "drop" ? css("--ink-4") : ageColour((f.state === "done" ? f.at : t) - f.born); g.fill();
      }
      g.globalAlpha = 1;
      if (ages.length) setAge(Math.round(ages.reduce((p, q) => p + q, 0) / ages.length));
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  return (
    <figure className="p2t" ref={root}>
      <div className="p2t-top">
        <div role="group" aria-label="Buffer policy" className="p2t-modes">
          {(["queue", "mailbox"] as Mode[]).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
              {m === "queue" ? "A queue of four" : "A mailbox of one"}
            </button>
          ))}
        </div>
        <p className="p2t-read" aria-live="polite">
          <span className="label">age at decision</span>
          <b style={{ color: age == null ? undefined : ageColour(age) }}>{age == null ? "…" : `${age} ms`}</b>
        </p>
      </div>
      <canvas ref={canvas} className="p2t-canvas" aria-hidden="true" />
      <ol className="p2t-stages">
        {STAGES.map((s, i) => (
          <li key={s.label} className="p2t-stage" style={{ left: `${s.x * 100}%` }}>
            <b>{s.label}</b><span>{i === 1 ? (mode === "queue" ? "keeps the oldest 4" : "keeps the newest 1") : s.sub}</span>
          </li>
        ))}
      </ol>
      <figcaption>
        <span className="tier" data-t="sim">model</span> Frames are born blue and turn amber, then red, as they age. With a queue the detector always works on the past; with a mailbox it works on the newest frame and the rest are dropped. The board keeps its own 500 Hz clock and never waits for vision. Illustrative timing, slowed down; the recorded camera-path result (a plain read after a 400 ms stall: 396.1 ms old) is in <a href="/notes/the-frame-age-problem/">The frame-age problem</a>.
      </figcaption>
    </figure>
  );
}
