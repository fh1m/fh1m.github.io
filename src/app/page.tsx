import Link from "next/link";
import { aratiWater, results } from "@/data/facts";
import { allNotes } from "@/lib/notes";
import { formatDate } from "@/lib/format";
import { mediaSize } from "@/lib/media-size";
import { HeroFilm } from "@/components/fx/HeroFilm";
import { HullHero } from "@/components/fx/HullHero";
import { PhotonToThrust } from "@/components/fx/PhotonToThrust";
import { Soundings } from "@/components/Soundings";
import { LogLines } from "@/components/LogLines";
import { Lightbox } from "@/components/Lightbox";
import github from "@/data/github.json";

/* Every number below is copied from facts.ts, a score sheet or the GitHub snapshot; its condition sits next to it. */
const STATS: [string, string, string][] = [
  ["8th", "of 58 at RoboSub, 2025 and 2026", "team"],
  [`${aratiWater.routeRuns}/${aratiWater.routeRuns}`, "untethered route runs, Arati", "water"],
  [github.commitsLastYear.toLocaleString("en-US"), "public commits, last 12 months", "measured"],
];

type Plat = { code: string; domain: "water" | "air" | "ground" | "silicon"; slug: string; title: string; sub: string; img: string; alt: string; cap: string; tier: string; desc: string; spec: [string, string][]; outcome: [string, string]; warn?: boolean };
const PLATS: Plat[] = [
  {
    code: "AUV-01", domain: "water", slug: "arati", title: "Arati — an autonomy stack for AUVs", sub: "Author · Team Compasless with Rakibul Islam · 2026 →",
    img: "/media/arati-docs/pool-glide.webp", alt: "Arati gliding underwater in the pool", cap: "Arati underwater, pool test, December 2026.", tier: "water",
    desc: "ROS 2 on a Raspberry Pi and a Hailo-8 decides what the vehicle should do; Rakibul Islam's SROT board runs Hengla at 500 Hz and decides how. I wrote the autonomy, the mission language and the host side of the MAVLink boundary, and contributed depth, turn and position-hold control to Hengla.",
    spec: [["Mine", "ROS 2 autonomy, mission DSL, flow and hold logic"], ["Shared", "Hengla control commits; SROT led by Rakibul Islam"], ["Water", "14, 15 and 18 Dec 2026; 31.9 s untethered video run"], ["Not yet", "Perception, localization and position hold in water"]],
    outcome: ["Verified", "Five untethered runs of the SAUVC 2027 video route, five completed (18 Dec 2026). The control path is proven in water; the vision loop is not."],
  },
  {
    code: "AUV-T", domain: "water", slug: "duburi", title: "BRACU Duburi — RoboSub", sub: "Junior vision member → AI & MV lead → engineering lead · Sep 2023 – Aug 2026",
    img: "/media/duburi26/team-flag.webp", alt: "BRACU Duburi at RoboSub with the flag of Bangladesh", cap: "BRACU Duburi at RoboSub. Team photograph.", tier: "team",
    desc: "Three RoboSub campaigns with the team: I rebuilt the vision stack on modern detectors with a custom dataset pipeline, deployed it on the vehicle's edge hardware, led the vision sub-team in 2025 and engineering in 2026. The results are the team's.",
    spec: [["2026", "8th of 58 · best round 6,234 · engineering lead"], ["2025", "8th of 58 · Entrepreneurship award · vision lead"], ["Vehicles", "Duburi 4.5 and Dubomini 2.0, shared ROS 2 stack"], ["Detector", "YOLO26 on a Jetson Orin Nano"]],
    outcome: ["Team result", "8th of 58 teams at RoboSub, two years running (RoboNation score sheets)."],
  },
  {
    code: "CAM-01", domain: "silicon", slug: "dristy", title: "Dristy — a camera that answers with a number", sub: "Author · 2026 · paused",
    img: "/media/dristy/object.webp", alt: "On-device detection on the K210 camera's own LCD", cap: "On-device detection on the K210's LCD. Bench.", tier: "bench",
    desc: "Open firmware for a Kendryte K210 camera: instead of streaming video to a computer, it detects on the chip and sends the robot a number. Eight MiB of SRAM, every buffer placed by hand.",
    spec: [["Chip", "Kendryte K210 · PLL1 400 MHz · 8 MiB SRAM"], ["Pipeline", "Light → frame → detector → a number on the wire"], ["Evidence", "Bench frames from the device's own screen"], ["Status", "Paused, September 2026"]],
    outcome: ["Bench only", "Runs on the desk with real frames. Not mounted on a vehicle yet."], warn: true,
  },
  {
    code: "ARM-01", domain: "ground", slug: "mongol-tori", title: "A rover arm that types — BRACU Mongol-Tori", sub: "Autonomous sub-team contributor · Dec 2024 – May 2025",
    img: "/media/lab/keyboard-detail.webp", alt: "Detected keyboard keys and the typing tip of the arm", cap: "Key detection and the arm's threaded tip.", tier: "team",
    desc: "Inverse kinematics for a two-joint arm that types on a keyboard, a small vision unit to align it, custom OCR to tell keys apart, and the dataset pipeline for URC 2025.",
    spec: [["Mine", "IK, vision unit, OCR, dataset pipeline, test GUI"], ["Team", "BRACU Mongol-Tori rover"], ["Event", "University Rover Challenge 2025"]],
    outcome: ["Team result", "Global top 10 at URC 2025, as reported by BRAC University."],
  },
  {
    code: "AIR-01", domain: "air", slug: "aerd", title: "Rockets — AERD and a thrust-vector gimbal", sub: "A&GNC, trajectory, parachute · 2023 – 2025",
    img: "/media/aerd/cover.webp", alt: "The AERD team outdoors with a balloon", cap: "The AERD team. Team photograph.", tier: "team",
    desc: "Guidance, navigation and trajectory work for an amateur rocketry team, trajectory prediction with RocketPy against flight data, and a two-axis PID gimbal for BRACU Rocketry at the LASSET lab.",
    spec: [["Mine", "A&GNC, RocketPy trajectory, gimbal PID and GUI"], ["Team", "AERD; BRACU Rocketry, LASSET"], ["Flight computer", "V1 for a monocopter UAV"]],
    outcome: ["Team milestone", "The team's hybrid engine static test was reported by The Daily Star."],
  },
];

