import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@/styles/globals.css";
import "@/styles/explore.css";
import { Nav } from "@/components/Nav";
import { person } from "@/data/facts";

export const metadata: Metadata = {
  metadataBase: new URL("https://fh1m.me"),
  title: { default: `${person.fullName}: autonomy and robotics`, template: `%s · ${person.name}` },
  description: "Technical notebook and engineering archive of Muhammad Fahim Faisal: underwater autonomy, perception, estimation, embedded control.",
  openGraph: { type: "website", siteName: person.name, images: ["/og.jpg"] },
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = { themeColor: "#090c0f", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-head">
          <Link className="site-name" href="/">{person.fullName} <span>({person.handle})</span></Link>
          <Nav />
        </header>
        <main id="main">{children}</main>
        <footer className="site-foot">
          <p>{person.fullName}, {person.place}</p>
          <ul>
            <li><a href={`mailto:${person.email}`}>Email</a></li>
            <li><a href={person.github}>GitHub</a></li>
            {person.linkedin && <li><a href={person.linkedin}>LinkedIn</a></li>}
          </ul>
        </footer>
      </body>
    </html>
  );
}
