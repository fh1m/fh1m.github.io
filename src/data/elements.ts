/**
 * The four elements of autonomy, and the projects that live in each.
 * Fire is silicon: the energy we make and spend (firmware, compute, chips, tools).
 */
import { lessons, type Element } from "./lessons";
import commitsData from "./commits.json";
import { domainColours } from "./palette";
import { hailoSharing, aratiWater } from "./facts";
/** Commit counts come from the snapshot (scripts/mine-commits.mjs), never typed in. */
export const commitCount = (key: string) => (commitsData.projects as Record<string, { commits: unknown[] }>)[key].commits.length.toLocaleString("en-US");

export interface Project {
  slug: string; element: Element; title: string; years: string; role: string;
  summary: string; repo?: string; commitsKey?: string; hero?: string; heroAlt?: string;
  notes: { href: string; label: string }[]; status: string; private?: boolean;
  place?: string; figures?: [string, string][]; gallery?: [string, string][]; bench?: [string, string, string];
  line?: string; stat?: string;
}

export const projects: Project[] = [
  // Air
  { slug: "aerd", element: "air", title: "Amateur Experimental Rocketry", years: "2023 – 2025", role: "A&GNC, trajectory, parachute, procurement", status: "team · flown", summary: "Guidance, navigation and control for student rockets: a ROS 2 data stack, a monocopter flight computer (V1), visual SLAM for flying without GPS, and trajectories checked against real flights.", notes: [{ href: "/notes/rockets", label: "before the water, a rocket" }] },
  { slug: "gimbal", element: "air", title: "A thrust-vector gimbal", years: "2024", role: "controller and code", status: "bench · re-read 2026", summary: "Two servos, one IMU, a PID loop holding a rocket motor upright, written for BRAC University's LASSET lab. The public code is two gists; reading them again in 2026 found a filter with no memory.", notes: [{ href: "/lessons/a-filter-with-no-memory", label: "LL-13: a filter with no memory" }] },
  { slug: "meghdhut", element: "air", title: "Meghdhut", years: "2026 →", role: "author", status: "private · early", private: true, summary: "A private GPS-denied drone-autonomy workspace: engineering foundations and a harness, with no flight claimed. Related completed public investigations below document earlier flight-control code and recorded-input visual-guidance replay; they are not Meghdhut flight results.", notes: [{ href: "/notes/rockets", label: "Earlier flight-control and trajectory work" }, { href: "/notes/dhrubotara", label: "Public visual-guidance replay and geometry investigation" }] },
  { slug: "durbin", element: "air", title: "Durbin", years: "2026 →", role: "author", status: "bench only", repo: "fh1m/durbin", summary: "Two global-shutter cameras and an inertial unit on one clock. A single electrical pulse exposes both eyes, and every picture is matched to the pulse that made it. Calibration, depth and odometry are not done yet, and nothing has been in water.", notes: [{ href: "https://github.com/fh1m/durbin/blob/main/docs/findings.md", label: "Every finding, with how well it is known" }, { href: "https://github.com/fh1m/durbin/commit/6b7e65a5af78933ea8544ea8845a29b8a2317b10", label: "The calibration board nobody could see: one-bit borders versus two" }] },
  // Water
  { slug: "duburi", element: "water", title: "BRACU Duburi", years: "Sep 2023 – Aug 2026", role: "former engineering lead; previously vision lead", status: "team · competed", repo: "fh1m/duburi-rnd", commitsKey: "duburi", summary: "Bangladesh's autonomous underwater vehicle team. I joined the vision subteam in 2023, led it, and in 2026 was Team Lead (Engineering) for a two-vehicle campaign. The team's 2026 report describes a shared stack and an in-house link for Duburi 4.5 and Dubomini 2.0. 8th of 58 at RoboSub in 2025 and 2026. I left BRAC University and Duburi in August 2026. The research codebase for Duburi 4.2 is public.", notes: [{ href: "/notes/duburi", label: "how Duburi learned to see" }] },
  { slug: "arati", element: "water", title: "Arati", years: "2026 →", role: "autonomy author and SROT firmware contributor", status: "water-tested · control", repo: "Compasless/arati_ws", commitsKey: "arati", summary: "An independent ROS 2 autonomy stack for underwater vehicles. Its mission-to-thruster control path ran untethered in water in December 2026. Team Compasless submitted the video for SAUVC 2027 pre-qualification; the run did not use visual guidance or position control.", notes: [{ href: aratiWater.href, label: "Three nights to swim untethered · film and field notes" }, { href: "/notes/arati/", label: "The architecture and earlier bench work" }, { href: hailoSharing.source, label: "Measured accelerator-sharing bench · 2026-11-19" }, { href: "/notes/the-engine-room/", label: "The engine room" }] },
  { slug: "arati-sim", element: "water", title: "Arati Sim", years: "2026", role: "author", status: "sim", repo: "fh1m/arati_sim", commitsKey: "arati-sim", summary: "Gazebo and ArduSub SITL with six courses, a native DVL and an operator lab; refereed against the autonomy by a contract test.", notes: [{ href: "/notes/arati-sim", label: "the pool we built" }] },
  { slug: "green-at-depth", element: "water", title: "Green, at depth", years: "2023 → 2026", role: "author", status: "re-graded", repo: "fh1m/green-at-depth", summary: "A 2023 colour threshold, sunk metre by metre through a model of water. Its first failure is a hallucination, not blindness.", notes: [{ href: "/notes/green-at-depth", label: "the note" }] },
  { slug: "interview-bottle", element: "water", title: "The interview bottle", years: "2023 → 2026", role: "author", status: "re-graded", repo: "fh1m/interview-bottle", summary: "The team's entry task, graded properly: the test set was the training set.", notes: [{ href: "/notes/interview-bottle", label: "the note" }] },
  // Earth
  { slug: "rupsha", element: "earth", title: "Rupsha", years: "2026 →", role: "author", status: "sim · chassis in build", repo: "fh1m/rupsha_ws", commitsKey: "rupsha", summary: "A rover stack named for the river upstream of Arati: same fundamentals, a different vehicle. Nothing is FIELD yet.", notes: [] },
  { slug: "mongol-tori", element: "earth", title: "A rover arm that types", years: "2024 – 2025", role: "IK, vision unit, OCR, dataset", status: "team · competed", summary: "My BRACU Mongol-Tori work: key detection, OCR, a separate vision unit and two-link arm control for the URC typing task.", notes: [{ href: "/notes/rovers", label: "the note" }] },
  { slug: "e-bhapa", element: "earth", title: "E-Bhapa", years: "2024 → 2026", role: "author", status: "re-graded", repo: "fh1m/E-Bhapa", summary: "One night, one sensor and a campus cat for a role model. The later audit finds a drive adapter that cannot command independent wheel speeds.", notes: [{ href: "/notes/e-bhapa", label: "the note" }] },
  { slug: "four-leds", element: "earth", title: "Four LEDs", years: "2024 → 2026", role: "author", status: "re-graded", repo: "fh1m/four-leds", summary: "A 2024 camera-and-Arduino rig, revisited as a delayed control loop. The later model asks what binary direction lights leave for the person to figure out.", notes: [{ href: "/notes/four-leds", label: "the note" }] },
  // Fire
  { slug: "dristy", element: "fire", title: "Dristy", years: "2026", role: "author", status: "bench · paused", repo: "fh1m/Dristy", commitsKey: "dristy", summary: "Open firmware for a K210 camera that answers with a number, not a video stream. 8 MiB of SRAM, placed by hand.", notes: [{ href: "/notes/dristy", label: "the note" }] },
  { slug: "den", element: "fire", title: "The Den", years: "always", role: "author", status: "in use daily", repo: "fh1m/.dotfiles", commitsKey: "den", summary: "Two machines, five panels, one keyboard: the workstation everything else is built on, kept in version control.", notes: [{ href: "/notes/workshop", label: "the workshop" }] },
  { slug: "pareidolia", element: "fire", title: "Pareidolia", years: "2023 → 2026", role: "author", status: "re-graded", repo: "fh1m/pareidolia", summary: "What a 2001 face detector actually looks at: nine rectangles, and two backpacks.", notes: [{ href: "/notes/pareidolia", label: "the note" }] },
  { slug: "half-a-second", element: "fire", title: "Half a second", years: "2024 → 2026", role: "author", status: "re-graded", repo: "fh1m/half-a-second", summary: "A tracker that narrated a bottle with two decimal places of confidence, measured against a Kalman filter.", notes: [{ href: "/notes/half-a-second", label: "the note" }] },
  { slug: "trust-issues", element: "fire", title: "Trust issues", years: "2023 → 2026", role: "author", status: "re-graded", repo: "fh1m/trust-issues", summary: "How many lying readings a calibration survives: least squares leaves on the first lie.", notes: [{ href: "/notes/trust-issues", label: "the note" }] },
  { slug: "tools", element: "fire", title: "Small sharp tools", years: "2023 – 2026", role: "author", status: "tools + course prototypes", summary: "A start page, a WebAuthn course prototype, and a terminal chat whose plaintext and encrypted traffic can be inspected.", notes: [{ href: "/notes/passless", label: "passless" }, { href: "/notes/secure-p2p-chat", label: "what Wireshark sees" }] },
];

