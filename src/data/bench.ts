/** The machines on the bench and what is true about each part of them. Every line must hold up at its link. */
import type { Name } from "@/bench/stage";
export interface BenchItem { id: Name; slug: string; picto: string; name: string; bn?: string; what: string; note: string; see: string; decide: string; move: string }
export const bench: BenchItem[] = [
  { id: "e-bhapa", slug: "e-bhapa", picto: "e-bhapa", name: "E-Bhapa", bn: "ই-ভাপা", what: "My one-night robot, 2024", note: "On the real one the head doesn’t turn. The last servo had burnt out.",
    see: "One ultrasonic sensor. It knows how far away the wall is and nothing else about the world.", decide: "An Arduino. I asked it for −255 and the motor library heard 1.", move: "Four cheap hobby motors. Superb at going forwards." },
  { id: "arati", slug: "arati", picto: "arati", name: "Arati", bn: "আরতি", what: "Underwater robot, with Rakibul Islam", note: "Our final CAD, part for part. The one that swam is the hull before it.",
    see: "There’s a camera, but it didn’t steer December’s runs. Depth, heading and a clock did.", decide: "A Raspberry Pi says where to go. A separate board keeps it level, 500 times a second.", move: "Seven thrusters. One pushes, two steer, two hold depth and two keep it level." },
  { id: "arm", slug: "mongol-tori", picto: "mongol-tori", name: "Typing arm", what: "For a Mars rover contest, 2025", note: "Real link lengths, real geometry. Try typing.",
    see: "A camera finds each key and reads its label. Finding a key and pressing it are two different jobs.", decide: "Two links, 15.5 and 14 inches, and the trigonometry to put the end of them on a letter.", move: "A threaded rod for a fingertip. Not elegant. Keys don’t mind." },
  { id: "durbin", slug: "durbin", picto: "durbin", name: "Durbin", bn: "দূরবীন", what: "Stereo camera, still on the bench", note: "An illustration, not a portrait. Real shutters don’t have eyelids.",
    see: "Two cameras that open together. On the bench it kept them in step for twelve minutes, 86,456 exposures each.", decide: "One tiny microcontroller keeps both cameras and the motion sensor on the same clock.", move: "Nothing moves. The robot it rides on will, which is why both eyes have to blink together." },
  { id: "gimbal", slug: "gimbal", picto: "gimbal", name: "Rocket gimbal", what: "Two servos keeping a motor pointed, 2024", note: "How it works, not what ours looked like. It ran on a lab bench.",
    see: "One small motion sensor that says how far it’s tipping. My first filter for it had no memory.", decide: "Two PID loops, one for each axis. For a while, one loop was driving both servos.", move: "Tilt the nozzle left and the rocket’s nose goes right. You get used to it." },
  { id: "rupsha", slug: "rupsha", picto: "rupsha", name: "Rupsha", bn: "রূপসা", what: "A small rover, still being built", note: "The planned chassis. So far it has only driven inside a computer.",
    see: "One camera, pitched up 17 degrees so a marker on a post stays in the picture.", decide: "A Raspberry Pi picks the way. A small board owns the wheels, and stops them if the Pi goes quiet.", move: "One motor on the back axle. The front wheels steer, the inside one a little more." },
];
export const jobs = [
  { id: "eye", key: "see", picto: "see", title: "See", line: "First it needs eyes, and the honesty to say when they’ve stopped working.", mine: "My fix for a robot that trusted a frozen camera", href: "https://github.com/Compasless/arati_ws/commit/e47dd3870a510db14115a53aa7c8edb60a9e5a73" },
  { id: "brain", key: "decide", picto: "decide", title: "Decide", line: "Then something has to choose, quickly, and still choose well when a message never arrives.", mine: "What I believed about this, and what was true", href: "/lessons/" },
  { id: "muscle", key: "move", picto: "move", title: "Move", line: "Then it moves, which is where you find out.", mine: "Five runs out of five, on film", href: "/notes/arati-water-tests/" },
] as const;
