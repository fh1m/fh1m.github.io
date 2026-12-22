"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Mark from "./Mark";
const LINKS = [["/work/", "Work"], ["/notes/", "Notes"], ["/story/", "Story"], ["/cv/", "Résumé"]] as const;
/** Plain anchors on purpose: the browser's own cross-page transitions carry the machine from page to page. */
export default function Bar({ email }: { email: string }) {
  const path = usePathname(), [s, set] = useState({ away: false, lifted: false });
  useEffect(() => {
    let last = scrollY; if (last > 80) set({ away: false, lifted: true });
    const on = () => { const y = scrollY; if (Math.abs(y - last) < 6) return; set({ away: y > last && y > 160, lifted: y > 80 }); last = y; };
    addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on);
  }, []);
  return (
    <nav className="bar" aria-label="Main" data-away={s.away || undefined} data-lifted={s.lifted || undefined}>
      <a className="bar-me" href="/" aria-label="Fahim Faisal, home"><Mark /><span>Fahim Faisal</span></a>
      {LINKS.map(([h, l]) => <a key={h} href={h} aria-current={path?.startsWith(h) ? "page" : undefined}>{l}</a>)}
      <a href={`mailto:${email}`}>Email</a>
    </nav>
  );
}
