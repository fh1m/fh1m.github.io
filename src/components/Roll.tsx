"use client";
import { useEffect, useRef, useState } from "react";
export interface RollItem { href: string; title: string; line: string; when: string; img?: string; plot?: boolean; group?: string }
/** The index used for work and notes: names on the right, one large picture on the left that belongs to whichever name you are on. */
export default function Roll({ items }: { items: RollItem[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(Math.max(0, items.findIndex((i) => i.img)));
  const hover = useRef(false);
  useEffect(() => {
    const lis = [...ref.current!.querySelectorAll<HTMLElement>("li")];
    const io = new IntersectionObserver((es) => { if (hover.current) return; for (const e of es) if (e.isIntersecting) { const i = lis.indexOf(e.target as HTMLElement); if (items[i].img) setAt(i); } }, { rootMargin: "-42% 0px -56% 0px" });
    lis.forEach((l) => io.observe(l));
    const free = () => { hover.current = false; }; addEventListener("scroll", free, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", free); };
  }, [items]);
  const show = (i: number) => { if (items[i].img) { hover.current = true; setAt(i); } };
  // Keep the neighbours loaded so the picture is there when you arrive; leave the rest alone.
  const near = (i: number) => Math.abs(i - at) < 4;
  return (
    <div className="roll">
      <div className="roll-pane" aria-hidden="true">{items.map((it, i) => it.img && near(i) && <img key={it.href} src={it.img} alt="" data-on={i === at || undefined} data-plot={it.plot || undefined} />)}</div>
      <ul ref={ref}>
        {items.map((it, i) => (
          <li key={it.href} data-on={i === at || undefined}>
            {it.group && <h2>{it.group}</h2>}
            <a href={it.href} onPointerEnter={(e) => e.pointerType === "mouse" && show(i)} onFocus={() => show(i)}>
              {it.img && <img className="roll-own" src={it.img} alt="" loading="lazy" data-plot={it.plot || undefined} />}
              <span className="roll-name">{it.title}</span><span className="roll-line">{it.line}</span><span className="roll-when">{it.when}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
