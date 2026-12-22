import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@/styles/globals.css";
import "@/styles/home.css";
import "@/styles/explore.css";
import { Header } from "@/components/Header";
import { SonarField } from "@/components/fx/SonarField";
import { Motion } from "@/components/fx/Motion";
import { themeScript } from "@/components/fx/ThemeToggle";
import { person } from "@/data/facts";

export const metadata: Metadata = {
  metadataBase: new URL("https://fh1m.me"),
  title: { default: `${person.fullName}: autonomy and robotics`, template: `%s · ${person.name}` },
  description: "Engineering record of Muhammad Fahim Faisal: underwater autonomy, perception, estimation and embedded control, with the evidence for every claim.",
  openGraph: { type: "website", siteName: person.name, images: ["/og.jpg"] },
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f7f7f4" }, { media: "(prefers-color-scheme: dark)", color: "#0b0c0d" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SonarField />
        <Header email={person.email} />
        <main id="main">{children}</main>
        <footer className="site-foot" id="contact">
          <div className="wrap foot-grid">
            <div>
              <p className="sec-tag"><b>08</b> Contact</p>
              <h2 style={{ marginTop: 24 }}>Building something that has to work underwater? <span className="tone">Write to me.</span></h2>
              <p>I answer email. Code, data and the measurements behind this site are public; ask for anything that isn&apos;t.</p>
            </div>
            <ul className="foot-links">
              <li><a href={`mailto:${person.email}`}><span className="lbl">Email</span><span>{person.email}</span><span className="arrow">↗</span></a></li>
              <li><a href={person.github}><span className="lbl">GitHub</span><span>github.com/{person.handle}</span><span className="arrow">↗</span></a></li>
              {person.linkedin && <li><a href={person.linkedin}><span className="lbl">LinkedIn</span><span>Fahim Faisal</span><span className="arrow">↗</span></a></li>}
              <li><a href="https://github.com/Compasless"><span className="lbl">Team</span><span>Compasless</span><span className="arrow">↗</span></a></li>
              <li><Link href="/cv/"><span className="lbl">CV</span><span>One page, PDF</span><span className="arrow">↓</span></Link></li>
            </ul>
          </div>
          <div className="wrap foot-base">
            <span>{person.fullName} · {person.place}</span>
            <span>Every claim links to its evidence or says it has none.</span>
          </div>
        </footer>
        <Motion />
      </body>
    </html>
  );
}
