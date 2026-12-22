/** Proof, for someone hiring. Every line must be checkable at its link; `kind` says what sort of evidence it is and whose. */
export interface Proof { claim: string; kind: string; href: string; picto: string; img?: string; alt?: string; cap?: string }
export const proof: Proof[] = [
  { claim: "An underwater robot ran its route five times out of five, with no cable", kind: "Film and logs. My team.", href: "/notes/arati-water-tests/", picto: "arati", img: "/media/arati/sauvc-pool.webp", alt: "A small red, black and white robot underwater in a pool", cap: "18 December 2026. Steering by depth, heading and a clock." },
  { claim: "A robot no longer mistakes a frozen camera for holding still", kind: "One commit with tests. Mine.", href: "https://github.com/Compasless/arati_ws/commit/e47dd3870a510db14115a53aa7c8edb60a9e5a73", picto: "see", cap: "Tested in software. It hasn’t been in the pool yet." },
  { claim: "Eighth of 58 at RoboSub, then eighth again the year I led engineering", kind: "Competition result. My team.", href: "/work/duburi/", picto: "duburi", img: "/media/duburi26/team-flag.webp", alt: "The BRACU Duburi team holding the flag of Bangladesh beside their robots", cap: "BRACU Duburi, RoboSub 2026." },
  { claim: "Two camera shutters fire on one pulse, 86,456 times out of 86,456", kind: "Public repository. Mine.", href: "https://github.com/fh1m/durbin", picto: "durbin", cap: "On a bench, twelve minutes at 120 Hz. Not in water." },
  { claim: "Underwater detectors shouldn’t throw colour away", kind: "Paper on OpenReview. Co-author.", href: "https://openreview.net/forum?id=qiFAySNAsW", picto: "green-at-depth", cap: "With T. M. Wasif Ishmam, Yaad Kamrul Bari and Md Khalilur Rhaman." },
  { claim: "A list of things I was sure about and wrong", kind: "With the commits that proved it.", href: "/lessons/", picto: "trust-issues", cap: "The one that doesn’t fit is usually me." },
];
