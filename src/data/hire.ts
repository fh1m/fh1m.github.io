/** For somebody deciding whether to hire Fahim, or Compasless. Every line links to where it can be checked. Numbers about the boards are Compasless's own (compasless.github.io, read 24 December 2026). */
export interface Job { hand: string; do: string; href: string; link: string }
export const me: Job[] = [
  { hand: "A camera somebody has to trust", do: "I’ll find out what it can really see, how late it is, and which moment each picture belongs to.", href: "/work/durbin/", link: "Two cameras, one instant" },
  { hand: "A detector that’s brilliant on your laptop", do: "I’ll try it on a bad day in different light, and then get it onto a chip that fits in the machine.", href: "/work/duburi/", link: "0.995, and then the pool" },
  { hand: "A robot that has to finish a job by itself", do: "The mission, and what it does when the thing it was looking for isn’t there. That’s most of the mission.", href: "/work/arati/", link: "Five runs out of five" },
  { hand: "Several people’s code that ought to agree", do: "I led engineering on two robots at once. The bugs lived between people, so that’s where I’d look.", href: "/notes/duburi/", link: "Three years of that" },
];
export const us: Job[] = [
  { hand: "A machine that has to hold still", do: "SROT, our control board, and Hengla, its firmware. 195 parts, two chips, and a correction 500 times a second.", href: "https://compasless.github.io/srot/index.html", link: "Scroll through the board" },
  { hand: "Motors that run both ways and tell the truth", do: "Our motor firmware reports the speed it’s really turning. You set it up from a web page.", href: "https://compasless.github.io/srot-esc-configurator/", link: "Open the set-up page" },
  { hand: "Something that must stop when it’s told", do: "A magnet cuts the power to the thrusters. No software is asked for its opinion.", href: "/work/srot-boards/", link: "The magnet" },
  { hand: "An operator who can’t see the robot", do: "Bondor shows what it’s doing and keeps the record for afterwards.", href: "https://compasless.github.io/bondor/index.html", link: "Fly a pretend one in your browser" },
];
/** Where to look first, by how much time somebody has. */
export const time: { have: string; see: [string, string, string][] }[] = [
  { have: "Thirty seconds", see: [["Résumé, two pages", "/cv/fahim-faisal-cv.pdf", "A PDF, for the folder it has to go in."], ["Eight lines on where I’ve been", "/#been", "Teams, dates and what I did there."]] },
  { have: "Five minutes", see: [["The robot’s own recording", "/#pool", "Six runs with nobody steering. Drag through them."], ["One fix, line by line", "/thinking/#fix", "Break it, and see which line notices."]] },
  { have: "An afternoon", see: [["Arati, the long version", "/work/arati/", "What it does, what broke, and what it still can’t do."], ["The log", "/log/", "Every public commit, and seven bugs you can walk through."], ["All of the code", "https://github.com/Compasless", "The tests are the interesting part."]] },
];
