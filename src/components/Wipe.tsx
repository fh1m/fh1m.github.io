"use client";
import { useRef } from "react";
import type { Pic } from "./Media";
/** Two pictures of the same thing, one over the other, and a handle to wipe between them. It is a range input, so keys and touch work. */
export default function Wipe({ a, b, w, h, label }: { a: Pic; b: Pic; w: number; h: number; label: string }) {
  const el = useRef<HTMLElement>(null);
  return (
    <figure className="plate wipe" ref={el} style={{ "--w": `${w}px`, "--r": (w / h).toFixed(3), "--at": 50 } as React.CSSProperties}>
      <div className="glass"><img src={a.src} alt={a.alt} width={w} height={h} loading="lazy" /><img src={b.src} alt={b.alt} width={w} height={h} loading="lazy" /><i aria-hidden="true" />
        <input type="range" min={0} max={100} defaultValue={50} aria-label={label} onChange={(e) => el.current!.style.setProperty("--at", e.target.value)} /></div>
      {a.caption && <figcaption><span>{a.caption}</span><span>{b.caption}</span></figcaption>}
    </figure>
  );
}
