/** Arati from the camera to the propeller. `who` follows the contributor lists on GitHub; `from` names what we built on. Facts: ../docs/v1/EVIDENCE.md. */
export interface Link { id: string; picto: string; name: string; line: string; who: string; href: string; at: string }
export const chain: Link[] = [
  { id: "light", picto: "dristy", name: "Light", line: "An ordinary USB camera. We measured the lens ourselves, because water changes what it sees.", who: "Me", href: "/notes/one-lens-two-fields-of-view/", at: "One lens, two fields of view" },
  { id: "see", picto: "see", name: "See", line: "The detector keeps only the newest picture. A late answer about an old one is worse than none.", who: "Me", href: "/notes/the-frame-age-problem/", at: "The frame-age problem" },
  { id: "decide", picto: "decide", name: "Decide", line: "The mission says dive, go, turn, stop. It never mentions a motor.", who: "Me", href: "https://github.com/Compasless/arati_ws", at: "arati_ws" },
  { id: "hold", picto: "board", name: "Hold", line: "Our SROT board corrects depth and heading 500 times a second. Its firmware is called Hengla.", who: "Rakibul leads. I wrote parts of depth, turning and position hold.", href: "https://github.com/Compasless/srot-control-board", at: "srot-control-board" },
  { id: "cut", picto: "magnet", name: "Cut", line: "A magnet on the outside switches the thrusters off. It doesn’t ask my software first. Good.", who: "Rakibul", href: "https://github.com/Compasless/srot_power_subsystem", at: "srot_power_subsystem" },
  { id: "drive", picto: "esc", name: "Drive", line: "Motor firmware for thrusters that run both ways, grown from the open-source Bluejay. We made the flasher and the setup page to go with it.", who: "Rakibul leads. I contribute.", href: "https://github.com/Compasless/srot-esc-firmware", at: "srot-esc-firmware" },
  { id: "push", picto: "move", name: "Push", line: "A drone motor, in a housing and propeller of our own. We haven’t measured its thrust yet, so there’s no number here.", who: "Rakibul", href: "/notes/arati/", at: "The hull it goes in" },
];
