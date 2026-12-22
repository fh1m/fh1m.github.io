import type { Metadata } from "next";
import { projects } from "@/data/elements";
import Roll from "@/components/Roll";
import { isPlot } from "@/lib/format";
export const metadata: Metadata = { title: "Work", description: "Everything Fahim has built or helped build, with who did what and how it was tested.", alternates: { canonical: "/work/" } };

const LEAD = ["arati", "e-bhapa", "mongol-tori", "duburi", "durbin", "dristy", "aerd", "rupsha", "arati-sim", "green-at-depth", "meghdhut", "gimbal", "half-a-second", "trust-issues", "pareidolia", "four-leds", "interview-bottle", "den", "tools"];
/** Where a better photograph than the page's own opening picture exists. */
const PANE: Record<string, string> = { "e-bhapa": "/media/e-bhapa/e-bhapa-upright.webp", duburi: "/media/duburi26/duburi42-pool-portrait.webp", aerd: "/media/v1/engine.webp", arati: "/media/v1/release-tall.webp" };
const rank = (s: string) => { const i = LEAD.indexOf(s); return i < 0 ? 99 : i; };

export default function Work() {
  const list = [...projects].sort((a, b) => rank(a.slug) - rank(b.slug));
  return (
    <div className="page work">
      <header className="page-head"><h1>Everything I’ve taken apart or put together</h1><p>Some worked. Some taught me why they didn’t. Each page says which part was mine and how far it was really tested.</p></header>
      <Roll items={list.map((p) => ({ href: `/work/${p.slug}/`, title: p.title, line: p.line ?? p.summary, when: p.years, img: PANE[p.slug] ?? p.hero, plot: isPlot(PANE[p.slug] ?? p.hero) }))} />
    </div>
  );
}