/** Numbers copied from sources (arati.json, READMEs, the TRUTH ledger); galleries are real media only. */
const extra: Record<string, Pick<Project, "place" | "figures" | "gallery">> = {
  durbin: { place: "dhaka",
    figures: [["86,456 of 86,456", "exposures landed in each eye, twelve minutes at 120 Hz"], ["0 µs", "right eye minus left at 30 Hz, 152 frames"], ["35 of 35", "tags found once the board had a two-bit border. Before that, none"]] },
  arati: { place: "arati",
    figures: [[`${aratiWater.controlHz} Hz`, "Hengla board loop"], [`${aratiWater.thrusters}`, "thrusters on the water-tested hull"], [`${aratiWater.routeRuns} / ${aratiWater.routeRuns}`, "video-route runs completed · 18 Dec 2026"], [`${aratiWater.untetheredSeconds} s`, "untethered in the submitted film"]],
    gallery: [["/media/arati/perception-preview.webp", "Recorded Mirpur pool footage with a later Arati detector overlay; not an in-water Arati trial."], ["/media/arati-docs/hud_murky.webp", "An archived operator display on a murky replay frame. Displayed confidence is not an accuracy evaluation."], ["/media/arati/flow-lab.webp", "The optical-flow lab: bench investigation, not an underwater DVL validation."], ["/media/arati-docs/arati-plan.webp", "Unfinished hull CAD, retained as design context rather than the project preview."]] },
  duburi: { place: "irvine",
    figures: [["8th / 58", "RoboSub 2025"], ["8th / 58", "RoboSub 2026"], ["4,083 → 6,234", "best round, points"], ["Sep 2023", "joined, junior AI & MV"]],
    gallery: [["/media/arati-docs/team-bd-flag.webp", "Walking in with the flag of Bangladesh."], ["/media/arati-docs/robosub-tent.webp", "The pit. Most of RoboSub happens under a tent."], ["/media/arati-docs/pool-dual-auvs.webp", "Two vehicles in the pool. Both the programme's."], ["/media/arati-docs/robosub-torpedo.webp", "The vehicle's own camera at RoboSub, facing the torpedo board. The boxes and the display are today's Arati detector, run on that footage later."], ["/media/arati-docs/robosub-octagon.webp", "The same camera looking up at the octagon. Today's detector finds it at 0.91."], ["/media/duburi/pool-test.webp", "On the deck, dry, which is where vehicles spend most of their lives."], ["/media/duburi26/dubomini-render.webp", "Dubomini, the team's small second vehicle: eight T200s around a rectangular hull. Render: BRACU Duburi."], ["/media/duburi26/team-flag.webp", "BRACU Duburi with the flag. Photo: BRACU Duburi."], ["/media/duburi26/tent-brief.webp", "Under the tent at RoboSub 2026, before a run. Photo: BRACU Duburi."]] },
  "arati-sim": { place: "arati",
    figures: [["6", "courses"], [commitCount("arati-sim"), "commits"]],
    gallery: [["/media/arati-docs/water-clear.webp", "Clear water."], ["/media/arati-docs/water-murky.webp", "The same gate, one turbidity parameter later."], ["/media/arati/sim-slalom.webp", "Slalom."], ["/media/arati/sim-bins-torpedo.webp", "Bins and torpedo."]] },
  rupsha: { place: "khulna",
    figures: [["~3 %", "tag range long, Gazebo"], ["4.5 m", "seen every frame"], ["8 m", "never seen"], ["0", "FIELD claims"]],
    gallery: [["/media/rupsha/range.svg", "A 20 cm tag, a 70° lens: seen every frame at 4.5 m, never at 8."], ["/media/rupsha/rupsha-failsafe.svg", "The Pi goes quiet. The board holds 3.6 s later."], ["/media/rupsha/rupsha-split.svg", "Two computers, one cable."], ["/media/rupsha/rupsha-states.svg", "One marker leg, four states."]] },
  dristy: { place: "dhaka",
    figures: [["400 MHz", "PLL1"], ["8 MiB", "SRAM, placed by hand"], ["Sep 2026", "paused"]],
    gallery: [["/media/dristy/pipeline.webp", "Light to a number to a robot."], ["/media/dristy/k210-budget.webp", "8 MiB, every byte accounted for."], ["/media/dristy/motion.webp", "Motion, at 99."], ["/media/dristy/colour.webp", "Colour blobs."]] },
  den: { place: "dhaka",
    figures: [[commitCount("den"), "commits"], ["2", "machines"], ["5", "panels"]],
    gallery: [["/media/den/den-layout.webp", "The layout: two machines, five panels."], ["/media/den/radio-lab.webp", "The radio lab panel."], ["/media/notes/nvim-2022-07-05.webp", "The editor in July 2022."], ["/media/notes/nvim-2022-10-12.webp", "Three months later."]] },
  "e-bhapa": { place: "dhaka",
    figures: [["1", "night to build"], ["−255 → 1", "uint8 speed"], ["87 %", "of the run pinned to a wall"]],
    gallery: [["/media/e-bhapa/e-bhapa-upright.webp", "E-Bhapa. One sensor, a lot of confidence."], ["/media/notes/e-bhapa-three-minutes.webp", "Three simulated minutes: as flashed, wiring fixed, everything fixed."]] },
  aerd: { place: "dhaka",
    gallery: [["/media/aerd/mou-03.webp", "The day the lab signed on."]] },
  "mongol-tori": { place: "dhaka" },
  "green-at-depth": { place: "dhaka",
    gallery: [["/media/notes/green-at-depth-desk-2023-arrow.webp", "2023, on a desk: it works."], ["/media/notes/green-at-depth-detect_2m.webp", "2 m of water later."], ["/media/notes/green-at-depth-iou_vs_depth.webp", "Where it stops working."]] },
  "interview-bottle": { place: "dhaka",
    gallery: [["/media/notes/interview-bottle-2023-shot.webp", "2023: the entry task."], ["/media/notes/interview-bottle-ap_vs_depth.webp", "Graded properly."]] },
  "four-leds": { place: "dhaka",
    gallery: [["/media/notes/four-leds-deadband_sweep.webp", "Widen the dead band and the hunting stops."]] },
  pareidolia: { place: "dhaka",
    gallery: [["/media/notes/face-2023.webp", "2023. Detected."], ["/media/notes/pareidolia-stage0.webp", "The nine rectangles it checks first."], ["/media/notes/pareidolia-rotation.webp", "Tilt your head 30° and you stop existing."]] },
  "half-a-second": { place: "dhaka",
    gallery: [["/media/notes/half-a-second-live_2024_rerun.webp", "The 2024 tracker, re-run."], ["/media/notes/half-a-second-error_vs_horizon.webp", "Error against how far ahead you guess."]] },
  "trust-issues": { place: "dhaka",
    gallery: [["/media/notes/trust-issues-2023.webp", "2023: one straight line, believed."], ["/media/notes/trust-issues-breakdown.webp", "How many liars each fit survives."]] },
  tools: { place: "dhaka",
    gallery: [["/media/notes/passless-ceremony.webp", "Passless course prototype: registration and stored credential metadata."], ["/media/securechat/stream-clear-detail.webp", "The original cleartext TCP stream, with its message readable."], ["/media/securechat/stream-sec-detail.webp", "Encrypted-session stream: the outer JSON and metadata remain readable."]] },
};
/** The lead photo per project, chosen by looking at each image (see DESIGN.md). */
const heroes: Record<string, [string, string]> = {
  arati: [aratiWater.image, aratiWater.imageAlt],
  duburi: ["/media/arati-docs/robosub-deploy.webp", "Deploying the vehicle at RoboSub"],
  "arati-sim": ["/media/arati/sim-gate-course.webp", "The simulated gate course"],
  rupsha: ["/media/rupsha/rupsha-approach.svg", "Where the camera stops: side view of the rover approaching a tag"],
  dristy: ["/media/dristy/object.webp", "On-device detection on the K210's LCD: tvmonitor 61%"],
  den: ["/media/den/arete-main.webp", "The main screen of Arete, the laptop"],
  "e-bhapa": ["/media/e-bhapa/robot-preview.webp", "The real 2024 E-Bhapa robot: ultrasonic head and four-wheel chassis"],
  aerd: ["/media/aerd/cover.webp", "The AERD team outdoors with a balloon"],
  "mongol-tori": ["/media/lab/keyboard-detail.webp", "Detected keyboard keys and the typing mechanism's threaded tip"],
  "green-at-depth": ["/media/notes/green-at-depth-filmstrip.webp", "The green arrow, sunk metre by metre"],
  "interview-bottle": ["/media/notes/interview-bottle-dry_vs_3m-readable.webp", "Original bottle detector on validation photographs and a modeled 3 m optical water path"],
  "four-leds": ["/media/notes/four-leds-one_try.webp", "Bang-bang versus proportional, error over time"],
  pareidolia: ["/media/notes/pareidolia-rerun.webp", "The 2023 detector re-run on a webcam frame"],
  "half-a-second": ["/media/notes/half-a-second-run-2024-1.webp", "A tracked bottle, 2024"],
  "trust-issues": ["/media/notes/trust-issues-thirty.webp", "A calibration with lying readings"],
  tools: ["/media/notes/start-page-2023.webp", "The 2023 start page: a clock"],
};
/** The live instrument on each project page: [bench id, title, hint]. */
const benches: Record<string, [string, string, string]> = {
  gimbal: ["gimbal", "Hold a rocket upright against the wind", "push the wind, tune the gains"],
  "mongol-tori": ["ik-arm", "Ideal geometry versus archived servo commands", "select a target; compare the two modes"],
  "e-bhapa": ["ebhapa", "E-Bhapa: original, corrected drive and revised policy", "compare three controller variants"],
  "four-leds": ["delay", "A delayed human following four LEDs", "drag the delay"],
  "trust-issues": ["liars", "A calibration with lying readings", "add liars, compare the fits"],
  pareidolia: ["haar", "The nine features a 2001 face detector checks first", "hover a feature"],
  "green-at-depth": ["colour-depth", "Sink a colour card through water", "drag the depth"],
  duburi: ["robosub", "Where the RoboSub points came from", "pick a year, hover a task"],
  arati: ["hull", "Earlier hull design · preserved CAD", "Inspect the historical design, not the water-tested hull"],
  tools: ["query", "The start page's query grammar", "type a query"],
};
/** One line per track, in the voice, and the one number that matters. Every claim is sourced above or in the notes. */
const tracks: Record<string, [string, string]> = {
  aerd: ["Rockets: the only place a bug becomes a debris field.", "2023–25"],
  durbin: ["Two eyes, one blink. Durbin means telescope, or binoculars.", "bench"],
  gimbal: ["A filter with no memory, holding a rocket upright. Mostly.", "2 gists"],
  meghdhut: ["GPS-denied autonomy, building on earlier flight-control and visual-navigation work. Not flying yet.", "private"],
  duburi: ["From vision subteam to engineering lead. Water grades on a curve.", "8th / 58, twice"],
  arati: ["The Pi sent the intent; the board kept depth and heading. Five untethered runs completed the video route.", "18 Dec 2026"],
  "arati-sim": ["A pool that never closes, refereed by a contract test.", "6 courses"],
  "green-at-depth": ["Sink a green arrow until the threshold starts seeing things.", "re-graded"],
  "interview-bottle": ["The test set was the training set. I graded myself and passed.", "re-graded"],
  rupsha: ["A rover that has only ever driven inside a computer. It says so on the label.", "0 FIELD claims"],
  "mongol-tori": ["A key label is not a coordinate. A coordinate is not a keypress.", "URC 2025"],
  "e-bhapa": ["Built in one night. The drive adapter had other plans.", "−255 → 1"],
  "four-leds": ["Four directions. The person supplies the brakes.", "250 ms assumed"],
  dristy: ["A camera that answers with a number, in 8 MiB.", "8 MiB"],
  den: ["Two machines, five panels, one keyboard. Where everything else happens.", `${commitCount("den")} commits`],
  pareidolia: ["A 2001 face detector checks nine rectangles. Two backpacks passed.", "9 features"],
  "half-a-second": ["Two decimal places of confidence, half a second late.", "0.5 s"],
  "trust-issues": ["Least squares believes everyone. One liar is enough.", "1 liar"],
  tools: ["Small sharp tools, because the shop didn't sell them.", "3 tools"],
};
for (const p of projects) Object.assign(p, extra[p.slug] ?? { place: "dhaka" }, heroes[p.slug] ? { hero: heroes[p.slug][0], heroAlt: heroes[p.slug][1] } : {}, benches[p.slug] ? { bench: benches[p.slug] } : {}, tracks[p.slug] ? { line: tracks[p.slug][0], stat: tracks[p.slug][1] } : {});

