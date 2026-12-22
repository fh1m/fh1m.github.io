import type { Metadata } from "next";
import { projects } from "@/data/elements";
import Index from "@/components/Index";
import { bangla } from "@/data/bangla";
export const metadata: Metadata = { title: "Work", description: "Everything Fahim has built or helped build, with who did what and how it was tested.", alternates: { canonical: "/work/" } };

const LEAD = ["arati", "e-bhapa", "mongol-tori", "duburi", "durbin", "dristy", "aerd", "rupsha", "arati-sim", "green-at-depth", "meghdhut", "gimbal", "half-a-second", "trust-issues", "pareidolia", "four-leds", "interview-bottle", "den", "tools"];
const SHORT: Record<string, string> = { aerd: "Experimental rockets", duburi: "Duburi", gimbal: "Thrust-vector gimbal", "mongol-tori": "Typing arm" };
const rank = (s: string) => { const i = LEAD.indexOf(s); return i < 0 ? 99 : i; };

export default function Work() {
  const list = [...projects].sort((a, b) => rank(a.slug) - rank(b.slug));
  return (
    <div className="page">
      <header className="page-head"><h1>Work</h1><p>Robots that swim, drive and type. Rockets. The tools I built to get them there. Every page says which part was mine and how it was tested.</p></header>
      <Index rows={list.map((p) => ({ href: `/work/${p.slug}/`, title: SHORT[p.slug] ?? p.title, line: p.line ?? p.summary, meta: `${p.years.replace(/\s*→\s*$/, " to now").replace(/\s*[→–]\s*/, " to ")}. ${p.role[0].toUpperCase()}${p.role.slice(1)}.`, tag: p.status.replace(" · ", ", "), picto: p.slug, bn: bangla[p.slug]?.[0] }))} />
    </div>
  );
}
