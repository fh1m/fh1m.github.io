"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Nav } from "./Nav";
import { ThemeToggle } from "./fx/ThemeToggle";

export function Header({ email }: { email: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const on = () => ref.current?.classList.toggle("scrolled", scrollY > 8);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className="site-head" ref={ref}>
      <div className="wrap">
        <Link className="site-name" href="/" aria-label="Muhammad Fahim Faisal, home">
          <span className="mark" aria-hidden="true" />
          <span>Fahim Faisal</span>
        </Link>
        <div className="head-right">
          <Nav />
          <ThemeToggle />
          <a className="btn-ink" href={`mailto:${email}`}>Contact</a>
        </div>
      </div>
      <span className="progress" aria-hidden="true" />
    </header>
  );
}
