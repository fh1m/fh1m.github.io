import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import "@/styles/explore.css";
import "@/styles/home.css";
import "@/styles/pages.css";
import "@/styles/phone.css";
import Bar from "@/components/Bar";
import Ground from "@/components/Ground";
import { person } from "@/data/facts";

const about = "Fahim Faisal is an autonomy engineer in Dhaka. He builds the perception, control and firmware for robots that have to work after everyone lets go of them.";
export const metadata: Metadata = {
  metadataBase: new URL("https://fh1m.me"),
  title: { default: `${person.name}, autonomy engineer`, template: `%s · ${person.name}` },
  description: about,
  openGraph: { type: "website", siteName: person.name, description: about, images: ["/og.jpg"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "./" },
};
export const viewport: Viewport = { themeColor: "#11130f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="preload" href="/fonts/zed-sans-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Bar email={person.email} />
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="foot" id="contact">
          <h2>Got a machine nobody should have to babysit?</h2>
          <div className="links mail">
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <a href="/cv/fahim-faisal-cv.pdf">Résumé, PDF</a>
            <a href={person.github}>GitHub</a>
            {person.linkedin && <a href={person.linkedin}>LinkedIn</a>}
          </div>
          <div className="foot-base">
            <span>{person.fullName}. {person.place}.</span>
            <span><a href="/lessons/">Things I got wrong</a>, <a href="/now/">what I’m on now</a>, and I love Uncle Shifu.</span>
          </div>
        </footer>
        <Ground />
      </body>
    </html>
  );
}