export interface ElementInfo { id: Element; name: string; bn: string; colour: string; force: string; nature: string; glyph: string; intro: string; projects: Project[]; lessonCount: number; layer: Element }

const G = {
  air: `<path d="M6 18h22a6 6 0 1 0-6-6"/><path d="M6 26h32a6 6 0 1 1-6 6"/><path d="M10 34h12"/>`,
  water: `<path d="M4 18c5-4 9-4 14 0s9 4 14 0 9-4 12-2"/><path d="M4 27c5-4 9-4 14 0s9 4 14 0 9-4 12-2"/><path d="M4 36c5-4 9-4 14 0s9 4 14 0 9-4 12-2"/>`,
  earth: `<path d="M4 40 17 16l8 13 6-9 13 20Z"/><path d="M14 40l3-6M28 40l2-4"/>`,
  fire: `<path d="M24 6c2 8 12 12 12 22a12 12 0 0 1-24 0c0-6 4-9 6-14 2 4 2 7 6 9-1-6-1-11 0-17Z"/><path d="M24 40a5 5 0 0 1-5-5c0-3 3-5 5-9 2 4 5 6 5 9a5 5 0 0 1-5 5Z"/>`,
};

const meta: Record<Element, Omit<ElementInfo, "projects" | "lessonCount" | "id" | "layer" | "bn" | "colour">> = {
  air: { name: "Air", force: "gravity", nature: "Everything you throw up comes down. Decide what it does on the way.", glyph: G.air, intro: "Something that has to leave the ground is the hardest place to hide a mistake. Air is where I learned guidance and control: a loop isn't clever, it's patient, many times a second." },
  water: { name: "Water", force: "link limits", nature: "Water edits the picture before the camera sees it.", glyph: G.water, intro: "Water changes colour, field of view and the links available to a vehicle. It is where I learned to ask what a measurement means before trusting the number." },
  earth: { name: "Land", force: "slip", nature: "Your wheels said one metre. The ground disagrees.", glyph: G.earth, intro: "On land the world pushes back: wheels slip, arms can't reach, walls don't move. This is where I learned manipulation and vision, and that a demo is not a robot." },
  fire: { name: "Silicon", force: "heat", nature: "Every operation costs energy. I always collect.", glyph: G.fire, intro: "The energy we make and spend: firmware on tiny chips, neural accelerators, the machine I work on. This is where I learned that shared silicon is a schedule, and freshness beats throughput." },
};

/** Coordinated domain accents from the selected site palette. */
const nation: Record<Element, { bn: string; colour: string }> = {
  water:{bn:"জল",colour:domainColours.water}, earth:{bn:"মাটি",colour:domainColours.earth}, fire:{bn:"আগুন",colour:domainColours.fire}, air:{bn:"বাতাস",colour:domainColours.air},
};
export const elements: ElementInfo[] = (["air", "water", "earth", "fire"] as Element[]).map((id) => ({
  id, layer: id, ...meta[id], ...nation[id], projects: projects.filter((p) => p.element === id), lessonCount: lessons.filter((l) => l.element === id).length,
}));
export const elementById = Object.fromEntries(elements.map((e) => [e.id, e])) as Record<Element, ElementInfo>;
