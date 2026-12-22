"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
const LINKS = [["/work/", "Work"], ["/notes/", "Notes"], ["/story/", "Story"], ["/cv/", "CV"]] as const;
/** Plain anchors on purpose: the browser's own cross-page view transitions do the rest. */
export default function Bar({ email }: { email: string }) {
  const path = usePathname();
  const [s, set] = useState({ away: false, lifted: false });
  useEffect(() => {
    let last = scrollY; if (last > 240) set({ away: false, lifted: true }); // arrived by #link
    const on = () => { const y = scrollY; if (Math.abs(y - last) < 6) return; set({ away: y > last && y > 240, lifted: y > 240 }); last = y; };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <nav className="bar" aria-label="Main" data-away={s.away || undefined} data-lifted={s.lifted || undefined}>
      <a className="me" href="/">Fahim Faisal</a>
      {LINKS.map(([h, l]) => <a key={h} href={h} aria-current={path?.startsWith(h) ? "page" : undefined}>{l}</a>)}
      <a href={`mailto:${email}`}>Email</a>
    </nav>
  );
}