const THEMES: [string, string, string][] = [
  ["Freshness beats throughput.", "the-frame-age-problem", "A correct detection from the wrong moment steers the vehicle wrong."],
  ["Correct code is not reachable code.", "a-capability-is-only-real", "If no launch path reaches it, it does not exist."],
  ["A failed check can outrank a result.", "the-canary-that-was-already-dead", "The check that never ran said everything was fine."],
  ["Cheap sensors need expensive doubt.", "what-thirty-minutes-of-sitting-still-taught-us", "Thirty minutes of a still IMU, and what it drifted into."],
  ["Boundaries are contracts.", "the-sign-flip-at-the-mavlink-boundary", "One sign at the MAVLink edge sent a simulated hull to +20 m."],
  ["Truth has a timestamp.", "scoring-an-estimator-against-a-truth-that-did-not-exist", "Scoring an estimator before its ground truth existed."],
  ["Water eats radio.", "why-radar-doesnt-work-underwater", "Why the 2.4 GHz kill link died 15 cm down."],
  ["Control and perception keep different clocks.", "the-engine-room", "500 Hz on the board; perception at its own pace."],
];

const PRESS: [string, string, string, string][] = [
  ["/media/press/tbs-robosub-2026.webp", "The Business Standard", "BRACU Duburi qualifies two underwater vehicles for the RoboSub 2026 semi-finals", "https://www.tbsnews.net/economy/corporates/bracu-duburi-qualifies-two-underwater-vehicles-robosub-2026-semi-finals-1467436"],
  ["/media/press/tbs-robosub-2025.webp", "The Business Standard", "BRACU Duburi qualifies directly for the RoboSub 2025 semi-final", "https://www.tbsnews.net/graduates/bracu-duburi-qualifies-directly-robosub-2025-semi-final-1202131"],
  ["/media/press/bracuexpress-robotics.webp", "BRACU Express", "BRACU Duburi's innovation elevates Bangladesh in robotics", "https://bracuexpress.com/bracu-duburis-innovation-elevates-bangladesh-in-robotics/"],
  ["/media/press/dailystar-hybrid-rocket.webp", "The Daily Star", "First hybrid rocket engine of Bangladesh tested successfully (AERD)", "https://www.thedailystar.net/campus/news/first-hybrid-rocket-engine-bangladesh-tested-successfully-3418016"],
];

