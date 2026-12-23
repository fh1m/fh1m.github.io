/** Robots photographed from their CAD every five degrees, shut and taken apart, for Pair.tsx. Pictures only: the CAD itself is not published.
 *  `pin` is a point the pictures were shot with. How they are made: scripts/turntable/README.md. */
export interface Piece { pin: string; name: string; says: string }
export interface Robot { id: string; name: string; alt: string; line: string; /** A flat robot leaves the top of its picture empty, so the heading can sit in it. */ low?: boolean; parts: Piece[] }
/** Part facts: BRACU Duburi's 2025 report (slingshot, five feet, dropper) and 2026 draft report (same hull, scooping claw, eighth thruster, flat hull) and the part names in the CAD. */
export const duburiPair: Robot[] = [
  { id: "duburi", name: "Duburi", alt: "Duburi, drawn from its CAD: a grey eight-sided hull with brass-ringed windows, red latches, eight thrusters and two torpedoes", line: "The big one. Eight sides, so it doesn’t mind which way it’s going.", parts: [
    { pin: "eye", name: "A window", says: "Acrylic, in a brass ring. One camera looks out of this one, and another looks straight down. My part starts behind the glass." },
    { pin: "torp", name: "The torpedoes", says: "A slingshot, on rails. In 2025 they went about five feet. The part’s called Torpedo Launcher final v6, which tells you about the first five." },
    { pin: "claw", name: "The claw", says: "Evil Claw Grabber Mk.3, improved. That’s its name in the files. The fingers come in and forward at once, so they end up underneath things." },
    { pin: "drop", name: "The dropper", says: "It lets go of a marker over the right bin. Letting go at the right moment is most of robotics." },
    { pin: "latch", name: "The latches", says: "Eight of them hold the lid down. Everything I wrote is on the dry side." },
    { pin: "jets", name: "The thrusters", says: "Eight. Four push up and down. Four sit at an angle and do everything else." },
  ] },
  { id: "dubomini", name: "Dubomini", alt: "Dubomini, drawn from its CAD: a flat black box with a clear lid, electronics inside and eight thrusters round it", line: "The small one, which did the running about. It’s flat because at that size the water hardly notices.", parts: [
    { pin: "fan", name: "The computer", says: "The one with the fan. It looks at every picture and says what’s in it. This is where my part lives." },
    { pin: "auto", name: "The autopilot", says: "You give it a heading and a depth, and it does the worrying." },
    { pin: "batt", name: "The batteries", says: "One down each side. Without them it’s a very good box." },
    { pin: "eye", name: "The window", says: "The forward camera sits behind this. If it can’t see, everything above is just luggage." },
    { pin: "lid", name: "The lid", says: "Clear, so you can look in and worry." },
    { pin: "jets", name: "The thrusters", says: "Eight. The year before it had seven, with one off to the side, and it nodded all the way down." },
  ] },
];
/** Arati's hull in the December film, from September's CAD. Its parts are read off that CAD. */
export const firstHull: Robot[] = [
  { id: "arati-first", name: "Arati", low: true, alt: "Arati’s first hull, drawn from its CAD: a grey box between two red cones, with round tunnels through them and handles underneath", line: "Seventy centimetres of robot, nose to tail.", parts: [
    { pin: "eye", name: "The nose", says: "A camera goes behind this window. On the night of the film it had no say in anything." },
    { pin: "tube", name: "The tunnels", says: "A thruster sits inside and pushes the whole robot sideways." },
    { pin: "tail", name: "The tail", says: "One thruster. Going forward is this, and nothing else." },
    { pin: "body", name: "The box", says: "The dry part. Everything that thinks goes in here." },
    { pin: "lid", name: "The lid", says: "Take it off and you’re inside. Put it back badly and so is the pool." },
    { pin: "cone", name: "The cones", says: "Red, and mostly holes. The water goes straight through. They’re there to look after the thrusters." },
    { pin: "grip", name: "The handles", says: "For getting it out again. It’s heavier wet." },
  ] },
];
