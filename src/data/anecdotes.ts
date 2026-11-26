/**
 * Things Bunnu says when you poke her ship. Every one is from the record: commits, code folders,
 * the Duburi reports, the press. `src` names where it came from.
 */
export interface Anecdote { line: string; src: string }

export const ANECDOTES: Anecdote[] = [
  { line: "The 2025 folder has thirteen numbered versions of a vision-tracking controller. The first is 578 lines; the thirteenth is 2,550. More code, more things to question. The workbench note opens the folder.", src: "preserved pid_v1.py and pid_v13.py; source inspection" },
  { line: "The folder called dino has twelve numbered idea files. Early versions remember a YOLO crop with a DINO embedding; version twelve combines pipe tracking, templates, flow and slalom decisions in a video application. The folder records how the question changed.", src: "preserved dino_idea_v1.py through dino_idea_v12.py; full source inventory" },
  { line: "One commit fixed seven bugs at once: derivative kick, a yaw speed that was ignored, teleop that flooded stop commands, a sleep that blocked its own callback, two yaw sources, and integral windup. It was a Sunday.", src: "duburi-rnd, 8 Mar 2026" },
  { line: "An archived Duburi vision pass reported 5 to 25 frames a second, mostly by not doing work twice. I approve of less work.", src: "duburi-rnd, 'vision: Phase 1-3 perf (5→25 fps)'; archived comparison" },
  { line: "BlueOS forwarded heartbeats from things that weren't the vehicle. The displayed armed and mode state could flap because the stack believed the wrong sender. The repair started by asking who was speaking.", src: "duburi-rnd, 29 Mar 2026" },
  { line: "His name is in the credits of the Duburi team website. The team won RoboSub's website design award in 2024 and 2025. A shared result, not a solo trophy.", src: "bracuduburi.com author credit; RoboSub website awards 2024 and 2025" },
  { line: "The 2026 Duburi team report describes two vehicles and a release handoff. The smaller one has a fallback if the expected signal never arrives. Even a plan for cooperation needs a plan for silence.", src: "BRACU Duburi TDR 2026; reported design, not a new test" },
  { line: "There is a heading-lock test clip called headlock_1st_time.mp4. A wonderfully literal filename. Keep the test, not just the finished-robot photograph.", src: "supplied heading-lock recording" },
  { line: "Dristy's K210 firmware sends a 22-byte result instead of streaming the whole picture. In 8 MiB, you get opinionated about what is worth sending.", src: "fh1m/Dristy firmware and packet format" },
  { line: "Mongla's 15-second repeated-image bench kept two detector workers at 30 Hz each alongside 3 Hz XFeat. Useful completed bench work, still zero dives. The pool gets its own verdict.", src: "Mongla measured bars, 19 Nov 2026; inference-call sharing, not live-camera or water validation" },
  { line: "The Duburi reports record magnetic interference in 2025 and a DVL, inertial and compass-fusion design in 2026. More sensors do not excuse an undefined frame or an untested trust rule.", src: "BRACU Duburi TDR 2026; reported development" },
  { line: "He learned rockets before submarines. A bug in a rocket is a debris field; a bug in a submarine is a very quiet afternoon.", src: "AERD, then Duburi" },
];

/** Short, rarely-shown lines for when Bunnu is idle. Small nods; never the point. */
export const IDLE: string[] = [
  "Sharing tea with a fascinating stranger is one of life's true delights. The tea house is past the belt.",
  "There are no accidents. There are only commits you haven't read yet.",
  "Wubba lubba dub dub is not a valid commit message. He checked.",
  "On a scale of one to ten, how would you rate your latency?",
  "Become one with the data. Then delete half of it.",
  "Air, water, land, fire. Long ago the four worlds lived together in harmony. Then he started committing to all of them in the same week.",
];
