/**
 * How I think: real faults, replayed. Everything a check "finds" is what the linked commit says it found; nothing is made up to fill a choice.
 * To add a case: give it a drawing in components/Chair.tsx under the same id, and a commit.
 */
export interface Check { ask: string; finds: string; right?: true }
export interface Case { id: string; tab: string; picto: string; title: string; scene: string; ask: string; checks: Check[]; cause: string; rule: string; commit: string; lesson: string }
const C = (h: string) => `https://github.com/Compasless/arati_ws/commit/${h}`;
export const cases: Case[] = [
  { id: "backwards", tab: "It goes backwards", picto: "duburi", title: "Forward is back. Left is right. And it flips over.",
    scene: "August 2026, in the water. Every direction on the stick does the opposite. Switch on self-levelling and the whole robot rolls onto its back. Every motor was tested beforehand, and passed.",
    ask: "What do you look at first?",
    checks: [
      { ask: "The motion sensor. It’s in sideways.", finds: "In manual mode the stick goes straight to the motors. The sensor isn’t involved, and it’s still backwards. So it can’t be the sensor." },
      { ask: "Level it again. It’s off.", finds: "Same problem. Manual mode never reads the level, so levelling it again can’t fix manual mode." },
      { ask: "The motors. Yes, the ones that passed.", finds: "The motor test talks to each motor directly and skips the part that decides who pushes which way. It proves they spin. It was never asked about direction.", right: true },
    ],
    cause: "One sign was wrong, everywhere at once. Self-levelling pushed the wrong way too, so every correction made it worse. The fix was a setting.",
    rule: "Look for the one cause that explains everything. Then find the test that rules out half the list.", commit: C("9470355"), lesson: "every-axis-reversed" },
  { id: "empty", tab: "It sees nothing", picto: "see", title: "Everything says it’s fine. It hasn’t seen a thing.",
    scene: "The camera sends thirty pictures a second. The program is up and answers questions. Its log says it has looked at 300 pictures. It has found nothing in any of them.",
    ask: "Where’s the fault?",
    checks: [
      { ask: "The messages are getting lost.", finds: "Two fresh programs talked to each other perfectly on the same setup. 145 messages, all delivered." },
      { ask: "The settings don’t match.", finds: "Both ends agreed on every setting. That was the annoying part. Everything I asked said yes." },
      { ask: "Did it ever load anything to look with?", finds: "No. The last program was still holding the vision chip, so the model never opened. It logged one error, carried on, and threw away every picture in silence.", right: true },
    ],
    cause: "And the 300? The counter went up before the looking, not after. It was counting pictures it had thrown away.",
    rule: "If a part can’t do its job, it should stop. Standing there looking healthy is worse.", commit: C("82c4e70"), lesson: "a-detector-with-no-model" },
  { id: "blur", tab: "It’s all blurry", picto: "dristy", title: "It can’t find a chessboard held right in front of it.",
    scene: "I’m calibrating a camera by waving a printed chessboard at it. It barely finds the board, and every picture is smeared.",
    ask: "What would you change?",
    checks: [
      { ask: "The detector. Get a better one.", finds: "I tried five setups on 21 real pictures. The one we already had won, at 76 %. A better detector was the obvious move, and it was wrong." },
      { ask: "The lights. The room’s too dark.", finds: "The other camera, in the same room, was nice and bright. The room was fine." },
      { ask: "Ask the camera what it decided.", finds: "It was on automatic, and it had chosen to keep the shutter open for 200 milliseconds. Of course it’s a smear.", right: true },
    ],
    cause: "At 5 milliseconds, with the brightness turned up, the smear was gone. Another knob, gain, turned out to do nothing at all: three settings gave identical files.",
    rule: "Before you blame the clever part, check what the simple part decided without telling you.", commit: C("b46b112"), lesson: "the-blur-was-a-shutter" },
  { id: "late", tab: "It’s looking at the past", picto: "half-a-second", title: "Ask for a picture now. Get one from 0.4 seconds ago.",
    scene: "The robot is busy for 400 milliseconds, then asks the camera for a picture. The one it gets is 396 milliseconds old.",
    ask: "How do you get a fresh one?",
    checks: [
      { ask: "Keep fewer pictures waiting.", finds: "I tried 2, 3, 4, 6 and 8. It made no difference." },
      { ask: "Throw away the queue and take the last one.", finds: "That’s the advice everywhere. It got me to 348. When the queue is full the camera driver keeps the oldest pictures and drops the new ones, so the last one is also old." },
      { ask: "Never let a queue form.", finds: "One thread does nothing but swap the old picture for the new one. When the robot asks, the picture is 16.9 milliseconds old.", right: true },
    ],
    cause: "The queue wasn’t a backlog I could skip. It was four pictures of the moment the robot got busy.",
    rule: "The standard advice fixed 12 % of it. Measure the advice too.", commit: C("50d69a8"), lesson: "a-mailbox-not-a-queue" },
  { id: "kill", tab: "Is it safe to start?", picto: "srot-boards", title: "The kill switch says clear. Do you arm it?",
    scene: "This is a real line from our own screen. The safety switch lives on a second board, by the thruster battery, and reports over radio.",
    ask: "Well?",
    checks: [
      { ask: "Arm it. It says clear.", finds: "It would arm. If the switch were actually off, every move would run against motors with no power, and the mission would report success. The robot wouldn’t have moved." },
      { ask: "Why is the thruster battery blank?", finds: "Because that board isn’t talking to us. So nobody has said the switch is clear. When the radio goes quiet, the firmware fills in “clear” by itself.", right: true },
    ],
    cause: "Clear meant either “it’s on” or “no idea”. A yes or no can’t hold a “no idea”, so now there’s a third answer: unknown.",
    rule: "Silence isn’t a yes.", commit: C("2eb06f3"), lesson: "the-kill-switch-that-said-clear" },
  { id: "ruler", tab: "It moved 30 cm", picto: "matra", title: "I slid it 30 centimetres. It says it hardly moved.",
    scene: "The robot works out how far it’s gone by watching the floor. On a tape measure it goes 30 centimetres. It reports between 2 and 10 % of that.",
    ask: "I got this one wrong four times. Your go.",
    checks: [
      { ask: "The gyro is noisy.", finds: "I thought so too. I was moving the rig while I measured it. Properly still, it was 55 times quieter." },
      { ask: "Two axes are swapped.", finds: "My second guess. I measured them. They were right." },
      { ask: "The rotation correction is off.", finds: "My third. Three different settings, one slide, the same answer." },
      { ask: "What’s doing the measuring?", finds: "My own test program. It was telling the robot it faced due north, while the robot knew it faced south. The direction flipped back and forth and the distance cancelled out.", right: true },
    ],
    cause: "I’d left the heading at zero, meaning “not set”. Zero means north. With that fixed it read 31.94 centimetres.",
    rule: "When everything looks broken, check the ruler.", commit: C("c175499"), lesson: "zero-is-not-unset" },
];

