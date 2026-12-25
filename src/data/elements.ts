/**
 * The four elements of autonomy, and the projects that live in each.
 * Fire is silicon: the energy we make and spend (firmware, compute, chips, tools).
 */
import { lessons, type Element } from "./lessons";
import commitsData from "./commits.json";
import { domainColours } from "./palette";
import { hailoSharing, aratiWater } from "./facts";
/** Commit counts come from the snapshot (scripts/mine-commits.mjs), never typed in. */
export const commitCount = (key: string) => (commitsData.projects as Record<string, { commits: number }>)[key].commits.toLocaleString("en-US");
export const commitsTaken = new Date(commitsData.taken).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export interface Project {
  slug: string; element: Element; title: string; years: string; role: string;
  summary: string; repo?: string; commitsKey?: string; hero?: string; heroAlt?: string;
  notes: { href: string; label: string }[]; status: string; private?: boolean;
  place?: string; figures?: [string, string][]; gallery?: [string, string][]; bench?: [string, string, string];
  line?: string; stat?: string;
}

export const projects: Project[] = [
  // Air
  { slug: "aerd", element: "air", title: "Amateur Experimental Rocketry", years: "2023 – 2025", role: "guidance, trajectories, parachute, buying things", status: "team, and it flew", summary: "Guidance, navigation and control for student rockets: a ROS 2 data stack, a monocopter flight computer (V1), visual SLAM for flying without GPS, and trajectories checked against real flights.", notes: [{ href: "/notes/rockets", label: "Before the water, a rocket" }] },
  { slug: "gimbal", element: "air", title: "A thrust-vector gimbal", years: "2024", role: "controller and code", status: "on a bench, then reread in 2026", summary: "Two servos, one IMU, a PID loop holding a rocket motor upright, written for BRAC University's LASSET lab. The public code is two gists; reading them again in 2026 found a filter with no memory.", notes: [{ href: "/lessons/a-filter-with-no-memory", label: "A filter with no memory" }] },
  { slug: "meghdhut", element: "air", title: "Meghdhut", years: "2026 →", role: "author", status: "early, and private", private: true, summary: "A drone that should find its way without GPS. In simulation it crosses a room to within about a centimetre, and I’ve still failed it.", notes: [{ href: "/notes/rockets", label: "What I learned from rockets" }, { href: "/notes/dhrubotara", label: "Finding the way back to a picture" }] },
  { slug: "durbin", element: "air", title: "Durbin", years: "2026 →", role: "author", status: "bench only", repo: "fh1m/durbin", summary: "An open-source answer to the ZED and RealSense: two global-shutter cameras and an inertial unit on one clock. Up to about 99 pictures a second one pulse opens both shutters; at 120 the controller stays in step with the cameras’ own frame. Every picture is matched to its exposure. Calibration, depth and odometry are not done yet, and nothing has been in water.", notes: [{ href: "https://github.com/fh1m/durbin/blob/main/docs/findings.md", label: "Every finding, with how well it is known" }, { href: "https://github.com/fh1m/durbin/commit/6b7e65a5af78933ea8544ea8845a29b8a2317b10", label: "The calibration board nobody could see: one-bit borders versus two" }] },
  // Water
  { slug: "duburi", element: "water", title: "BRACU Duburi", years: "Sep 2023 – Sep 2026", role: "former engineering lead; previously vision lead", status: "team, and we competed", repo: "fh1m/duburi-rnd", commitsKey: "duburi", summary: "Bangladesh's autonomous underwater vehicle team. I joined the vision subteam in 2023, led it, and in 2026 was Team Lead (Engineering) for a two-vehicle campaign. The team's 2026 report describes a shared stack and an in-house link for Duburi 4.5 and Dubomini 2.0. 8th of 58 at RoboSub in 2025 and 2026. I left BRAC University and Duburi in September 2026. The research codebase for Duburi 4.2 is public.", notes: [{ href: "/notes/red-from-blue", label: "It never learnt the arrow" }, { href: "/notes/the-same-gate-in-different-water", label: "Getting a detector ready for water it’s never seen" }, { href: "/notes/duburi", label: "How Duburi learned to see" }] },
  { slug: "arati", element: "water", title: "Arati", years: "2026 →", role: "autonomy, and some of the firmware", status: "swims, steering without its camera", repo: "Compasless/arati_ws", commitsKey: "arati", summary: "An independent ROS 2 autonomy stack for underwater vehicles. Its mission-to-thruster control path ran untethered in water in December 2026. Team Compasless submitted the video for SAUVC 2027 pre-qualification; the run did not use visual guidance or position control.", notes: [{ href: "/work/batighor/", label: "Batighor, its control room" }, { href: "/work/kutum/", label: "Kutum, the computer inside" }, { href: aratiWater.href, label: "Three nights to swim without a cable" }, { href: "/notes/arati/", label: "How the whole thing fits together" }, { href: hailoSharing.source, label: "Two cameras sharing one chip" }, { href: "/notes/the-engine-room/", label: "The engine room" }] },
  { slug: "arati-sim", element: "water", title: "Arati Sim", years: "2026", role: "author", status: "a preview, in a simulator", repo: "fh1m/arati_sim", commitsKey: "arati-sim", summary: "A pool inside a computer: Gazebo, thirteen competition courses, and the real control code from Arati’s board flying a simulated hull.", notes: [{ href: "/notes/arati-sim", label: "The pool we built" }] },
  { slug: "batighor", element: "water", title: "Batighor", years: "2026 →", role: "author", status: "in use, from the poolside", repo: "Compasless/arati_ws", summary: "Arati’s control room. The robot serves it as a web page, so any laptop at the pool can open it: both cameras with what the robot sees drawn on them, where it thinks it is, and one pilot at a time.", notes: [{ href: "/notes/arati-water-tests", label: "Three nights in a pool" }, { href: "/notes/the-engine-room", label: "The engine room" }] },
  { slug: "kutum", element: "water", title: "Kutum", years: "2026 →", role: "author", status: "ran every mission in December", repo: "Compasless/arati_ws", summary: "The computer inside Arati, a Raspberry Pi with an AI chip, kept as a folder. The last one burned at RoboSub and took its setup with it. This one can be put back.", notes: [{ href: "/notes/the-engine-room", label: "The engine room" }, { href: "/notes/arati-water-tests", label: "Three nights in a pool" }] },
  { slug: "green-at-depth", element: "water", title: "Green, at depth", years: "2023 → 2026", role: "author", status: "graded again in 2026", repo: "fh1m/green-at-depth", summary: "A 2023 colour threshold, sunk metre by metre through a model of water. Its first failure is a hallucination, not blindness.", notes: [{ href: "/notes/green-at-depth", label: "The whole story" }] },
  { slug: "interview-bottle", element: "water", title: "The interview bottle", years: "2023 → 2026", role: "author", status: "graded again in 2026", repo: "fh1m/interview-bottle", summary: "The team's entry task, graded properly: the test set was the training set.", notes: [{ href: "/notes/interview-bottle", label: "The whole story" }] },
  // Earth
  { slug: "rupsha", element: "earth", title: "Rupsha", years: "2026 →", role: "author", status: "simulator only, chassis being built", repo: "fh1m/rupsha_ws", commitsKey: "rupsha", summary: "A small rover that follows markers, named for a river in Khulna. It has only driven in a simulator so far.", notes: [] },
  { slug: "mongol-tori", element: "earth", title: "A rover arm that types", years: "2024 – 2025", role: "arm maths, vision, reading keys, the dataset", status: "team, and we competed", summary: "My BRACU Mongol-Tori work: key detection, OCR, a separate vision unit and two-link arm control for the URC typing task.", notes: [{ href: "/notes/rovers", label: "The whole story" }] },
  { slug: "e-bhapa", element: "earth", title: "E-Bhapa", years: "2024 → 2026", role: "author", status: "graded again in 2026", repo: "fh1m/E-Bhapa", summary: "One night, one sensor and a campus cat for a role model. Two years later I read the code properly.", notes: [{ href: "/notes/e-bhapa", label: "The whole story" }] },
  { slug: "four-leds", element: "earth", title: "Four LEDs", years: "2024 → 2026", role: "author", status: "graded again in 2026", repo: "fh1m/four-leds", summary: "A 2024 camera-and-Arduino rig, revisited as a delayed control loop. The later model asks what binary direction lights leave for the person to figure out.", notes: [{ href: "/notes/four-leds", label: "The whole story" }] },
  // Fire
  { slug: "dristy", element: "fire", title: "Dristy", years: "2026", role: "author", status: "on a bench, paused", repo: "fh1m/Dristy", commitsKey: "dristy", summary: "Open firmware for a K210 camera that answers with a number, not a video stream. 8 MiB of SRAM, placed by hand.", notes: [{ href: "/notes/dristy", label: "The whole story" }] },
  { slug: "den", element: "fire", title: "The Den", years: "always", role: "author", status: "in use daily", repo: "fh1m/.dotfiles", commitsKey: "den", summary: "Two machines, five panels, one keyboard: the workstation everything else is built on, kept in version control.", notes: [{ href: "/notes/workshop", label: "The workshop" }] },
  { slug: "pareidolia", element: "fire", title: "Pareidolia", years: "2023 → 2026", role: "author", status: "graded again in 2026", repo: "fh1m/pareidolia", summary: "What a 2001 face detector actually looks at: nine rectangles, and two backpacks.", notes: [{ href: "/notes/pareidolia", label: "The whole story" }] },
  { slug: "half-a-second", element: "fire", title: "Half a second", years: "2024 → 2026", role: "author", status: "graded again in 2026", repo: "fh1m/half-a-second", summary: "A tracker that narrated a bottle with two decimal places of confidence, measured against a Kalman filter.", notes: [{ href: "/notes/half-a-second", label: "The whole story" }] },
  { slug: "trust-issues", element: "fire", title: "Trust issues", years: "2023 → 2026", role: "author", status: "graded again in 2026", repo: "fh1m/trust-issues", summary: "How many lying readings a calibration survives: least squares leaves on the first lie.", notes: [{ href: "/notes/trust-issues", label: "The whole story" }] },
  { slug: "passless", element: "fire", title: "Passless", years: "2026", role: "author", status: "coursework", repo: "fh1m/passless", summary: "Sign in with a passkey instead of a password. A course project whose cryptography holds and whose account rules don't, and which says so.", line: "There’s no password. There is a hole, and I wrote it down.", notes: [{ href: "/notes/passless", label: "How it works and where it doesn’t" }] },
  { slug: "secure-p2p-chat", element: "fire", title: "Two terminals, one secret", years: "2026", role: "author", status: "coursework", repo: "fh1m/secure-terminal-p2p-chat", summary: "A terminal chat that starts in plain text on purpose, then encrypts, so you can watch the difference in Wireshark.", line: "A chat that starts out readable, so you can watch it stop.", notes: [{ href: "/notes/secure-p2p-chat", label: "What Wireshark sees" }] },
  { slug: "start-page", element: "fire", title: "Start page", years: "2023 – 2026", role: "author, on top of Tilde Enhanced", status: "in use daily", repo: "fh1m/start-page", summary: "A new tab that is a clock and a text box. One or two letters take you anywhere.", line: "A clock, a box to type in, and 21 places I keep going.", notes: [{ href: "/notes/workshop", label: "The workshop" }] },
  { slug: "nvim", element: "fire", title: "My editor", years: "2022 – 2023", role: "configuration", status: "kept for its screenshots", summary: "A Neovim setup, photographed seven times in the summer it kept changing.", line: "One summer, seven screenshots of the same editor.", notes: [{ href: "/notes/workshop", label: "The workshop" }] },
  { slug: "robot-class", element: "fire", title: "A robot class", years: "2026", role: "author", status: "open, and you can use it", repo: "fh1m/robot-class", summary: "A web page for whoever’s teaching robots to children of 10 to 15: five lessons, something to break in each, and an exam that consists of explaining it back.", line: "Five lessons. The exam is explaining it back.", notes: [{ href: "https://fh1m.me/robot-class/", label: "Take the class" }, { href: "/notes/the-same-gate-in-different-water", label: "Two long words, explained the same way" }] },
  { slug: "evals", element: "fire", title: "Checks for coding agents", years: "2026", role: "author", status: "public, tests run offline", repo: "fh1m/Agentic-Harness-Evals", summary: "Two small Python tools. One finds the exact line behind a claim. The other decides whether a robot's path stayed inside its limits.", line: "An average can pass a run that hit a wall.", notes: [{ href: "https://github.com/fh1m/Agentic-Harness-Evals", label: "The repository, with the example that fails" }] },
  { slug: "happy-little-trees", element: "fire", title: "Happy little trees", years: "2023 → 2026", role: "author", status: "graded again in 2026", repo: "fh1m/happy-little-trees", summary: "A decision tree that scored 100 % in 2023, asked a harder question.", line: "When does it stop learning and start painting every accident?", notes: [{ href: "/notes/happy-little-trees", label: "The whole story" }] },
  // Seeing
  { slug: "dhrubotara", element: "air", title: "Dhrubotara", years: "2025 → 2026", role: "author; feature matching by XFeat", status: "replay only", repo: "fh1m/dhrubotara", summary: "Show it a picture of where you want to be and it says which way to go. Tested on recorded and shifted images, never on a vehicle.", line: "Show it where you want to be. It says which way.", notes: [{ href: "/notes/dhrubotara", label: "Finding the way back to a picture" }] },
  { slug: "dhara", element: "air", title: "Dhara", years: "2025 → 2026", role: "author", status: "replay only", repo: "fh1m/dhara", summary: "An old visual-odometry field that said metres per second and stored metres. Replayed on a desk to see what that costs.", line: "It said metres per second. It was only metres.", notes: [{ href: "/notes/dhara", label: "The whole story" }] },
  { slug: "matra", element: "air", title: "Matra", years: "2026", role: "author", status: "controlled experiment", repo: "fh1m/matra", summary: "One camera can recover the shape of a room and not its size. Where the missing metre comes from, on made-up scenes with known answers.", line: "One camera can’t tell a room from a doll’s house.", notes: [{ href: "/notes/matra", label: "Where a metre comes from" }] },
  { slug: "comma-calib", element: "earth", title: "The comma.ai calibration challenge", years: "2023 to 2026", role: "the solver", status: "solved on the five marked videos", repo: "fh1m/comma-calib-challenge", summary: "comma.ai's public puzzle: work out which way a car is going from the dashcam alone. 7.32 % error on the five marked videos, by comma's own script, with no training.", line: "Which way is the camera crooked? 7.3 % wrong, after one minus sign.", notes: [{ href: "https://github.com/fh1m/comma-calib-challenge", label: "The solver and its answers" }, { href: "https://github.com/commaai/calib_challenge", label: "The challenge itself, by comma.ai" }] },
  { slug: "ekchokh", element: "air", title: "Ekchokh", years: "2025 → 2026", role: "author; the networks are other people’s", status: "corrected in December 2026", repo: "fh1m/ekchokh", summary: "What a robot can work out from one camera: how far, what, and which way it moved. For eleven months it was sure it was walking backwards.", line: "One eye. For eleven months it walked backwards.", notes: [{ href: "/notes/it-ran", label: "Three programs that ran and were wrong" }] },
  { slug: "northless", element: "earth", title: "Northless", years: "2026", role: "author", status: "the pod works, the clever part isn’t started", repo: "fh1m/northless", summary: "A thumbnail-sized sensor pod and a live map, for finding out how long you can know where you are after the satellites go.", line: "Where am I, when the satellites won’t say?", notes: [{ href: "https://github.com/fh1m/northless", label: "Try it with a pretend pod" }] },
  { slug: "radio-lab", element: "air", title: "Radio lab", years: "2026", role: "author", status: "it only listens", repo: "fh1m/radio-lab", summary: "146 million numbers from a TV dongle, forgotten for three months. There was a radio station in them, and it could check a clock.", line: "There’s a tone in your radio that nobody hears.", notes: [{ href: "https://github.com/fh1m/radio-lab", label: "Find the tone yourself" }] },
  { slug: "small-boards", element: "fire", title: "Two small boards", years: "2026", role: "author", status: "drawn, not made", repo: "fh1m/small-boards", summary: "My first two circuit boards. One’s an evening away from being ordered. The other’s document says it’s finished, and the checker found 255 things to say about that.", line: "One’s close. One’s lying about it.", notes: [{ href: "https://github.com/fh1m/small-boards", label: "Check them yourself" }] },
  { slug: "drowsy-driver", element: "earth", title: "The drowsy driver", heroAlt: "Four yellow and dark strips: the network’s answers for each picture. Only the last one, with both repairs, sets the alarm off, at 3.2 seconds", years: "2023 to 2026", role: "author", status: "graded again in 2026", repo: "fh1m/drowsy-driver", summary: "A camera that watches a driver and wakes them up. I made it the month I joined Duburi. In December 2026 I ran it again, on its own test clip, and it never went off.", line: "An alarm that watched a man fall asleep, and didn’t like to mention it.", notes: [{ href: "https://github.com/fh1m/drowsy-driver", label: "The alarm, repaired, with its tests" }] },
  { slug: "zondo", element: "earth", title: "Zondo", years: "2026", role: "author, on Seeed’s camera", status: "it worked on my desk", repo: "fh1m/zondo", summary: "A camera with a small brain. It finds people by itself, and instead of a picture it sends you one line.", line: "A camera that only tells you the answer.", notes: [{ href: "https://github.com/fh1m/zondo", label: "Try it without a camera" }] },
  { slug: "punctual-pi", element: "fire", title: "Punctual Pi", years: "2026", role: "author, on other people’s kernel", status: "built, not timed", repo: "fh1m/punctual-pi", summary: "A Raspberry Pi set up to be on time and not just quick: a real-time Linux, and two of its four cores kept back for the robot.", line: "Quick isn’t the same as on time.", notes: [{ href: "https://github.com/fh1m/punctual-pi", label: "The settings, and why each one’s there" }] },
  // Boards, with Rakibul Islam
  { slug: "hengla", element: "water", title: "Hengla", years: "2026 →", role: "contributor: depth, holding still, arrival", status: "its dive and hold have swum", repo: "Compasless/srot-control-board", summary: "The firmware on Arati's control board, 500 times a second. Rakibul Islam leads it and the board it runs on. My changes are in how it dives, holds and decides it has arrived.", line: "The reflexes. Rakibul’s board and firmware, with my dive in it.", notes: [{ href: "/notes/arati-depth-control", label: "Teaching it to hold a depth" }, { href: "/notes/arati-hold-anchor", label: "Teaching it to stay put" }] },
  { slug: "bondor", element: "water", title: "Bondor", years: "2026 →", role: "contributor: heartbeat, link, radio kill", status: "in use", repo: "Compasless/srot-ground-station", summary: "The desktop app that drives and watches the robot, led by Rakibul Islam. I worked on what happens when the person watching goes away.", line: "The window on the laptop, and what happens when it closes.", notes: [] },
  { slug: "srot-boards", element: "fire", title: "The small boards", years: "2026 →", role: "contributor; led by Rakibul Islam", status: "bench and pool", repo: "Compasless/srot_power_subsystem", summary: "A kill switch, a power board, a motor flasher and its web page: the parts between the battery and the propeller.", line: "Everything between the battery and the propeller.", notes: [{ href: "/notes/compasless-photon-to-thrust", label: "Camera to propeller, every layer" }, { href: "/notes/srot-power-and-hull", label: "Power, and what’s inside the hull" }] },
];