const MOMENTS: [string, string, string][] = [
  ["/media/duburi26/tent-brief.webp", "Briefing in the RoboSub tent.", "team"],
  ["/media/arati-docs/pool-top.webp", "Arati from above.", "water"],
  ["/media/archive/perception-preview-03.webp", "Feature matching in the lab, before water.", "bench"],
  ["/media/arati-docs/robosub-octagon.webp", "Duburi in the RoboSub octagon.", "team"],
  ["/media/archive/fahim-at-work.webp", "At work in the Duburi team area.", "team"],
  ["/media/dristy/motion.webp", "Dristy's motion detector on its own screen.", "bench"],
  ["/media/duburi26/tent-laptops.webp", "The pit, under a tent.", "team"],
  ["/media/arati-docs/pool-dual-auvs.webp", "Two vehicles in the pool.", "team"],
  ["/media/archive/perception-preview-08.webp", "Depth and pose readout, lab test.", "bench"],
  ["/media/duburi26/dubomini-render.webp", "Dubomini 2.0, CAD render.", "cad"],
  ["/media/arati/sim-gate-course.webp", "Arati Sim: the gate course.", "sim"],
  ["/media/archive/engine-test.webp", "AERD hybrid engine static test.", "team"],
  ["/media/arati-docs/robosub-deploy.webp", "Deploying at RoboSub.", "team"],
  ["/media/archive/reference-guidance.webp", "XFeat, YOLO, flow and IMU on one screen.", "bench"],
  ["/media/den/den-layout.webp", "The Den: two machines, five panels.", "bench"],
  ["/media/archive/gate-no-detection-2025.webp", "2025: the gate the detector did not see.", "fail"],
];

function Img({ src, alt, ...rest }: { src: string; alt: string } & React.ImgHTMLAttributes<HTMLImageElement>) {
  const s = mediaSize(src);
  return <img src={src} alt={alt} width={s?.width} height={s?.height} loading="lazy" decoding="async" {...rest} />;
}

