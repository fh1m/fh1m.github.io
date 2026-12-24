/**
 * Bugs told by their commits. The quotes come out of the log by hash (lib/commits.ts), so they can't drift; only the line under each is mine.
 * kind: guess, a cause that turned out wrong. gone, the commit that ruled something out. found, the real cause. plain, everything else.
 */
export interface Step { hash: string; kind: "guess" | "gone" | "found" | "plain"; note: string }
export interface Trail { id: string; tone: string; title: string; lead: string; steps: Step[]; end: string }
export const trails: Trail[] = [
  { id: "gates", tone: "arati", title: "It saw gates in empty water", lead: "The robot’s camera has one job at a gate, which is to know when there is one.", steps: [
    { hash: "a89d30f", kind: "plain", note: "It draws a box round clear blue water and calls it a gate. Every picture I’d tested it on had a gate in it. You can’t catch a false alarm like that." },
    { hash: "4eae94c", kind: "guess", note: "Same model, same three pictures. My computer says gate. The chip on the robot says something else, with exactly the same confidence each time. I blame the code that reads the chip’s answer." },
    { hash: "d8c2d63", kind: "guess", note: "Not that, then. I must have squashed the model down using too few example pictures. I had, too. It wasn’t the reason." },
    { hash: "a113fe4", kind: "gone", note: "I read the chip’s answer by hand, number by number. The code I’d blamed was innocent. The chip really was saying it." },
    { hash: "1b4d4c3", kind: "found", note: "Red and blue were swapped. They’d been swapped since the day I wrote that code. What found it was making the same mistake on purpose, on a computer that doesn’t have the chip." },
    { hash: "d07ce5b", kind: "plain", note: "Then the dull half. Everything I’d ever measured through that chip got a warning on it." },
  ], end: "It never crashed, dropped a picture or lost a millisecond. It was wrong very politely, for three weeks." },
  { id: "battery", tone: "kutum", title: "The battery that wasn’t there", lead: "One morning the screen said the battery had dropped from 14.6 volts to 1.9. The robot was fine.", steps: [
    { hash: "4696a21", kind: "found", note: "Nothing’s plugged into that pin. It was measuring the air. A battery doesn’t jump about like that, so now anything that does isn’t a battery." },
    { hash: "8d1e512", kind: "plain", note: "It’s back. I’d put a lock on one door and there were two." },
    { hash: "9e7d42d", kind: "guess", note: "It has learnt to sit still between jumps. I count the jumps instead." },
    { hash: "47091f8", kind: "guess", note: "It has learnt to sit still for longer." },
    { hash: "dcb74d2", kind: "found", note: "Now it climbs in small steps, so nothing counts as a jump. I stop asking how it moves and ask what it says. No working battery reads that low." },
  ], end: "Five goes, for a pin with nothing on it. The proper fix is for the board to say what it’s wired to, because the board knows." },
  { id: "falling", tone: "arati", title: "391 metres a second", lead: "Two commits, both mine, both very sure of themselves.", steps: [
    { hash: "31fe9b1", kind: "guess", note: "A test fails. The robot thinks it’s two kilometres away. I work out why, write a careful fix, and explain it at length." },
    { hash: "d2b2968", kind: "found", note: "The pretend robot in the test had its gravity upside down. It was 3.9 kilometres under the pool and still going. The depth sensor had been telling the truth the whole time, and I’d been correcting it." },
  ], end: "There was a test to check that test. It passed all along. It only ever looked along, never down." },
  { id: "strobe", tone: "durbin", title: "A flash isn’t a photograph", lead: "Durbin’s two cameras have to take their pictures at the same instant. This is one day of asking them whether they do.", steps: [
    { hash: "b0af354", kind: "plain", note: "At 30 a second, yes. I didn’t ask the cameras. I looked at the pictures." },
    { hash: "7dfd7e1", kind: "plain", note: "At 120 they’re not really listening. They keep their own time, and I nudge them." },
    { hash: "e3dee45", kind: "plain", note: "So there’s a speed limit, and it depends on how long the shutter’s open. Measured at five shutter times." },
    { hash: "4d57100", kind: "found", note: "I’d been counting flashes. A flash says the camera got the message. It doesn’t say there’s a picture." },
    { hash: "f3edaf7", kind: "plain", note: "So now each picture is counted, not guessed from when it turned up. There’s one thing in there I can’t explain yet, and it says so." },
  ], end: "All on a bench. Nobody’s taken Durbin outside yet." },
  { id: "exam", tone: "arati-sim", title: "99.3 per cent, and no use at all", lead: "The simulator can film itself, label its own pictures and teach a detector from them. I was very pleased.", steps: [
    { hash: "3bd0211", kind: "plain", note: "I was careful about one thing. It’s never marked on a video it learnt from." },
    { hash: "6bc7641", kind: "found", note: "It got 99.3 %. Then I let it swim, and it kept missing. The video I’d marked it on was the robot, parked. It had looked at one photograph 153 times." },
  ], end: "Now the tool says so before the training starts, not after." },
  { id: "arm", tone: "duburi", title: "Sometimes it wouldn’t start", lead: "July, on the team’s robot, weeks before RoboSub. You tell it to wake up. Sometimes it does.", steps: [
    { hash: "2796050", kind: "found", note: "The part that asks gives up after 12 seconds. The part that does it needs up to 18. So it could start just after we’d stopped listening." },
    { hash: "7f96123", kind: "plain", note: "While I’m here, I make stopping it safer too." },
    { hash: "6bd3c55", kind: "found", note: "And with that I’d broken starting it altogether. Two brackets too many. All 610 tests passed, because the pretend robot they use never looked." },
    { hash: "6cf5258", kind: "found", note: "Two days on it can line itself up over something on the floor. While it did that, nobody was in charge of depth. So it went for a closer look." },
  ], end: "The pretend robot looks now. Put the brackets back and the tests fail." },
  { id: "water", tone: "arati", title: "The week we let go of it", lead: "Every page about it said “never in water”. Then there’s December. It was still called Mongla.", steps: [
    { hash: "478b7b3", kind: "plain", note: "On ropes, driven by hand. The same message lists everything that didn’t run." },
    { hash: "8c46273", kind: "gone", note: "I’d written that it was too weak to level itself. It wasn’t weak. Somebody was holding it." },
    { hash: "aa31bfd", kind: "gone", note: "Same rope. So I couldn’t say it had failed to come up, either. We’d never given it a fair go." },
    { hash: "be3cde1", kind: "plain", note: "Four runs with the cable out. It dived, went forward, turned round and held its depth, and nobody was driving. It couldn’t see yet. That’s in the message too." },
    { hash: "f9a6c8e", kind: "plain", note: "Then a list of everything the water had disagreed with." },
    { hash: "5b27a9c", kind: "plain", note: "The entry’s in." },
    { hash: "b66a201", kind: "plain", note: "And she gets her name." },
  ], end: "Half of those are about what we hadn’t shown yet. They’re the ones I’d show you first." },
  { id: "homework", tone: "interview-bottle", title: "I went back and marked my own homework", lead: "My first messages were short. In November 2026 I opened those projects again and checked.", steps: [
    { hash: "26611fd", kind: "plain", note: "That’s the entire message. It’s the most accurate one I’ve ever written." },
    { hash: "69a7863", kind: "guess", note: "The team’s entry task. Look how happy I was." },
    { hash: "68b9e0b", kind: "guess", note: "Twenty past two in the morning. “Seems” was doing a lot of work." },
    { hash: "f3055e6", kind: "guess", note: "Four in the morning, on the first of April." },
    { hash: "f111e68", kind: "gone", note: "It did work. It also never sat still, and I hadn’t asked why." },
    { hash: "2abb176", kind: "gone", note: "It showed a speed on the screen. I checked what that was worth." },
    { hash: "26ce94a", kind: "gone", note: "Some of its exam questions were in its schoolbooks. I marked it again without them." },
  ], end: "“Works” was never a lie. It just wasn’t finished." },
];
/** Messages worth reading on a project’s own page. */
export const said: Record<string, string[]> = {
  arati: ["8b3fcd7", "7fc69dd", "7aeff20", "e2dffa6"], duburi: ["e35f6a0", "2e5adf6", "6a11415"], "arati-sim": ["17466d2", "6bc7641", "10668c0", "728ed0d"], hengla: ["5546bf8", "da7d4c7", "8588967", "88a3b5e"], bondor: ["efe6f8c", "a1e6679", "e511ea3"],
  "srot-boards": ["0e7846a", "b5ebf00", "d2dcaa6"], batighor: ["5d798b1", "59d1699", "ed637dc", "cf62ce5"], kutum: ["2d94f31", "9f0d1ea", "89dbfdc"], durbin: ["0b16636", "efca41d", "f3edaf7"], rupsha: ["490ab0a", "14e7990", "d9a3499"],
  dristy: ["48ab8ad", "40eb02e"], "e-bhapa": ["4ca87e8", "89ebe61", "dd0197f", "04082d1"], "interview-bottle": ["69a7863", "26ce94a", "f1d4202"], "half-a-second": ["68b9e0b", "2abb176", "129a47f"],
  "four-leds": ["f3055e6", "f111e68", "4e62239"], "trust-issues": ["989a2c0", "c9ccb3f", "8c58ca7"], pareidolia: ["26611fd", "f8a13ba", "538a0f3"], "green-at-depth": ["df17b27", "c88cdd3", "d533527"], "happy-little-trees": ["3b533cf", "1e83d0f", "9adf5b3", "5d33807"],
  "start-page": ["1b29625", "8606084", "a84fdc8"], den: ["2bf9eea", "9561ef0", "fcf3c53"],
};
