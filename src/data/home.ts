/** The two lists on the front page. Every line here must be checkable at its link; say what kind of evidence it is. */
export const letGo = [
  { href: "/work/aerd/", title: "A rocket engine", line: "The only place a bug becomes a debris field.", video: "/media/v1/engine.mp4", img: "/media/v1/engine.webp", alt: "A rocket engine firing on a test stand at night", at: "40% 50%" },
  { href: "/work/e-bhapa/", title: "E-Bhapa", line: "Built in one night. Only went forwards.", video: "", img: "/media/e-bhapa/e-bhapa-upright.webp", alt: "A small wooden robot with two round sensors for eyes", at: "50% 70%" },
  { href: "/work/mongol-tori/", title: "An arm that types", line: "Knowing where a key is and pressing it are two different jobs.", video: "", img: "/media/lab/keyboard-detail.webp", alt: "A robot’s view of a keyboard, every key boxed and named, with a metal fingertip coming in", at: "50% 60%" },
  { href: "/work/duburi/", title: "Duburi", line: "Eighth of 58 at RoboSub. Then eighth again.", video: "", img: "/media/duburi26/duburi42-pool-portrait.webp", alt: "Looking down on an underwater robot in a bright blue pool", at: "50% 55%" },
];

export const proof = [
  { claim: "An underwater robot that ran its route five times out of five, untethered", kind: "Film and logs, my team", href: "/notes/arati-water-tests/" },
  { claim: "A robot that no longer mistakes a frozen camera for holding still", kind: "One commit with its tests, mine", href: "https://github.com/Compasless/arati_ws/commit/e47dd3870a510db14115a53aa7c8edb60a9e5a73" },
  { claim: "A stereo camera whose two shutters fire on one pulse", kind: "Public repo, bench only, mine", href: "https://github.com/fh1m/durbin" },
  { claim: "Eighth of 58 at RoboSub in 2025, and again in 2026 when I led engineering", kind: "Competition result, my team", href: "/work/duburi/" },
  { claim: "Why underwater detectors shouldn’t throw colour away", kind: "Paper on OpenReview, co-author", href: "https://openreview.net/forum?id=qiFAySNAsW" },
  { claim: "Everything I was sure about and shouldn’t have been", kind: "A list, with commits", href: "/lessons/" },
];
