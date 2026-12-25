/**
 * Lessons learned, in the shape NASA’s Lessons Learned Information System uses:
 * the driving event, what we believed, what was true, the lesson, the recommendation.
 * Every entry is grounded in real commits (linked) or real public code; wording about what
 * happened is paraphrased from the commit bodies, numbers are copied.
 */
export type Element = "air" | "water" | "earth" | "fire";
export interface Lesson {
  id: string; slug: string; element: Element; project: string; date: string;
  title: string;
  driving: string;        // the driving event
  believed: string;       // what we believed (struck through on the page)
  truth: string;          // what was true
  lesson: string;
  recommendation: string;
  refs: { label: string; href: string }[];
}

const C = (h: string) => ({ label: h, href: `https://github.com/Compasless/arati_ws/commit/${h}` });

export const lessons: Lesson[] = [
  {
    id: "LL-01", slug: "the-kill-switch-that-said-clear", element: "water", project: "arati", date: "2026-09-07",
    title: "The kill switch that said “clear”",
    driving: "I went looking through the firmware for things we weren’t using and found an entire second board. It lives by the thruster battery, it has a knob that cuts the power, and it reports over radio.",
    believed: "If the screen says the kill switch is clear, somebody has checked.",
    truth: "When the radio goes quiet, the firmware fills in “clear” on purpose. A comment says it’s only for display. It isn’t: it goes out with everything else. So “clear” meant the power is on, or that nobody was telling us, and we’d have armed either way.",
    lesson: "Yes and no can’t say “I don’t know”. Silence isn’t a yes.",
    recommendation: "Unknown is now its own answer, and it’s shown as one. I test what happens when the radio dies, not just when somebody turns the knob.",
    refs: [C("2eb06f3")],
  },
  {
    id: "LL-02", slug: "the-ack-that-lies", element: "water", project: "arati", date: "2026-09-03",
    title: "The yes that wasn’t",
    driving: "I wanted the board to report its tilt faster than its usual 10 times a second.",
    believed: "Ask for 100 a second. It’ll either do it or say no.",
    truth: "50 worked. I asked for 100, it said ACCEPTED, and then it sent 50. It had a limit, and it was too polite to mention it.",
    lesson: "“Accepted” means it heard me. It doesn’t mean it did it.",
    recommendation: "I count what arrives. I don’t frame the receipt.",
    refs: [C("a9dc790")],
  },
  {
    id: "LL-03", slug: "a-mailbox-not-a-queue", element: "water", project: "arati", date: "2026-09-03",
    title: "A mailbox, not a queue",
    driving: "The robot was busy for 400 milliseconds and then asked the camera for a picture.",
    believed: "Empty the queue, take the last one, and you’re caught up. Everybody says so.",
    truth: "When the queue is full the driver keeps the oldest pictures and throws away the new ones. The last one was 348 milliseconds old instead of 396. A thread that keeps only the newest got it down to 16.9.",
    lesson: "The standard advice fixed 12 % of the problem. I only know that because I measured the advice.",
    recommendation: "There’s room for one picture, and it’s the newest. Nothing slow is allowed to stand behind something fast.",
    refs: [C("50d69a8"), { label: "The frame-age problem", href: "/notes/the-frame-age-problem" }],
  },
  {
    id: "LL-04", slug: "clahe-five-times-retracted", element: "water", project: "arati", date: "2026-09-05",
    title: "Five times better, until the next day",
    driving: "In 2025 our gate detector scored 0.995 in training and found the gate in 1.5 % of real video. The video was 3.7 times blurrier than anything it had seen.",
    believed: "Sharpen the contrast first and it finds five times as much. I had the numbers.",
    truth: "I’d changed two other things in the same test. One at a time, the sharpening never helped, and on the gate it lost about 95 % of what was being found. Meanwhile an ordinary pool in Mirpur turned out to be fine: 97.5 % became 93.3 %.",
    lesson: "A picture that looks better to me looks less like what the detector learned.",
    recommendation: "One change per test. There’s a check that keeps the sharpening off, in case I get excited again.",
    refs: [C("04ba3ac"), C("fd9757d")],
  },
  {
    id: "LL-05", slug: "the-wrong-camera-both-ways", element: "water", project: "arati", date: "2026-09-07",
    title: "Each camera was wearing the other one’s glasses",
    driving: "I was checking that a lens correction really reached the running robot. We’d already had three settings that reached nothing at all.",
    believed: "The front camera uses the front camera’s calibration. It’s in the name.",
    truth: "The two had been swapped, in both directions, since before we noticed the cameras were plugged in the other way round. Both were working. Neither said a word.",
    lesson: "A name can outlive the thing it was right about.",
    recommendation: "I ask the camera who it is, by its serial number. I don’t ask the filename.",
    refs: [C("3d40aaf")],
  },
  {
    id: "LL-06", slug: "the-blur-was-a-shutter", element: "water", project: "arati", date: "2026-09-07",
    title: "The blur was the shutter",
    driving: "Two complaints from the bench: it barely finds the board, and everything’s blurry.",
    believed: "The detector isn’t good enough for this board.",
    truth: "The camera was on automatic and had picked a shutter time of 200 milliseconds. At 5, with the brightness up, the smear went. The gain control turned out to be decorative: three settings, three identical files.",
    lesson: "Before I blame the clever part, I check what the simple part decided.",
    recommendation: "I set the shutter myself, after the camera starts, and check that each knob changes something.",
    refs: [C("b46b112"), { label: "What the camera decided", href: "/notes/nobody-asked-what-the-camera-decided" }],
  },
  {
    id: "LL-07", slug: "a-detector-with-no-model", element: "fire", project: "arati", date: "2026-09-06",
    title: "It was running. It just had nothing to run.",
    driving: "On the robot, no detections. The camera was fine, the tracker was fine, and every setting I asked about answered.",
    believed: "Everything says healthy, so the fault must be further along.",
    truth: "The last program still had hold of the vision chip. The new one failed to load its model, logged it once, and spent the rest of its life throwing away pictures.",
    lesson: "On, connected and useless is the most dangerous state a robot has, because it looks like fine.",
    recommendation: "If a part can’t do its job, it stops. The alarm listens for results, not for a pulse.",
    refs: [C("82c4e70")],
  },
  {
    id: "LL-08", slug: "every-axis-reversed", element: "water", project: "duburi", date: "2026-08-06",
    title: "Every direction was backwards",
    driving: "In the water, forward was back, left was right and down was up. When it tried to level itself it flipped over.",
    believed: "We’d tested every motor, so it must be the motion sensor.",
    truth: "One sign was wrong, for all of them. In manual mode the sensor isn’t involved, and it was still backwards, so it couldn’t be the sensor. And a robot that levels itself the wrong way doesn’t drift. It flips.",
    lesson: "Look for one cause that explains everything, and the one test that rules out half the list.",
    recommendation: "I check which way each motor pushes through the whole chain. Making it spin on its own proves it spins.",
    refs: [C("9470355")],
  },
  {
    id: "LL-09", slug: "the-sign-not-the-size", element: "water", project: "arati", date: "2026-09-07",
    title: "The right number, the wrong way round",
    driving: "When the robot tilts, the floor seems to slide. We subtract that. I measured the correction three different ways.",
    believed: "It needs tuning.",
    truth: "It should have been about +1.06 and +0.83. It was set to −1 and −1. Instead of removing the error, it was adding it a second time.",
    lesson: "If a correction makes things worse, check which way it’s pointing before how big it is.",
    recommendation: "When the sensor changes, I work out every correction again. I don’t carry the old ones over.",
    refs: [C("07824b4"), C("355e1e3")],
  },
  {
    id: "LL-10", slug: "zero-is-not-unset", element: "water", project: "arati", date: "2026-09-07",
    title: "Zero is north",
    driving: "The floor camera said the robot had gone 2 to 10 % as far as the tape measure did. I blamed four different things in one day, and took all four back.",
    believed: "The gyro’s noisy. No, the axes are swapped. No, the correction’s off.",
    truth: "It was my own test program. It announced a heading of zero while the robot knew it was facing south, so the direction flipped back and forth and the distance cancelled itself out. Fixed, it read 106.5 %.",
    lesson: "Zero isn’t blank. Zero is a very confident “due north”.",
    recommendation: "If there’s no reading, the screen says “--”. I kept all four wrong answers in the notes. They’re the useful bit.",
    refs: [C("c175499"), C("d1dd627")],
  },
  {
    id: "LL-11", slug: "the-guard-that-could-not-fail", element: "fire", project: "arati", date: "2026-08-07",
    title: "The safety check that couldn’t fail",
    driving: "We’d asked for a fix in the firmware: stop reporting a number while the thing that makes it isn’t running. We got it.",
    believed: "Before arming, we check that the depth control has settled.",
    truth: "That check only runs before arming, and the depth control only runs after. So there was never a number, and “no number” counted as a pass. It printed something reassuring every single time.",
    lesson: "A check that can’t fail is worse than none. It’s a machine for making people feel better.",
    recommendation: "I break the thing on purpose first. If the check doesn’t notice, it isn’t a check.",
    refs: [C("f27a747"), C("10b8e28")],
  },
  {
    id: "LL-12", slug: "age-since-arrival", element: "water", project: "arati", date: "2026-09-04",
    title: "How old is this picture, really?",
    driving: "I followed one camera timestamp all the way through the robot.",
    believed: "The controller knows how old each picture is.",
    truth: "Halfway through, somebody had crossed out the time it was taken and written in the time it arrived. That was me. Everything that slows down for old pictures was measuring the last step only, and the 32.5 milliseconds before it were invisible.",
    lesson: "Every number a robot uses comes from some clock. Know whose.",
    recommendation: "The time a picture was taken travels with it to the end. Nobody gets to restamp it.",
    refs: [C("60f812a"), C("d32baec")],
  },
  {
    id: "LL-13", slug: "a-filter-with-no-memory", element: "air", project: "gimbal", date: "2024-09-12",
    title: "A filter with no memory",
    driving: "In 2024 I built a controller to keep a rocket motor pointing up. In 2026 I read it again.",
    believed: "It blends two sensors and remembers the last answer. That’s what the filter is for.",
    truth: "Every time round, it made a new, empty variable and started from whatever was lying there. The second version fixed that by using one sensor. It also counted time in milliseconds, so none of its settings mean what they look like.",
    lesson: "A memory has to be kept somewhere. And the units are part of the setting.",
    recommendation: "I keep the state, write the units next to the number, and ask what happens when the servo can’t turn any further.",
    refs: [{ label: "the first gist, 12 September 2024", href: "https://gist.github.com/fh1m/e3a64a4dc321eee82a6d761142e63ba2" }, { label: "the second, a day later", href: "https://gist.github.com/fh1m/139d52f53c70b3b8b7f45b944ee0ea1c" }],
  },
  {
    id: "LL-14", slug: "uint8-and-the-polite-crawl", element: "earth", project: "e-bhapa", date: "2024-02",
    title: "Full speed backwards came out as 1",
    driving: "E-Bhapa, built in one night in 2024. In 2026 I read the code one line at a time.",
    believed: "It turns, it backs away from walls, and it follows at a polite distance. It says so in the README. I wrote the README.",
    truth: "It never turned and never reversed. Both sides added up to the same speed, and the motor library keeps speed in a type that can’t go below zero, so −255 became 1. In simulation it spent 87 % of its life against a wall.",
    lesson: "Read what type the library wants. The compiler won’t bring it up.",
    recommendation: "I simulate the code as it’s written, not as I remember it.",
    refs: [{ label: "fh1m/E-Bhapa", href: "https://github.com/fh1m/E-Bhapa" }],
  },
  {
    id: "LL-15", slug: "nothing-is-field", element: "earth", project: "rupsha", date: "2026-10-23",
    title: "Nothing counts until it’s been outside",
    driving: "Rupsha drives nicely in a simulator. Its real chassis is still being built.",
    believed: "I can put the real flight board in the simulator and call that nearly outdoors.",
    truth: "It fits and it boots, and then its pretend motion sensors never report healthy. It also won’t arm until a person picks it up and turns it round to set the compass, which is hard to do to a simulation.",
    lesson: "There’s a list with four words on it: outdoors, bench, built, blocked. Everything gets exactly one.",
    recommendation: "I publish the whole list, including the rows that say blocked.",
    refs: [{ label: "fh1m/rupsha_ws", href: "https://github.com/fh1m/rupsha_ws" }],
  },
  {
    id: "LL-16", slug: "one-device-one-turn", element: "fire", project: "arati", date: "2026-09-03",
    title: "Two cameras, one chip",
    driving: "I ran the front camera and the floor camera through one vision chip.",
    believed: "It works. It’s just slow to start.",
    truth: "It was never going to start. The chip has one owner at a time, and the first camera had it. Dristy has the same argument inside it, between the screen and the network.",
    lesson: "A shared chip is a rota, not a swimming pool.",
    recommendation: "Whose turn it is gets decided on purpose, and you can see it.",
    refs: [C("35bf33b"), { label: "Dristy", href: "https://github.com/fh1m/Dristy" }],
  },
];

export const byElement = (e: Element) => lessons.filter((l) => l.element === e);