/** Numbers copied from sources (arati.json, READMEs, the TRUTH ledger); galleries are real media only. */
const extra: Record<string, Pick<Project, "place" | "figures" | "gallery">> = {
  durbin: { place: "dhaka",
    figures: [["86,456 of 86,456", "exposures in each camera, both kept in step for twelve minutes"], ["0 µs", "between left and right when one pulse opens both, 152 pictures at 30 Hz"], ["35 of 35", "tags found once the board had a two-bit border. Before that, none"]] },
  arati: { place: "arati",
    figures: [[`${aratiWater.controlHz} Hz`, "is how often the board checks itself"], [`${aratiWater.thrusters}`, "thrusters on the hull that swam"], [`${aratiWater.routeRuns} / ${aratiWater.routeRuns}`, "runs finished on 18 December 2026"], [`${aratiWater.untetheredSeconds} s`, "with no cable, in the film we sent in"]],
    gallery: [["/media/arati/perception-preview.webp", "Old pool footage from Mirpur. I ran Arati’s detector over it later."], ["/media/arati-docs/hud_murky.webp", "Murky water, replayed through an earlier version of the operator’s screen."], ["/media/arati/flow-lab.webp", "A page for playing with how a camera feels motion."], ["/media/arati-docs/arati-plan.webp", "The final hull from above, with its lid off."]] },
  duburi: { place: "irvine",
    figures: [["8th / 58", "RoboSub 2025"], ["8th / 58", "RoboSub 2026"], ["4,083 → 6,234", "best round, points"], ["Sep 2023", "I joined the vision team"]],
    gallery: [["/media/arati-docs/team-bd-flag.webp", "Walking in with the flag of Bangladesh."], ["/media/arati-docs/robosub-tent.webp", "The pit. Most of RoboSub happens under a tent."], ["/media/arati-docs/pool-dual-auvs.webp", "Two vehicles in the pool. Both the programme’s."], ["/media/arati-docs/robosub-torpedo.webp", "The vehicle’s own camera at RoboSub, facing the torpedo board. The boxes and the display are today’s Arati detector, run on that footage later."], ["/media/arati-docs/robosub-octagon.webp", "The same camera looking up at the octagon. Today’s detector finds it at 0.91."], ["/media/duburi/pool-test.webp", "On the deck, dry, which is where vehicles spend most of their lives."], ["/media/duburi26/team-flag.webp", "BRACU Duburi with the flag. Photo: BRACU Duburi."], ["/media/duburi26/tent-brief.webp", "Under the tent at RoboSub 2026, before a run. Photo: BRACU Duburi."]] },
  batighor: { place: "arati", figures: [["1", "pilot at a time. Anybody can press STOP"], ["3 s", "of silence and the pilot loses the helm"], ["0", "things to install on the laptop"]] },
  kutum: { place: "arati", figures: [["70 %", "of the processor idle, with two cameras and two detectors running"], ["44 s", "to build everything from clean"], ["1", "computer burned to learn all this"]] },
  "arati-sim": { place: "arati",
    figures: [["13", "competition courses"], ["Real", "control code from the board, compiled for a laptop"], ["Not yet", "the mission that steers by camera"]],
    gallery: [["/media/arati-docs/water-clear.webp", "Clear water."], ["/media/arati-docs/water-murky.webp", "The same gate, one turbidity parameter later."], ["/media/arati/sim-slalom.webp", "Slalom."], ["/media/arati/sim-bins-torpedo.webp", "Bins and torpedo."]] },
  rupsha: { place: "khulna",
    figures: [["~3 %", "too long, when it guesses the distance"], ["4.5 m", "where it still sees the marker every time"], ["8 m", "where it never does"], ["0", "metres driven outdoors, so far"]],
    gallery: [["/media/rupsha/range.svg", "A 20 cm tag, a 70° lens: seen every frame at 4.5 m, never at 8."], ["/media/rupsha/rupsha-failsafe.svg", "An earlier six-wheeled version: the Pi goes quiet and the board stops 3.6 s later."], ["/media/rupsha/rupsha-split.svg", "The earlier version again, with a Pixhawk where the small board goes now."], ["/media/rupsha/rupsha-states.svg", "One marker leg, four states."]] },
  dristy: { place: "dhaka",
    figures: [["22 bytes", "for a whole tracking message"], ["8 MiB", "of memory, arranged by hand"], ["Sep 2026", "paused"]],
    gallery: [["/media/dristy/k210-budget.webp", "8 MiB, every byte accounted for."], ["/media/dristy/motion.webp", "Motion, at 99."], ["/media/dristy/colour.webp", "Colour blobs."]] },
  den: { place: "dhaka",
    figures: [[commitCount("den"), "commits"], ["2", "machines"], ["5", "panels"]],
    gallery: [["/media/den/den-layout.webp", "The layout: two machines, five panels."], ["/media/den/radio-lab.webp", "The radio lab panel."], ["/media/notes/nvim-2022-07-05.webp", "The editor in July 2022."], ["/media/notes/nvim-2022-10-12.webp", "Three months later."]] },
  "e-bhapa": { place: "dhaka",
    figures: [["1", "night to build"], ["−255 → 1", "what I asked for, and what it heard"], ["87 %", "of a simulated run spent against a wall"]],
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
};
/** The lead photo per project, chosen by looking at each image (see DESIGN.md). */
const heroes: Record<string, [string, string]> = {
  arati: [aratiWater.image, aratiWater.imageAlt],
  duburi: ["/media/arati-docs/robosub-deploy.webp", "Deploying the vehicle at RoboSub"],
  batighor: ["/media/batighor/batighor.webp", "Batighor’s first screen: both cameras with boxes drawn on them, the big red STOP, SURFACE and DISARM keys, and the hull turning in 3D"],
  "arati-sim": ["/media/arati/sim-gate-course.webp", "The simulated gate course"],
  rupsha: ["/media/rupsha/rupsha-approach.svg", "Where the camera stops: side view of the rover approaching a tag"],
  dristy: ["/media/dristy/object.webp", "On-device detection on the K210's LCD: tvmonitor 61%"],
  den: ["/media/den/arete-main.webp", "The main screen of Arete, the laptop"],
  "e-bhapa": ["/media/e-bhapa/robot-preview.webp", "The real 2024 E-Bhapa robot: ultrasonic head and four-wheel chassis"],
  aerd: ["/media/aerd/cover.webp", "The AERD team outdoors with a balloon"],
  "mongol-tori": ["/media/lab/keyboard-detail.webp", "Detected keyboard keys and the typing mechanism’s threaded tip"],
  "green-at-depth": ["/media/notes/green-at-depth-filmstrip.webp", "The green arrow, sunk metre by metre"],
  "interview-bottle": ["/media/notes/interview-bottle-dry_vs_3m-readable.webp", "The 2023 detector on photos it hadn’t learned from: dry, and through three metres of pretend water"],
  "four-leds": ["/media/notes/four-leds-one_try.webp", "Bang-bang versus proportional, error over time"],
  pareidolia: ["/media/notes/pareidolia-rerun.webp", "The 2023 detector re-run on a webcam frame"],
  "half-a-second": ["/media/notes/half-a-second-run-2024-1.webp", "A tracked bottle, 2024"],
  "trust-issues": ["/media/notes/trust-issues-thirty.webp", "A calibration with lying readings"],
};
/** The live instrument on each project page: [bench id, title, hint]. */
const benches: Record<string, [string, string, string]> = {
  gimbal: ["gimbal", "Hold a rocket upright against the wind", "Push it, then tune it."],
  "mongol-tori": ["ik-arm", "Send the arm somewhere", "Compare where the maths puts it with where whole degrees do."],
  "e-bhapa": ["ebhapa", "Three versions of one bad night", "The original, the original with its wiring fixed, and one that thinks."],
  "four-leds": ["delay", "Be a quarter of a second late", "Drag the delay and watch the aim."],
  "trust-issues": ["liars", "Add some liars", "Two methods, the same readings."],
  pareidolia: ["haar", "The nine features a 2001 face detector checks first", "Point at one."],
  "green-at-depth": ["colour-depth", "Sink a colour card", "Drag the depth. Red goes first."],
  duburi: ["robosub", "Where the RoboSub points came from", "Pick a year, point at a task."],
  arati: ["hull", "Arati’s final hull, from our CAD of 22 December 2026", "Pull it apart. Drag to turn it."],
};
/** One line per track, in the voice, and the one number that matters. Every claim is sourced above or in the notes. */
const tracks: Record<string, [string, string]> = {
  aerd: ["Rockets: the only place a bug becomes a debris field.", "2023–25"],
  durbin: ["Two eyes that blink together. The name means telescope, or binoculars.", "bench"],
  gimbal: ["A filter with no memory, holding a rocket upright. Mostly.", "2 gists"],
  meghdhut: ["Smudge its lens and see if it owns up. Simulation only.", "private"],
  duburi: ["From vision subteam to engineering lead. Water grades on a curve.", "8th / 58, twice"],
  arati: ["A small robot that swam its route five times out of five. No cable, nobody steering.", "18 Dec 2026"],
  batighor: ["A lighthouse. It watches the water and tells you what it sees.", "15 tabs"],
  kutum: ["The robot’s computer. The last one caught fire.", "5 files"],
  "arati-sim": ["A pool that never closes. It isn’t wet, either.", "13 courses"],
  "green-at-depth": ["Sink a green arrow until the threshold starts seeing things.", "graded again in 2026"],
  "interview-bottle": ["The test set was the training set. I graded myself and passed.", "graded again in 2026"],
  rupsha: ["A rover that has only ever driven inside a computer. It says so on the label.", "0 FIELD claims"],
  "mongol-tori": ["A key label is not a coordinate. A coordinate is not a keypress.", "URC 2025"],
  "e-bhapa": ["Built in one night. The drive adapter had other plans.", "−255 → 1"],
  "four-leds": ["Four directions. The person supplies the brakes.", "250 ms assumed"],
  dristy: ["A camera that answers with a number, in 8 MiB.", "8 MiB"],
  den: ["Two machines, five panels, one keyboard. Where everything else happens.", `${commitCount("den")} commits`],
  pareidolia: ["A 2001 face detector checks nine rectangles. Two backpacks passed.", "9 features"],
  "half-a-second": ["Two decimal places of confidence, half a second late.", "0.5 s"],
  "trust-issues": ["Least squares believes everyone. One liar is enough.", "1 liar"],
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
