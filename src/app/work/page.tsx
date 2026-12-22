import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/elements";
import { mediaSize } from "@/lib/media-size";
import { codeFor, DOMAIN, tierFor } from "@/lib/codes";

export const metadata: Metadata = { title: "Work", alternates: { canonical: "/work/" } };

const GROUPS = [
  { id: "water", title: "Underwater", dek: "Autonomous underwater vehicles, their simulators, and old vision code re-graded in water." },
  { id: "air", title: "Flight and rockets", dek: "Guidance, trajectory and a gimbal that holds a rocket upright." },
  { id: "earth", title: "Ground robots", dek: "Rovers and small robots, real and simulated." },
  { id: "fire", title: "Silicon", dek: "Firmware, vision on small chips, and the tools I work in." },
];

export default function Work() {
  return (
    <div className="wrap work-index">
      <header className="sec-head work-head">
        <p className="sec-tag"><b>{String(projects.length).padStart(2, "0")}</b> Projects</p>
        <h1>Work. <span className="tone">Each sheet says which part was mine, which was the team&apos;s, and what the evidence covers.</span></h1>
      </header>
      {GROUPS.map((g, gi) => {
        const list = projects.filter((p) => p.element === g.id);
        return (
          <section key={g.id} className="work-group" aria-labelledby={`g-${g.id}`} data-domain={DOMAIN[g.id].key}>
            <div className="work-group-head" data-reveal>
              <p className="lbl"><b className="lbl-sig">0{gi + 1}</b> · {DOMAIN[g.id].label}</p>
              <h2 id={`g-${g.id}`}>{g.title}</h2>
              <p>{g.dek}</p>
            </div>
            <ul className="cards">
              {list.map((p, i) => {
                const s = p.hero ? mediaSize(p.hero) : undefined;
                return (
                  <li key={p.slug} data-reveal data-delay={String((i % 3) * 70)}>
                    <Link href={`/work/${p.slug}/`} className="card">
                      <div className="card-img fig-frame">
                        <span className="mk" aria-hidden="true" />
                        {p.hero ? <img src={p.hero} alt={p.heroAlt ?? ""} width={s?.width} height={s?.height} loading="lazy" decoding="async" /> : <div className="card-blank lbl">No image · {p.private ? "private" : "text only"}</div>}
                      </div>
                      <p className="plat-code"><b>{codeFor(p, projects)}</b><span className="tier" data-t={tierFor(p.status)}>{p.status}</span></p>
                      <h3>{p.title}</h3>
                      <p className="card-line">{p.line ?? p.summary}</p>
                      <p className="card-meta"><span>{p.years}</span><span>{p.role}</span></p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
