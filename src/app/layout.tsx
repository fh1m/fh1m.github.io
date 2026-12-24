import type { Metadata, Viewport } from "next";
import "@/styles/system.css";
import "@/styles/frame.css";
import "@/styles/picto.css";
import "@/styles/explore.css";
import "@/styles/home.css";
import "@/styles/pages.css";
import "@/styles/think.css";
import "@/styles/hire.css";
import "@/styles/reel.css";
import "@/styles/log.css";
import "@/styles/narrow.css";
import "@/styles/fit.css";
import "@/styles/deep.css";
import "@/styles/play.css";
import "@/styles/wire.css";
import Bar from "@/components/Bar";
import Fx from "@/components/Fx";
import Patrol from "@/components/Patrol";
import Off from "@/components/Off";
import { person } from "@/data/facts";
import { share } from "@/lib/share";
import { toneCss } from "@/data/tone";

const about = "Autonomy engineer in Dhaka. I make robots see, decide and move without anyone holding the remote.", home = share("/", `${person.name}, autonomy engineer`, about);
export const metadata: Metadata = {
  metadataBase: new URL("https://fh1m.me"),
  title: { default: `${person.name}, autonomy engineer`, template: `%s · ${person.name}` },
  description: about, openGraph: home.openGraph, twitter: home.twitter,
  icons: { icon: "/favicon.svg" },
};
export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><style dangerouslySetInnerHTML={{ __html: toneCss }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Bar email={person.email} />
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="foot" id="contact">
          <h2>Got a robot that needs a brain?</h2>
          <a className="foot-mail" href={`mailto:${person.email}`}>{person.email}</a>
          <p className="go"><a href="/hire/">Hire me, or both of us</a><a href="/cv/fahim-faisal-cv.pdf">Résumé</a><a href={person.github}>GitHub</a>{person.linkedin && <a href={person.linkedin}>LinkedIn</a>}<a href="/log/">The log</a><a href="/lessons/">Things I got wrong</a><a href="/now/">What I’m on now</a></p>
          <Off />
          <Patrol />
          <p className="foot-base">{person.fullName}, {person.place}. I love Uncle Shifu.</p>
        </footer>
        <Fx />
      </body>
    </html>
  );
}
