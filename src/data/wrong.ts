/** The thing to play with at the top of each lesson that has no case in /thinking/. `bench` names one in src/benches/wrong.ts. */
export const TRY: Record<string, { bench: string; title: string; hint: string; fallback: string }> = {
  "the-ack-that-lies": { bench: "w-ack", title: "Ask it for more", hint: "Then count.", fallback: "Asked for 10 messages a second, the board sent 10. Asked for 50, it sent 50. Asked for 100, it said ACCEPTED and sent 50." },
  "clahe-five-times-retracted": { bench: "w-clahe", title: "A hundred frames of a gate", hint: "Coloured in means it found it.", fallback: "First test: found in 10.7 % of frames, then 56.2 %. With only the contrast changed: 30.8 %, then 2 %." },
  "the-wrong-camera-both-ways": { bench: "w-glasses", title: "Whose are these?", hint: "One pair, two cameras.", fallback: "There was one lens calibration. It belonged to the floor camera and the front camera was using it." },
  "the-sign-not-the-size": { bench: "w-sign", title: "Hold the floor still", hint: "Slide until it stops moving.", fallback: "The correction was −1. It should have been +1.06. With no correction at all the error halves." },
  "the-guard-that-could-not-fail": { bench: "w-guard", title: "Try to fail it", hint: "Go on. Break something.", fallback: "The old check passed with a good sensor, a lying one and none at all. The new one passes only the first." },
  "age-since-arrival": { bench: "w-age", title: "How old is it?", hint: "Same picture, two birthdays.", fallback: "32.5 milliseconds passed before a picture arrived, and the robot counted none of them." },
  "a-filter-with-no-memory": { bench: "w-memory", title: "Tell it which way is up", hint: "It’s not really listening.", fallback: "Without a memory the program uses 4 % of the real tilt and 96 % of whatever number was lying there." },
  "uint8-and-the-polite-crawl": { bench: "w-crawl", title: "Now go backwards", hint: "Quickly. Then gently.", fallback: "The motor’s number can’t go below zero. Minus 255 arrives as 1, and minus 1 arrives as 255." },
  "nothing-is-field": { bench: "w-outside", title: "Which box does it go in?", hint: "Five things from the real list.", fallback: "Rupsha’s list has four words: outdoors, bench, built and blocked. Nothing is outdoors yet." },
  "one-device-one-turn": { bench: "w-rota", title: "Share the chip", hint: "There’s only one.", fallback: "First come, first served: 98 pictures a second for one camera and none for the other. Taking turns: about 35 each." },
};
