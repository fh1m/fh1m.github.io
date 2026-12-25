/** The thread from a child with a screwdriver to a robot with nobody on the stick, and what it taught me. Facts are in docs/v1/EVIDENCE.md; nothing here is invented to make a point. */

/** One sentence, asked of six machines: [when, the machine, who listens, who decides, what moves, what it taught me, page]. */
export const same: { when: string; what: string; hears: string; picks: string; moves: string; taught: string; href: string; link: string }[] = [
  { when: "Childhood", what: "a toy car", hears: "a little green board", picks: "my thumb", moves: "one motor", taught: "Something in there was listening. I took it apart to find out what.", href: "/story/#origin", link: "Take it apart yourself" },
  { when: "2024", what: "a robot with a cat’s name", hears: "one ultrasonic sensor", picks: "a program I wrote in a night", moves: "four hobby motors", taught: "It did exactly what I’d written. I’d written it wrong.", href: "/work/e-bhapa/", link: "E-Bhapa" },
  { when: "2024", what: "a rocket motor that tilts", hears: "a motion sensor", picks: "three numbers I’d guessed", moves: "a nozzle", taught: "Being clever doesn’t hold anything up. Being patient does, over and over.", href: "/work/gimbal/", link: "The gimbal" },
  { when: "2025", what: "a rover arm", hears: "a camera, reading a keyboard", picks: "some school geometry", moves: "two servos", taught: "Knowing where a key is and pressing it are two different jobs.", href: "/work/mongol-tori/", link: "The arm" },
  { when: "2025", what: "a robot in a competition pool", hears: "two cameras", picks: "a list of things to do", moves: "thrusters", taught: "It scored 0.995 at home. The pool hadn’t read the score.", href: "/work/duburi/", link: "Duburi" },
  { when: "December 2026", what: "Arati", hears: "a pressure sensor and a compass", picks: "a file you can read out loud", moves: "seven thrusters", taught: "Look at the middle of that sentence. It used to say “my thumb”.", href: "/work/arati/", link: "Arati" },
];

/** What I believe, the day it cost me something, and the thing that now holds me to it, which anyone can open. */
export const beliefs: { say: string; day: string; now: string; href: string; link: string; picto: string }[] = [
  { say: "The world gets the last word.", day: "In 2025 we trained twenty-five detectors and every one scored 0.995. On film of the real pool, the gate one found the gate in 1.5 % of the pictures.", now: "A score’s about the pictures you tested. So I keep back a different day, in different water, and test on that.", href: "/work/duburi/", link: "How it went", picto: "duburi" },
  { say: "“I don’t know” is a proper answer.", day: "Our robot could stay perfectly still and say so. It could also have a frozen camera and say so, in the same voice.", now: "If the last picture’s more than 0.4 seconds old, it isn’t allowed to claim anything.", href: "https://github.com/Compasless/arati_ws/commit/e47dd3870a510db14115a53aa7c8edb60a9e5a73", link: "The commit, with its tests", picto: "see" },
  { say: "If it can’t fail, it isn’t a check.", day: "We had a safety check that passed every single time. It was reading a number that didn’t exist yet, and nothing counted as fine.", now: "I break the thing on purpose first. If nobody notices, I haven’t written a test. I’ve written a compliment.", href: "/lessons/the-guard-that-could-not-fail/", link: "Try to fail it", picto: "evals" },
  { say: "Take something out first.", day: "I was sure that cleaning up murky pictures would help the robot see. One change on its own, and it went from finding the gate in 31 of 100 pictures to 2.", now: "We took it out, and it stays out. The best thing I did for that detector was delete my own idea.", href: "/lessons/clahe-five-times-retracted/", link: "Five times I said it worked", picto: "green-at-depth" },
  { say: "When I say “forward”, you have to hear “forward”.", day: "In my code it’s called MOVE_FORWARD. In Rakibul’s it’s FWD. If those two numbers ever slip by one, the robot does something else, confidently.", now: "There’s a test that opens both our files and checks we still mean the same thing.", href: "https://github.com/Compasless/arati_ws/blob/main/src/arati_control/test/test_srot_protocol_drift.py", link: "The test", picto: "move" },
  { say: "Leave the mistake where somebody can find it.", day: "One night in December every dive arrived, and the robot kept saying it hadn’t. We’d asked a noisy sensor to prove it was being quiet.", now: "The mistake, the test and the repair are all public. If you’re building your first one, you should get that evening back.", href: "/lessons/", link: "The rest of them", picto: "arati" },
];

/** People I've never met. They're on my desk as visitors (github.com/fh1m/.dotfiles, SENSEI-GUESTS.md). What I took is mine to say; I don't quote what I can't source. */
export const people: { who: string; took: string; href?: string; link?: string }[] = [
  { who: "Richard Feynman", took: "You’re the easiest person to fool. Every table on this site that says how I know is his fault.", href: "https://calteches.library.caltech.edu/51/2/CargoCult.htm", link: "The talk" },
  { who: "George Hotz", took: "He builds enormous things in public, and he’s rude to every line that isn’t needed. I took on his puzzle about a crooked camera in 2023, and finished it three years late.", href: "/work/comma-calib/", link: "Where I got to" },
  { who: "John Carmack", took: "Late is a kind of wrong. That’s why my cameras keep one picture and not a queue of them.", href: "/lessons/a-mailbox-not-a-queue/", link: "The one picture" },
  { who: "Andrej Karpathy", took: "He writes things small enough to read in one sitting. I’ve been trying to do that with a robot, and it keeps growing legs.", href: "https://karpathy.github.io/", link: "His blog" },
  { who: "Jim Keller", took: "Sometimes you start again. We did, from the board up.", href: "/notes/compasless-photon-to-thrust/", link: "What we made" },
  { who: "Rick Rubin", took: "Keep taking things away. This is the short version of the site." },
  { who: "Anthony Bourdain", took: "Go there, sit down with people, and say what it was really like, including the bad bit." },
];
