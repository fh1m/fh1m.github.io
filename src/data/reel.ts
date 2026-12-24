/**
 * Looking inside the real machines. The pictures are Compasless's own renders of its final CAD (compasless.github.io), a numbered set for each machine, with the place of every label worked out per picture.
 * `at` is the picture that belongs to the words (counted from 0 in the wide set). `side` is where the words stand; the labels use the other side.
 * Sizes and names are from the CAD and the Compasless site. The hull shown has not swum; the one before it has.
 */
export interface Stop { at: number; side?: "right"; title: string; says: string; href?: string; link?: string }
export interface Reel { set: "arati" | "srot"; from: number; to: number; stops: Stop[]; more: [string, string]; note?: string }
/** How many pictures each set has: wide screens, then upright ones, which skip every other picture. */
export const count = { arati: [420, 210], srot: [144, 72] } as const;
export const reels: Record<string, Reel> = {
  arati: { set: "arati", from: 0, to: 396, more: ["https://compasless.github.io/arati/index.html", "Arati, at Compasless"], stops: [
    { at: 3, title: "Look inside", says: "This is all of it, with a bit of air in between. Keep scrolling and it puts itself back together, which is more than I can say for most things I’ve taken apart." },
    { at: 38, title: "The board that holds it still", says: "SROT. Rakibul designed it. Five hundred times a second it decides what seven thrusters should do. My code can ask. It can’t reach past it.", href: "/work/hengla/", link: "Get closer to the board" },
    { at: 79, title: "The computer that decides", says: "Kutum. A Raspberry Pi, with a chip on its back that does nothing but look. This is where my code lives.", href: "/work/kutum/", link: "Kutum, and how the last one burned" },
    { at: 121, side: "right", title: "Two batteries, one magnet", says: "Orange is for the thrusters and blue’s for the computers. A magnet on the outside holds the orange one on. Take it away and the legs stop. The brain gets to see it happen.", href: "/work/srot-boards/", link: "The magnet" },
    { at: 157, title: "The only dry place", says: "All of that slides into one square tube, 248 mm long. Everything else you can see is supposed to get wet." },
    { at: 194, side: "right", title: "Seven propellers", says: "Two hold it up and stop it nodding. Two slide it sideways and turn it round. Two stop it rolling over. One, at the back, pushes." },
    { at: 231, title: "Red gets wet, black floats", says: "The red ends fill with water. The black shell’s foam, three and a half litres of it, and it’s the reason the robot comes back up." },
    { at: 288, side: "right", title: "Shut", says: "702 mm from end to end, and one person can carry it. This one hasn’t been in the water yet. The one before it has, and that’s the one in the film." },
    { at: 331, title: "You can still see its face", says: "The board has a screen, and the screen has a window. Once it’s sealed, that’s how you know somebody’s in." },
    { at: 392, title: "It looks at the floor", says: "The box says this camera sees 63.8 degrees. Water bends light, so down there it should be 46.7. If you forget that, everything’s closer than you think." },
  ] },
  kutum: { set: "arati", from: 58, to: 91, more: ["https://compasless.github.io/work/index.html#kutum", "Kutum, at Compasless"], stops: [
    { at: 68, title: "The thing people step over", says: "The green one at the bottom’s a Raspberry Pi 5. You could buy one this afternoon. Every mission Arati swam in December ran on it." },
    { at: 79, title: "And the one on its back", says: "That’s the Hailo-8. It can’t do anything but multiply, on about two and a half watts. Luckily, seeing is mostly multiplying." },
    { at: 89, title: "One cable out", says: "Everything it decides leaves on one USB cable. “Go forward for three seconds” is 44 bytes. The board does the rest, and doesn’t ask how it’s feeling.", href: "/work/hengla/", link: "Where the cable goes" },
  ] },
  "srot-boards": { set: "arati", from: 100, to: 137, more: ["https://compasless.github.io/work/index.html#power", "The power board, at Compasless"], stops: [
    { at: 108, side: "right", title: "Two batteries that don’t share", says: "One runs the thrusters, one runs the computers. When a thruster gets greedy, nobody’s memory gets wiped." },
    { at: 125, side: "right", title: "Between the orange one and the water", says: "The little board with the yellow terminals watches for a magnet. The two underneath spin the motors and say how fast they’re really going.", href: "https://compasless.github.io/srot-esc-configurator/", link: "Set one up in your browser" },
  ] },
  hengla: { set: "srot", from: 0, to: 143, more: ["https://compasless.github.io/srot/index.html", "SROT, at Compasless"], stops: [
    { at: 3, title: "This is SROT", says: "195 parts on 60 by 100 millimetres. Rakibul drew it. Hengla’s the program that lives on it, and it’s his too. I’m allowed in to change things." },
    { at: 46, title: "The chip that’s never busy", says: "Balancing has one of its two cores to itself. Nothing I write is allowed on there, however urgent I say it is." },
    { at: 74, side: "right", title: "The chip that talks to motors", says: "It tells each one how hard to push, and listens to how fast it’s turning. So “I told it to” and “it did” are two different messages." },
    { at: 99, title: "Two opinions on which way is up", says: "One’s fast. One’s steady. If a robot only asks one of them, it has no way to find out it’s wrong." },
    { at: 121, side: "right", title: "Somewhere to plug in", says: "USB, Ethernet, a radio, and a memory card that remembers what everybody said, including the embarrassing bits." },
    { at: 143, title: "All on one board", says: "The robot that swam in December had the same two chips on boards you can buy. This one puts them in the same room." },
  ] },
};
