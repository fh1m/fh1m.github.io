/** Proof, for someone hiring. Every line must be checkable at its link; `kind` says what sort of evidence it is and whose. */
export interface Proof { claim: string; kind: string; href: string; picto: string; img?: string; alt?: string; cap?: string }
export const proof: Proof[] = [
  { claim: "An underwater robot ran its route five times out of five, with no cable", kind: "Film and logs. My team.", href: "/notes/arati-water-tests/", picto: "arati", img: "/media/arati/sauvc-pool.webp", alt: "A small red, black and white robot underwater in a pool", cap: "18 December 2026. Steering by depth, heading and a clock." },
  { claim: "A robot no longer mistakes a frozen camera for holding still", kind: "One commit with tests. Mine.", href: "https://github.com/Compasless/arati_ws/commit/e47dd3870a510db14115a53aa7c8edb60a9e5a73", picto: "see", cap: "Tested in software. It hasn’t been in the pool yet." },
  { claim: "Eighth of 58 at RoboSub, then eighth again the year I led engineering", kind: "Competition result. My team.", href: "/work/duburi/", picto: "duburi", img: "/media/duburi26/team-flag.webp", alt: "The BRACU Duburi team holding the flag of Bangladesh beside their robots", cap: "BRACU Duburi, RoboSub 2026." },
  { claim: "Two cameras kept in step for 86,456 exposures each", kind: "Public repository. Mine.", href: "https://github.com/fh1m/durbin", picto: "durbin", cap: "On a bench, twelve minutes at 120 Hz. Not in water." },
  { claim: "Underwater detectors shouldn’t throw colour away", kind: "Paper on OpenReview. Co-author.", href: "https://openreview.net/forum?id=qiFAySNAsW", picto: "green-at-depth", cap: "With T. M. Wasif Ishmam, Yaad Kamrul Bari and Md Khalilur Rhaman." },
  { claim: "A list of things I was sure about and wrong", kind: "With the commits that proved it.", href: "/lessons/", picto: "trust-issues", cap: "The one that doesn’t fit is usually me." },
];

/** What somebody might turn up with, in the words they'd use, and where I start. Each answer is something I have done or a rule I keep, and the link shows it. */
export const troubles: { says: string; start: string; href: string; link: string; picto: string }[] = [
  { says: "It works on the bench and nowhere else.", start: "Then the bench never asked. Ours passed everything, and the pool found seven faults in one evening. I’d list what the bench can’t know, and test that first.", href: "/notes/arati-water-tests/", link: "The evening", picto: "arati" },
  { says: "It says it’s fine. It isn’t.", start: "Somewhere a blank is being read as a yes. I’d unplug things, one at a time, and see who notices.", href: "/lessons/the-guard-that-could-not-fail/", link: "The check that couldn’t fail", picto: "evals" },
  { says: "It’s always a bit late.", start: "I’d follow one picture the whole way through and ask it its age at every door. Ours had lost 32.5 milliseconds in a place nobody was looking. I’d put them there.", href: "/lessons/age-since-arrival/", link: "Where they went", picto: "half-a-second" },
  { says: "It scored 0.99 and it can’t see a thing.", start: "What was it tested on? Once, for me, the answer was the pictures it had learned from.", href: "/work/interview-bottle/", link: "My perfect score", picto: "interview-bottle" },
  { says: "It has to run on something tiny.", start: "Good. You find out what matters. I’ve fitted a camera that thinks into 8 megabytes, with no operating system to tidy up after me.", href: "/work/dristy/", link: "Every byte of it", picto: "dristy" },
  { says: "The one person who understood it has left.", start: "I read it until I can explain every piece back to you, in ordinary words. Then I change something.", href: "/thinking/#believe", link: "How I go about it", picto: "see" },
];