export default function Home() {
  const notes = allNotes().slice(0, 6);
  const count = allNotes().length;
  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-h">
        <div className="hero-copy">
          <p className="hero-eyebrow lbl" data-reveal><i aria-hidden="true" /> Autonomy engineer · Dhaka · Team Compasless</p>
          <h1 id="hero-h" data-reveal data-delay="60">Muhammad Fahim <span className="tone">Faisal</span></h1>
          <p className="hero-lede" data-reveal data-delay="140">I build autonomy for underwater vehicles, from the camera frame to the thruster command.</p>
          <p className="hero-body" data-reveal data-delay="200">Perception, estimation, control and the boundaries between them. I keep a public record of what worked, what the water proved wrong, and who built which part.</p>
          <dl className="hero-stats" data-reveal data-delay="260">
            {STATS.map(([n, l, t]) => (
              <div key={l}><dt>{n}</dt><dd><span className="tier" data-t={t}>{t}</span>{l}</dd></div>
            ))}
          </dl>
          <div className="hero-cta" data-reveal data-delay="320">
            <a className="btn btn-hi" href="#film">See Arati swim <span className="arrow">↓</span></a>
            <Link className="btn" href="/notes/">The notebook</Link>
            <Link className="btn-txt" href="/cv/">CV <span className="arrow">↓</span></Link>
          </div>
        </div>
        <div className="hero-viz" data-reveal data-delay="200"><HullHero /></div>
      </section>

      <section className="wrap" aria-label="At a glance">
        <dl className="tblock" data-reveal>
          <div><dt>Now</dt><dd>Arati: the downward camera and position hold, next in water</dd></div>
          <div><dt>Study</dt><dd>B.Sc. Computer Science and Engineering, United International University</dd></div>
          <div><dt>Based</dt><dd>Dhaka, Bangladesh</dd></div>
          <div><dt>Works with</dt><dd>Rakibul Islam, Team Compasless</dd></div>
        </dl>
      </section>

      <section id="film" className="sec wrap" aria-labelledby="film-h">
        <header className="sec-head" data-reveal>
          <p className="sec-tag"><b>01</b> In the water</p>
          <div className="sec-row">
            <h2 id="film-h">Five runs. Five completed. <span className="tone">The vision loop is next.</span></h2>
          </div>
        </header>
        <figure className="film" data-reveal>
          <div className="fig-frame film-frame">
            <span className="mk" aria-hidden="true" />
            <HeroFilm src={aratiWater.video} poster={aratiWater.image} label={aratiWater.imageAlt} />
          </div>
          <figcaption><span className="fig-id">Fig 01</span><span>Arati launched from the surface, turning 180° underwater, then a diver turns the kill switch. The route used depth, heading and time; no visual guidance. Team Compasless submitted this film. <Link href={aratiWater.href}>What the three nights taught us →</Link></span></figcaption>
        </figure>
      </section>

      <section className="sec wrap" aria-labelledby="plat-h">
        <header className="sec-head" data-reveal>
          <p className="sec-tag"><b>02</b> Machines</p>
          <h2 id="plat-h">Five machines, three media. <span className="tone">Each one says which part was mine.</span></h2>
        </header>
        {PLATS.map((p, i) => (
          <article key={p.code} className={`plat${i % 2 ? " flip" : ""}`} data-domain={p.domain}>
            <figure className="plat-fig" data-reveal="clip">
              <div className="fig-frame"><span className="mk" aria-hidden="true" /><Img src={p.img} alt={p.alt} /></div>
              <figcaption><span className="fig-id">Fig {String(i + 2).padStart(2, "0")}</span><span>{p.cap} <span className="tier" data-t={p.tier}>{p.tier}</span></span></figcaption>
            </figure>
            <div className="plat-body" data-reveal>
              <p className="plat-code"><b>{p.code}</b><span className="lbl">{p.domain}</span></p>
              <h3>{p.title}</h3>
              <p className="plat-sub">{p.sub}</p>
              <p className="plat-desc">{p.desc}</p>
              <dl className="spec">{p.spec.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <div className={`outcome${p.warn ? " warn" : ""}`}><p className="lbl">{p.outcome[0]}</p><p>{p.outcome[1]}</p></div>
              <Link className="sheet-link" href={`/work/${p.slug}/`}>Full detail sheet <span className="arrow">→</span></Link>
            </div>
          </article>
        ))}
        <p className="more-row" data-reveal><Link className="btn" href="/work/">All projects, including the small ones <span className="arrow">→</span></Link></p>
      </section>

      <section className="sec wrap" aria-labelledby="think-h">
        <header className="sec-head" data-reveal>
          <p className="sec-tag"><b>03</b> How it thinks</p>
          <h2 id="think-h">A machine is only as good as <span className="tone">the oldest thing it believes.</span></h2>
          <p className="sec-dek">Switch the buffer between the camera and the detector, and watch how old the world is by the time the vehicle acts on it.</p>
        </header>
        <div data-reveal><PhotonToThrust /></div>
        <ol className="themes">
          {THEMES.map(([t, slug, d], i) => (
            <li key={slug} data-reveal data-delay={String((i % 4) * 50)}>
              <Link href={`/notes/${slug}/`}>
                <span className="th-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="th-t">{t}</span>
                <span className="th-d">{d}</span>
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec wrap" aria-labelledby="log-h">
        <header className="sec-head" data-reveal>
          <p className="sec-tag"><b>04</b> From the log</p>
          <h2 id="log-h">Rules, written as commits. <span className="tone">Quoted from Arati&apos;s history.</span></h2>
        </header>
        <LogLines />
      </section>

      <section className="sec wrap" aria-labelledby="rec-h">
        <header className="sec-head" data-reveal>
          <p className="sec-tag"><b>05</b> Record</p>
          <h2 id="rec-h">Competitions, press, certificates. <span className="tone">Team results named as team results.</span></h2>
        </header>
        <div className="tbl-scroll" data-reveal>
          <table className="tbl">
            <thead><tr><th scope="col">Year</th><th scope="col">Result</th><th scope="col">Event</th><th scope="col">Team · my role</th></tr></thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.event}><td className="mono">{r.year}</td><td><b>{r.result}</b></td><td>{r.event}</td><td>{r.team}<small>{r.detail}</small></td></tr>
              ))}
              <tr><td className="mono">2026</td><td><b>Pre-qualification video submitted</b></td><td>SAUVC 2027</td><td>Team Compasless<small>Five of five untethered route runs, 18 December 2026.</small></td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="sub-h" data-reveal>Press</h3>
        <ul className="press">
          {PRESS.map(([src, outlet, title, href], i) => (
            <li key={href} data-reveal data-delay={String(i * 70)}>
              <a href={href}>
                <div className="fig-frame"><span className="mk" aria-hidden="true" /><Img src={src} alt="" /></div>
                <p className="lbl"><b className="lbl-sig">PR-{String(i + 1).padStart(2, "0")}</b> · {outlet}</p>
                <h4>{title} <span className="arrow">↗</span></h4>
              </a>
            </li>
          ))}
        </ul>
        <h3 className="sub-h" data-reveal>Certificates</h3>
        <ul className="certs">
          {["2024", "2025", "2026"].map((y, i) => (
            <li key={y} data-reveal data-delay={String(i * 70)}>
              <a href={`/media/certs/robosub-${y}.webp`} data-lightbox={`RoboSub ${y}, certificate of participation (RoboNation).`}>
                <div className="fig-frame"><span className="mk" aria-hidden="true" /><Img src={`/media/certs/robosub-${y}.webp`} alt={`RoboSub ${y} certificate`} /></div>
                <p><b>RoboSub {y}</b><span className="lbl">RoboNation · participation</span></p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" aria-labelledby="nb-h">
        <header className="sec-head" data-reveal>
          <p className="sec-tag"><b>06</b> Notebook</p>
          <div className="sec-row">
            <h2 id="nb-h">{count} notes. <span className="tone">Each links to its code or its data.</span></h2>
            <Link className="btn" href="/notes/">All notes <span className="arrow">→</span></Link>
          </div>
        </header>
        <Soundings />
        <ul className="rows nb-rows">
          {notes.map((n, i) => (
            <li key={n.slug} data-reveal data-delay={String(i * 40)}>
              <Link href={`/notes/${n.slug}/`}>
                <span className="row-title">{n.title}</span>
                <span className="row-meta">{formatDate(n.date)}</span>
                <span className="row-text">{n.dek}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" aria-labelledby="mo-h">
        <header className="sec-head" data-reveal>
          <p className="sec-tag"><b>07</b> Field plates</p>
          <h2 id="mo-h">Real machines, <span className="tone">labelled honestly.</span></h2>
          <p className="sec-dek">Every image says what it is: water, bench, simulation, CAD, team, or a failure. Nothing here was generated.</p>
        </header>
        <ul className="moments">
          {MOMENTS.map(([src, cap, tier]) => (
            <li key={src} data-reveal="clip">
              <a href={src} data-lightbox={cap}>
                <Img src={src} alt={cap} />
                <span className="mo-cap"><span className="tier" data-t={tier}>{tier}</span>{cap}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <Lightbox />
    </>
  );
}
