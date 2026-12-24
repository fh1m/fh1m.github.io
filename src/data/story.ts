/**
 * Downstream: the story as a river, source to sea. Chronological. Every chapter names
 * its sources; team chapters split what I did / what the team did / what others did.
 * Binding constraints: fh1m-rebuild TRUTH_LEDGER and MEDIA_AUDIT (see PLAN.md, revision 2026-11-16).
 */
import { aratiWater } from "./facts";

export type Domain = "water" | "air" | "ground" | "sight" | "time" | "workshop";

export interface Media { src: string; alt: string; caption: string; tier: "Own" | "Bench" | "Sim" | "Team" | "Doc" | "Water" | "CAD" | "Replay"; wide?: boolean; film?: string }
export interface Split { me: string; team?: string; others?: string }
export interface Chapter {
  id: string;
  n: number;
  when: string;
  bn: string;          // the Bangla marker for this reach of the river
  bnGloss: string;     // what it means
  domain: Domain;
  title: string;
  kicker: string;
  body: string[];      // inline HTML allowed: <a>, <em>, <span class="k ...">
  split?: Split;
  media: Media[];
  benches?: { key: string; title: string }[];
  notes: { href: string; label: string }[];
  lesson: string;      // one line: what the water taught here
  /** Two numbers, side by side, in his own words. */
  numbers?: { says: string; two: [string, string][]; end: string };
  heritage?: { bn: string; who: string; more: string; line: string; href: string };  // Bangladesh’s engineering heritage, one poetic link
}

