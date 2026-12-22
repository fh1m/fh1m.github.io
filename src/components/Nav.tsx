"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/work/", label: "Work" },
  { href: "/notes/", label: "Notes" },
  { href: "/story/", label: "Story" },
  { href: "/now/", label: "Now" },
  { href: "/cv/", label: "CV" },
];

export function Nav() {
  const path = usePathname() ?? "/";
  return (
    <nav className="site-nav" aria-label="Site">
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} aria-current={path.startsWith(l.href.slice(0, -1)) ? "page" : undefined}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
