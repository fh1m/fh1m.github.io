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
/** One message for a chapter of the Story, where the log says it better: [chapter, hash]. No explanations: it has to work on its own. */
export const typed: Record<string, string> = { water: "69a7863", cat: "f3055e6", current: "6cf5258", arati: "be3cde1", den: "9561ef0" };
/** Messages worth reading on a project’s own page: [hash, what it means in plain words]. The second has to be true of the commit’s own text. */
export const said: Record<string, [string, string][]> = {
  arati: [["8b3fcd7", "There was a second board in there that I’d never read about. When its radio went quiet, the screen said the kill switch was fine."], ["7fc69dd", "The check I ran before every session restarted the thing it was checking. Then it said everything was fine."], ["7aeff20", "“I can’t see” beats a number. On a dim floor, the number had been wrong 89 times out of 91."], ["e2dffa6", "Left and right were swapped in the camera that looks down. A recording somebody else had measured caught it."]],
  duburi: [["e35f6a0", "That’s the whole message. I’ve got better at this."], ["2e5adf6", "It was turning away from the thing it was looking at. One minus sign."], ["6a11415", "Five things looked broken in the pool. It was one thing, five times: every motor was turning the wrong way."]],
  "arati-sim": [["17466d2", "The mat had been in the pool all along. I’d put it inside the floor."], ["6bc7641", "99.3 % in the exam. The exam was one photograph, 153 times."], ["10668c0", "A perfect shot through the hole scored nothing. The scorer was looking where the hole used to be."], ["728ed0d", "I gave the robot a coat of paint and it disappeared. A third of the picture had changed, so I’d called it done."]],
  hengla: [["5546bf8", "Give it a big enough angle and it would sit there taking away one full turn, for ever. This is the part that keeps the robot level."], ["da7d4c7", "Each new move made it forget how deep it was meant to be, so each one left it a little lower."], ["8588967", "While it held still, the motors were changing their minds three or four times a second. Now they need a better reason."], ["88a3b5e", "Switched off, it still said “dry”. Now it says nothing, which is what it knows."]],
  bondor: [["efe6f8c", "Two programs can listen on one line, and the second quietly takes all of it. Bondor was the second. Now it says so."], ["a1e6679", "The board wouldn’t give a temperature it didn’t trust. Bondor helpfully filled in zero."], ["e511ea3", "Arm it from this desk and the robot can decide its own computer has died, and head for the surface. That’s the safety working. Nobody had warned the person at the desk."]],
  "srot-boards": [["0e7846a", "Two numbers side by side, easy to swap, and nothing would complain. Now one of them isn’t typed by hand."], ["b5ebf00", "After an update the motor controllers could stay half asleep until somebody pulled the plug. Now it wakes them on its way out."], ["d2dcaa6", "Warm air pushes harder. Without the temperature you can’t tell a leak from the electronics warming up."]],
  batighor: [["5d798b1", "Looking at another page counted as letting go of the wheel. Three seconds later the robot stopped."], ["59d1699", "If somebody watching has told it to come up, and then the driver drops out, it keeps coming up."], ["ed637dc", "You left the box empty. It isn’t going to guess that you meant nought."], ["cf62ce5", "When the robot stops talking, the screen stops pretending."]],
  kutum: [["2d94f31", "No network, no clock, and checks that said both were fine."], ["9f0d1ea", "It used to look for updates in the middle of a run, and take nearly half a core to do it. Some laptops could learn from this."], ["89dbfdc", "If the only copy of a measurement is on the robot, I’m not allowed to write over it."]],
  durbin: [["0b16636", "I began again, with only the parts I could prove."], ["f3edaf7", "Going by when they turned up put 13 pictures in every 100 on the wrong instant. So now they’re counted."], ["efca41d", "Pull out one of its eyes and it tells you, then carries on when the eye comes back."]],
  rupsha: [["490ab0a", "The first version. The board that turned the wheels was a bought one."], ["14e7990", "It still lost the marker on the way in. That’s in the message too."], ["d9a3499", "The bought one’s gone, and so is the old body. The old numbers stayed, marked as the old body’s."]],
  dristy: [["48ab8ad", "I’d put a price in there. I took it out again."], ["40eb02e", "It ran on my desk. That isn’t the same as proven, so now it says which is which."]],
  "e-bhapa": [["4ca87e8", "The beginning, according to me."], ["89ebe61", "Sixteen minutes later. It doesn’t say which things."], ["dd0197f", "I’d said it backs up and turns round. I read the code properly, and it did neither."], ["04082d1", "Some of the wiring was wrong, and some of the signs. It also gets bored now, on purpose."]],
  "interview-bottle": [["69a7863", "The team’s entry task, done. Look at that face."], ["26ce94a", "Some of the exam had been in the textbook. I marked it again without those pages."], ["f1d4202", "Then I wrote down how each mark was worked out."]],
  "half-a-second": [["68b9e0b", "Twenty past two in the morning. “Seems” was doing a lot of work."], ["2abb176", "It used to say how fast the bottle was going. I checked what that was worth."], ["129a47f", "Now it thinks before it speaks."]],
  "four-leds": [["f3055e6", "Four in the morning, on the first of April."], ["f111e68", "It did work. It also never sat still, and I hadn’t asked why."], ["4e62239", "So now the lights dim as you get close. It’s how you’d tell a person."]],
  "trust-issues": [["989a2c0", "A straight line through some dots."], ["c9ccb3f", "What if some of the dots are lying?"], ["8c58ca7", "Now there’s a tool, and something that checks the tool."]],
  pareidolia: [["26611fd", "The most accurate message I’ve ever written."], ["f8a13ba", "Three years later I opened it up to see what it looks at."], ["538a0f3", "There’s a switch that lets it see faces in your furniture. I’d recommend it."]],
  "green-at-depth": [["df17b27", "Vison and all."], ["c88cdd3", "It worked on my desk. So I sank it, in a model, a metre at a time."], ["d533527", "It can tell an arrow from a green thing now. My first try had every arrow pointing backwards."]],
  "happy-little-trees": [["3b533cf", "It scored 100 %, and I didn’t ask why."], ["9adf5b3", "I turned it into C, and checked that it gives the same answers."], ["5d33807", "I’d written that nothing could score above 90 %. That isn’t how luck works."]],
  "start-page": [["1b29625", "From the first day in the log. It doesn’t say which logic."], ["8606084", "Two letters take you anywhere, if you know which two. So I wrote them down."], ["a84fdc8", "It said Duckduckgo on the label. It had been Google all along."]],
  den: [["fcf3c53", "One click used to throw away a password."], ["2bf9eea", "One careless scroll could take it to 150 %."], ["9561ef0", "If that’s what you called your Wi-Fi, I see you. So does my menu, now."]],
};