export const chapters: Chapter[] = [
  {
    id:"origin", n:-1, when:"Childhood", bn:"শুরু", bnGloss:"the beginning", domain:"workshop",
    title:"Before there was a codebase",
    kicker:"Remote-control cars, then anything with a circuit.",
    body: [
      "If it had a battery, I opened it. Mostly remote control cars. I wanted to know which bit was listening to the remote, and what it said to the wheels.",
      "I still do it. The parts now include software, sensors and other people’s firmware, and I still don’t like adding to a thing until I can explain it.",
    ],
    media:[],
    benches: [{ key: "t-toy", title: "Which bit’s listening?" }],
    notes:[{href:"/notes/workshop",label:"The tools that came later"}],
    lesson:"Open it up. Find out what actually makes it move.",
  },
  {
    id: "source", n: 0, when: "2021 to 2022", bn: "উৎস", bnGloss: "the source", domain: "workshop",
    title: "The source",
    kicker: "Every river starts as something you could step over.",
    body: [
      "My first job was a web internship at Thinkit in 2021. I moved a back end to MongoDB and fixed a pile of front-end bugs. It was the first time somebody else depended on code of mine.",
      "In 2022 I ran my college’s ICT club, wrote scripts for my Arch laptop, and took photographs of my text editor as it grew, the way some people do with a plant.",
    ],
    media: [
      { src: "/media/notes/nvim-2022-07-05.webp", alt: "A Neovim editor in July 2022 with a file tree and a code buffer", caption: "<b>July 2022.</b> The editor, early.", tier: "Own" },
      { src: "/media/notes/nvim-2022-10-12.webp", alt: "Neovim in October 2022 with split buffers and a darker theme", caption: "<b>October 2022.</b> Three months of opinions later.", tier: "Own" },
    ],
    notes: [{ href: "/notes/workshop", label: "The workshop" }],
    lesson: "If a tool annoys you, open it up.",
  },
  {
    id: "sky", n: 1, when: "Feb 2023 to Feb 2025", bn: "আকাশ", bnGloss: "sky", domain: "air",
    title: "Something that has to leave the ground",
    kicker: "Rockets taught me what control is for.",
    body: [
      "In February 2023 I joined Amateur Experimental Rocketry Dhaka. I predicted where rockets would go, checked that against where they went, worked on the parachute, and bought things. I also led the first version of a flight computer for a drone with one wing.",
      "Then, at BRAC University’s LASSET lab, I built a controller that tilts a rocket motor to keep it upright. It’s a broom on a fingertip. A good controller isn’t clever. It’s patient, many times a second. Try it: <em>P only</em>, then <em>add D</em>, then <em>add I</em>.",
    ],
    split: { me: "Trajectories, parachute, buying things, the first monocopter flight computer, and the gimbal controller at LASSET.", team: "The hybrid engine, which <a href=\"https://www.thedailystar.net/campus/news/first-hybrid-rocket-engine-bangladesh-tested-successfully-3418016\">The Daily Star reported</a> as the first in Bangladesh, and the weather balloon.", others: "AIUB’s research centre hosted the work." },
    media: [
      { film: "engine-test", src: "/media/archive/engine-test.webp", alt: "A hybrid rocket engine firing on a test stand at night", caption: "The team’s engine, not mine. My part was where the rocket goes next.", tier: "Team" },
      { src: "/media/aerd/cover.webp", alt: "The AERD team outdoors in front of a white weather balloon and a launch banner", caption: "Balloon day.", tier: "Team" },
      { src: "/media/aerd/mou-03.webp", alt: "Eight people shaking hands over a signed AIUB and AERD agreement", caption: "Signing with AIUB. Suddenly we were official.", tier: "Team" },
    ],
    benches: [{ key: "gimbal", title: "Keep it upright in the wind" }],
    notes: [{ href: "/notes/rockets", label: "Before the water, a rocket" }],
    lesson: "A controller isn’t clever. It’s patient.",
  },
  {
    id: "water", n: 2, when: "Since Sep 2023", bn: "জল", bnGloss: "water", domain: "water",
    title: "The day the water started grading me",
    kicker: "No radio, no GPS, and nobody to explain yourself to.",
    body: [
      "In September 2023 I joined BRACU Duburi, Bangladesh’s underwater robot team, as a junior on vision. Two months later I had forty lines of code that found green arrows by asking every pixel whether it was green. It worked beautifully, on my desk.",
      "Water eats colour, and red goes first. Sink the card below and watch my code go wrong. Before it goes blind, it starts seeing an orange post as a green arrow.",
      "That autumn I also made a face detector that turned out to be a backpack detector, and passed the team’s entry task using a test I’d accidentally given it the answers to. I came back in 2026 and graded all of it again.",
    ],
    split: { me: "The vision experiments: detectors, datasets, and grading them again.", team: "Duburi’s vehicles: mechanics, electronics and control." },
    media: [
      { src: "/media/notes/green-at-depth-desk-2023-arrow.webp", alt: "A 2023 screenshot: a hollow green arrow outlined by a colour threshold, plus green reflections", caption: "<b>November 2023.</b> The file was called arrow detection. It detected green.", tier: "Own" },
      { src: "/media/notes/pareidolia-rerun.webp", alt: "A 2023 webcam frame rerun through a Haar cascade: one box on a face, one on two backpacks", caption: "My first face detector, rerun in 2026: one face, two backpacks.", tier: "Own" },
      { src: "/media/notes/interview-bottle-dry_vs_3m-readable.webp", alt: "Four validation bottle photographs with prediction boxes and readable score labels, beside their synthetically transformed counterparts", caption: "The interview detector, graded again. Dry on the left, three metres of simulated water on the right.", tier: "Own", wide: true },
    ],
    benches: [{ key: "colour-depth", title: "Sink a colour card" }],
    notes: [
      { href: "/notes/green-at-depth", label: "Green, at depth" },
      { href: "/notes/pareidolia", label: "Pareidolia" },
      { href: "/notes/interview-bottle", label: "The interview bottle" },
      { href: "/notes/why-radar-doesnt-work-underwater", label: "No radio below the surface" },
    ],
    lesson: "The first failure is a hallucination, not blindness.",
    heritage: { bn: "জগদীশচন্দ্র বসু", who: "Jagadish Chandra Bose", more: "More about Bose and his radio", line: "Born in Mymensingh in 1858, he was generating millimetre-wave radio in 1895, before most of the world had heard of radio. A hundred and thirty years later, salt water still eats those waves within centimetres. Some problems you inherit with the river.", href: "https://en.wikipedia.org/wiki/Jagadish_Chandra_Bose" },
  },
  {
    id: "cat", n: 3, when: "2024", bn: "বিড়াল", bnGloss: "cat", domain: "ground",
    title: "Small machines, big lessons",
    kicker: "Six hours, no team, one ultrasonic sensor, and a campus cat for a role model.",
    body: [
      "February 2024, a contest. The team bailed, the last servo burnt out and the cupboard was empty. That left a chassis, an Arduino, one sensor on a stalk, and a night. I named the robot after Bhapa, the campus cat, who has her own university ID and better obstacle avoidance.",
      "Two years later I read the code properly. The robot in my README had never turned and never reversed. Watch <em>v1</em> find a wall and commit to it. Then press <em>v2</em>.",
      "The same year I made a laptop narrate a bottle (<em>“probably move to right with speed of 98.41 px/s”</em>) and used four LEDs to tell a person which way to move a camera. Both were control problems. I just hadn’t noticed.",
    ],
    media: [
      { src: "/media/e-bhapa/bhapa.webp", alt: "Bhapa, the BRAC University campus cat, wearing a student ID", caption: "<b>Bhapa.</b> Has her own university ID.", tier: "Own" },
      { src: "/media/e-bhapa/robot-preview.webp", alt: "The upright E-Bhapa robot: a 4WD acrylic chassis with an ultrasonic sensor on a stalk", caption: "<b>E-Bhapa.</b> Looks identical, wow.", tier: "Own" },
      { src: "/media/notes/half-a-second-run-2024-1.webp", alt: "A 2024 webcam frame: a bottle in a blue tracking box with a narrated speed", caption: "<b>2024.</b> Two decimal places of confidence.", tier: "Own" },
    ],
    benches: [{ key: "ebhapa", title: "E-Bhapa in a room" }, { key: "delay", title: "Four LEDs, one person, 250 ms late" }],
    notes: [
      { href: "/notes/e-bhapa", label: "E-Bhapa" },
      { href: "/notes/four-leds", label: "Four LEDs" },
      { href: "/notes/half-a-second", label: "Half a second" },
    ],
    lesson: "Wiring was the bug. The rule was the design mistake.",
  },
  {
    id: "ground", n: 4, when: "Dec 2024 to May 2025", bn: "মাটি", bnGloss: "earth", domain: "ground",
    title: "A rover arm that types",
    kicker: "The robot had to use a keyboard. So do I, and I’m not that good at it.",
    body: [
      "From December 2024 I worked on BRACU Mongol-Tori’s rover, on the part that types. A person could line the arm up on Q. After that it had to find the other keys by itself.",
      "I wrote the arm’s maths, the camera that finds the keys, the bit that reads them, and the dataset behind it. The maths is right. The servos only move in whole degrees. Compare the two below and see how far apart they land.",
    ],
    split: { me: "The arm’s maths, the camera unit, reading the keys, the dataset, a calibration screen and a simulator.", team: "The rover, its drive and its science kit. <a href=\"https://www.bracu.ac.bd/news/brac-universitys-mongol-tori-team-ranks-among-global-top-10-university-rover-challenge-2025\">BRAC University reported</a> a global top 10 at URC 2025." },
    media: [
      { src: "/media/lab/keyboard-detail.webp", alt: "Detected keyboard keys with a threaded metal tip in front of F", caption: "What the camera saw, and the finger it types with.", tier: "Bench" },
    ],
    benches: [{ key: "ik-arm", title: "Send the arm somewhere" }],
    notes: [{ href: "/notes/rovers", label: "The arm, joint by joint" }],
    lesson: "Finding a key, reaching it and pressing it are different interfaces.",
  },
  {
    id: "current", n: 5, when: "2024 to 2026", bn: "স্রোত", bnGloss: "current", domain: "water",
    title: "Two RoboSubs and a certificate",
    kicker: "It’s hard to argue with a pool.",
    body: [
      "In 2024 our film and our report got us into the semi-finals. Then the country was in an emergency, and we never got on the plane. In 2025 I led the vision group and we came eighth of 58. In 2026 I led engineering, our best round was 53 % higher, and we came eighth. I left that September. I kept the pictures.",
      "In 2025 all 25 of our training runs scored 0.995, which is very nearly perfect. On video from the competition, the gate model found the gate in <span class=\"k fail\">1.5 %</span> of frames. Real water was 3.7 times blurrier, and we’d never shown the model a blurred picture. Chasing that kind of gap became the work, and part of a paper with the team: <a href=\"https://openreview.net/forum?id=qiFAySNAsW\"><em>Color is Also Class Evidence</em></a>.",
      "From October 2025 to February 2026 I also worked at Dubotech, on sonar firmware and navigation. I wanted to know what a sonar was saying before somebody turned it into a picture. I got as far as understanding it. I didn’t finish replacing it.",
    ],
    numbers: { says: "Two numbers tell my story badly.", two: [["1.81", "My university CGPA."], ["8th", "Our RoboSub finish. Twice."]], end: "Both true." },
    split: { me: "2024, vision. 2025, leading vision. 2026, leading engineering, until September.", team: "The vehicles, their mechanics and electronics, the control and mission code that flew them, and the 2025 Entrepreneurship award." },
    media: [
      { src: "/media/archive/duburi-dry-land.webp", alt: "A Duburi vehicle on a beach: a black octagonal hull with a round camera port, red latches and six visible thrusters", caption: "Duburi 4.2, nearer the sea than it was designed for. Built by the team.", tier: "Team" },
      { film: "gate-2024", src: "/media/archive/gate-2024.webp", alt: "A gate under water with two arrows on it, boxed and named by a detector", caption: "July 2024. It’s reading the arrows. Or so I thought. Film: BRACU Duburi.", tier: "Water" },
      { film: "heading-lock", src: "/media/archive/heading-lock.webp", alt: "A Duburi vehicle holding its heading in a pool", caption: "The first time it held a heading. Undated, but I kept the file name.", tier: "Water" },
      { src: "/media/duburi/team-pool.webp", alt: "About forty people in matching navy shirts beside a diving pool, with two underwater robots in front", caption: "This many people, two robots. Photo: BRACU Duburi.", tier: "Team" },
      { src: "/media/duburi26/tent-laptops.webp", alt: "The Duburi team working at laptops under the competition tent", caption: "Between runs. The results table leaves this out. Photo: BRACU Duburi.", tier: "Team", wide: true },
      { src: "/media/archive/dubomini-cutaway.webp", alt: "Dubomini CAD render with internal electronics visible through its lid", caption: "Dubomini, the small one. Render: BRACU Duburi.", tier: "Team" },
      { src: "/media/archive/duburi-pool-03.webp", alt: "The Duburi vehicle in a swimming pool during a test", caption: "A quiet minute in the pool.", tier: "Water" },
      { src: "/media/certs/robosub-2024.webp", alt: "Certificate of participation, 27th RoboSub, August 2024, Irvine", caption: "2024. We’d qualified. We didn’t get to go.", tier: "Doc" },
      { src: "/media/certs/robosub-2025.webp", alt: "Certificate of participation, 28th RoboSub, August 2025", caption: "28th, 2025.", tier: "Doc" },
      { src: "/media/certs/robosub-2026.webp", alt: "Certificate of participation, 29th RoboSub, July 2026, Irvine", caption: "29th, 2026.", tier: "Doc" },
    ],
    benches: [{ key: "robosub", title: "Where the points came from" }],
    notes: [
      { href: "/notes/duburi", label: "How Duburi learned to see" },
      { href: "/notes/the-frame-age-problem", label: "The frame-age problem" },
      { href: "/notes/tracking-without-detection", label: "Tracking without detection" },
      { href: "/notes/the-2025-workbench", label: "The versions between campaigns" },
      { href: "/notes/reading-the-ping360", label: "Reading a sonar" },
      { href: "/notes/dhrubotara", label: "Dhrubotara" },
      { href: "/notes/matra", label: "Matra" },
      { href: "/notes/dhara", label: "Dhara" },
    ],
    lesson: "Reality must take precedence over public relations.",
    heritage: { bn: "সত্যেন্দ্রনাথ বসু", who: "Satyendra Nath Bose", more: "More about the other Bose", line: "In 1924, teaching at Dhaka University, he counted light particles a new way and posted the paper to Einstein. Every boson carries his name. Counting honestly, from Dhaka, has a precedent.", href: "https://en.wikipedia.org/wiki/Satyendra_Nath_Bose" },
  },
  {
    id: "arati", n: 6, when: "Since Apr 2026", bn: "আরতি", bnGloss: "Arati, hope", domain: "water",
    title: "Arati",
    kicker: "What would we build if every layer was ours?",
    body: [
      "Rakibul Islam and I had just left a team we loved. We named the robot after Arati in Satyajit Ray’s <i>Mahanagar</i>, who takes the same resignation letter to work twice. The second time, the decision is hers. <a href=\"https://compasless.github.io/arati_ws/why-arati.html\">Why Arati</a>.",
      "Rakibul leads the vehicle, the board and its firmware. I write what it sees and what it decides, and I contribute to the firmware for diving, turning and holding still.",
      "In December we drove it by hand on ropes, then let go. On the night we filmed it, it ran its route <a href=\"/notes/arati-water-tests/\">five times out of five</a>, steering by depth, heading and a clock. It wasn’t using its cameras yet. That’s next.",
      "The hull below is the final one, from our CAD of 22 December. The one that swam came before it. Both have seven thrusters.",
    ],
    split: { me: "The autonomy, the operator’s tools, power telemetry, and changes to how the board dives and holds.", others: "Rakibul Islam led the vehicle hardware and the SROT platform, including Hengla and Bondor." },
    media: [
      { src: aratiWater.image, alt: aratiWater.imageAlt, caption: "18 December 2026. No cable, and nobody steering.", tier: "Water", wide: true },
      { src: "/media/arati/perception-preview.webp", alt: "Recorded Mirpur pool footage with a later detector overlay around a gate", caption: "Old footage from Mirpur. I ran Arati’s detector over it later.", tier: "Replay" },
      { src: "/media/arati-docs/arati-iso.webp", alt: "Arati’s final hull in CAD: a long red body with two swept black wings", caption: "The final hull, in CAD. It hasn’t swum yet.", tier: "CAD" },
    ],
    benches: [{ key: "hull", title: "Take the hull apart" }],
    notes: [
      { href: aratiWater.href, label: "Three nights to swim untethered" },
      { href: "/notes/arati", label: "Arati, the tour" },
      { href: "/notes/the-engine-room", label: "The engine room" },
      { href: "/notes/arati-sim", label: "The pool we built" },
      { href: "/notes/the-71-transposes", label: "The 71 transposes" },
    ],
    lesson: "A capability is only real if the path to it is.",
    heritage: { bn: "ফজলুর রহমান খান", who: "Fazlur Rahman Khan", more: "More about Khan and his towers", line: "Born in Dhaka in 1929, he made skyscrapers tall by making structure the decision rather than the decoration: the tube. Arati’s board and computer split is the same kind of choice, at a smaller scale.", href: "https://en.wikipedia.org/wiki/Fazlur_Rahman_Khan" },
  },
  {
    id: "dristy", n: 7, when: "Sep 2026", bn: "দৃষ্টি", bnGloss: "sight", domain: "sight",
    title: "A camera that answers with a number",
    kicker: "The newest picture is the only one that matters.",
    body: [
      "Dristy is a small camera that does its own looking. It has 8 MiB of memory, and I arranged it by hand. It doesn’t send video. It sends where the thing is.",
      "It’s Arati’s idea again, only smaller: keep the slow thinking away from whatever has to be on time.",
      "Every detector I’ve trained is descended from one made in 2001. These are the first nine questions it asks, put to my own face from 2023.",
    ],
    media: [
      { src: "/media/dristy/object.webp", alt: "The K210 camera’s own LCD: a laptop boxed and labelled tvmonitor 61 percent", caption: "It’s a laptop. The camera was 61 % sure it was a TV.", tier: "Bench" },
      { src: "/media/dristy/colour.webp", alt: "The same camera outlining patches of colour", caption: "Ask it where the colour is.", tier: "Bench" },
      { src: "/media/dristy/motion.webp", alt: "The same camera marking what moved", caption: "Ask it what moved.", tier: "Bench" },
    ],
    benches: [{ key: "haar", title: "The first nine questions" }],
    notes: [{ href: "/notes/dristy", label: "Dristy" }, { href: "/notes/nobody-asked-what-the-camera-decided", label: "What the camera decided" }],
    lesson: "Freshness beats throughput.",
  },
  {
    id: "rupsha", n: 8, when: "Since Oct 2026", bn: "রূপসা", bnGloss: "Rupsha, upstream", domain: "ground",
    title: "Upstream, on dry land",
    kicker: "The same idea with wheels on.",
    body: [
      "Rupsha is the river that runs past Khulna. It’s also a small rover: a Raspberry Pi that thinks, and a board that owns the wheels and stops them if the Pi goes quiet.",
      "It has only driven in a simulator. There, it sees a marker every time from 4.5 metres, sometimes from 6 and never from 8, and it parks 1.69 metres away from it. The chassis is being built. Then it gets to meet some actual ground.",
    ],
    media: [
      { src: "/media/bench/rupsha-card.webp", alt: "Rupsha drawn in 3D: a small rover with a camera mast, on a turntable", caption: "Rupsha, as drawn. The real chassis is on its way.", tier: "CAD" },
      { src: "/media/rupsha/range.svg", alt: "How far a 20 cm tag is seen: never at 8 m, flickering at 6 m, every frame at 4.5 and 3 m", caption: "Tag range, in simulation.", tier: "Sim", wide: true },
      { src: "/media/rupsha/rupsha-split.svg", alt: "The split between the Pi and the board in the rover stack", caption: "An earlier version of the same split: one computer thinks, the other drives.", tier: "Own" },
    ],
    notes: [],
    lesson: "Nothing is FIELD until it has been outdoors.",
    heritage: { bn: "মহানগর", who: "Satyajit Ray, from Narendranath Mitra", more: "Why she’s called Arati", line: "In Mahanagar (1963), Arati sells door to door, finds she is good at it, and resigns for a colleague her boss has wronged. Thousands queued in Dhaka to see it in 1964. The underwater project took her name when two engineers began again.", href: "https://compasless.github.io/arati_ws/why-arati.html" },
  },
  {
    id: "den", n: 9, when: "Always", bn: "ঘর", bnGloss: "home", domain: "workshop",
    title: "The Den",
    kicker: "read. derive. build. break. repeat.",
    body: [
      "Arete is the laptop that goes out. Homie is the PC that stays home. Together they’re five panels and one keyboard, in a great deal of hot pink. Zondo, my illustrated desk buddy, lives on the desktop and watches.",
      "The little tools live here too: a new-tab page that takes me places in one letter, a passkey login from a course, and a chat you can read in Wireshark right up until you can’t. Try the new tab.",
    ],
    media: [
      { src: "/media/den/den-layout.webp", alt: "The Digital Den layout: two laptop displays, the home PC display, the ScreenPad, and a pixel avatar typing", caption: "Two machines, five panels, one keyboard.", tier: "Own", wide: true },
      { src: "/media/den/arete-upper.webp", alt: "Obsidian with a rendered calibration equation and a connected canvas", caption: "Turning “I think” into something testable.", tier: "Own" },
    ],
    benches: [{ key: "query", title: "A new tab that takes a key" }],
    notes: [
      { href: "/notes/workshop", label: "The workshop" },
      { href: "/notes/passless", label: "Passless" },
      { href: "/notes/secure-p2p-chat", label: "What Wireshark sees" },
    ],
    lesson: "A setup you can’t rebuild is a setup you’re afraid to change.",
  },
  {
    id: "mohona", n: 10, when: "Now", bn: "মোহনা", bnGloss: "the river mouth", domain: "time",
    title: "Open water",
    kicker: "Hope is the decision to keep working on the better version while the current one is still broken.",
    body: [
      "I left BRAC University in September 2026, on principle, and kept building. I’m studying computer science at UIU now.",
      "Next, Arati has to use its eyes in the water, and Rupsha has to go outside. Below is every day of my GitHub year. It counts typing, not hours in the pool.",
      "We might fail. Fine. In the act of doing, I find the meaning of being.",
    ],
    media: [],
    benches: [{ key: "recorder", title: "My year, one square a day" }],
    notes: [{ href: "/log", label: "The full log" }, { href: "/cv", label: "Résumé" }],
    lesson: "The river keeps going.",
  },
];