/** Decisions to leave something out. Each has the measurement or the reason that settled it. */
export const refused: { want: string; why: string; proof: string; href: string }[] = [
  { want: "Clean up blurry pictures first", why: "They look better to me. The robot finds less. I tried 17 ways and none of them helped, and on the gate it lost about 95 % of what it had been finding.", proof: "Taken out", href: C("fd9757d") },
  { want: "Keep every picture, just in case", why: "By the time it gets to the old ones, they’re old. There’s room for one picture, and it’s always the newest.", proof: "One slot", href: C("50d69a8") },
  { want: "Let the big computer do the balancing", why: "It’s clever and it’s sometimes late. Balancing happens 500 times a second on a small board that does nothing else.", proof: "Split in two", href: "/notes/arati/" },
  { want: "Buy the sonar that measures speed", why: "There’s already a camera looking at the floor. On the bench, over three 30 centimetre slides, it was never more than 1.09 cm out. It hasn’t had to do it in water yet.", proof: "Bench only", href: "/notes/low-cost-vio-and-the-dvl-question/" },
  { want: "Show 0.0 when there’s no reading", why: "Zero is a number. It means shallow, or north, or flat. If I don’t know, the screen shows two dashes.", proof: "Shows --", href: C("c175499") },
  { want: "Trust a safety check that’s never failed", why: "One of ours couldn’t fail. It passed every time and printed something reassuring. Now I break the thing on purpose first, and the check has to notice.", proof: "Break it first", href: C("f27a747") },
];

/** How far each project really got. Every project in data/work.ts appears exactly once (tests/site.spec.ts checks). */
export const rungs: { name: string; note: string; slugs: string[] }[] = [
  { name: "Out where it can go wrong", note: "A pool, a competition, a launch pad", slugs: ["arati", "duburi", "mongol-tori", "aerd", "kutum", "hengla", "srot-boards"] },
  { name: "In use", note: "By me, now or for a good while", slugs: ["bondor", "batighor", "den", "start-page", "nvim"] },
  { name: "On a desk", note: "It ran, indoors", slugs: ["durbin", "e-bhapa", "gimbal", "dristy", "four-leds", "passless", "secure-p2p-chat", "evals", "robot-class", "northless", "radio-lab", "zondo", "punctual-pi"] },
  { name: "On recordings and simulators", note: "The numbers are real. The water wasn’t.", slugs: ["rupsha", "arati-sim", "dhara", "dhrubotara", "matra", "green-at-depth", "interview-bottle", "pareidolia", "half-a-second", "drowsy-driver", "trust-issues", "happy-little-trees", "ekchokh", "comma-calib"] },
  { name: "Not finished", note: "Still counts", slugs: ["meghdhut", "small-boards"] },
];
