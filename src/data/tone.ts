/**
 * Every project has a colour of its own, taken from the thing itself where there is one: E-Bhapa's amber plastic, Arati's red hull, the pink of the Den's
 * desktop, the green boxes round the rover's keys. The room stays black and the site itself stays blue.
 * [signal, why]. Everything else is worked out from the signal: ink that reads on black, and black or white on top of it.
 */
export const TONES: Record<string, [string, string]> = {
  arati: ["#ff4b36", "the hull"], duburi: ["#17a9cf", "the pool at the bottom"], "arati-sim": ["#5fb0ea", "a sky nobody has been under"], rupsha: ["#a7c038", "field kit"],
  "mongol-tori": ["#35c759", "the detector's boxes"], "e-bhapa": ["#ff9a1f", "amber acrylic"], durbin: ["#16b8a6", "coated glass"], gimbal: ["#2f80ff", "anodised rings"], aerd: ["#ff6a2b", "the engine, lit"], meghdhut: ["#a9c1ee", "cloud"],
  "green-at-depth": ["#27c463", "the arrow"], "interview-bottle": ["#3cc4e8", "bottle plastic"], "four-leds": ["#ff5470", "one LED"], dristy: ["#2dd4c0", "its own boxes"], den: ["#ec4f93", "the desktop"], pareidolia: ["#e79a72", "skin"],
  "half-a-second": ["#f0b13c", "late light"], "trust-issues": ["#f2794b", "the liars"], passless: ["#7cc7f2", "a key"], "secure-p2p-chat": ["#7bd389", "a terminal"], "start-page": ["#6f86ff", "a clock at night"], nvim: ["#e0669f", "the 2022 theme"],
  "robot-class": ["#d7ec6a", "yellow chalk"], evals: ["#b7c3d3", "a gauge"], ekchokh: ["#ff7a45", "near, in its own colours"], northless: ["#e3c56e", "its own arrow"], "radio-lab": ["#ffd166", "the tone, marked"], "small-boards": ["#2f9e62", "solder mask"], "drowsy-driver": ["#ffe14d", "the line down the middle of the road"], zondo: ["#3fe0a0", "the box round a person"], "punctual-pi": ["#ee4f6d", "a raspberry"], "happy-little-trees": ["#63b558", "leaves"], dhrubotara: ["#ffd489", "a star"], dhara: ["#29b2ff", "a stream"], matra: ["#ee6f45", "a ruler's edge"], "comma-calib": ["#8bd450", "openpilot's lane"],
  batighor: ["#ffd23f", "the lamp"], kutum: ["#c98f5a", "driftwood"], hengla: ["#1fae83", "solder mask"], bondor: ["#f4a63f", "harbour lights"], "srot-boards": ["#cf8a4e", "copper"],
};
const lum = (hex: string) => { const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const mix = (hex: string, to: number, k: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - k) + to * k).toString(16).padStart(2, "0")).join("");
/** Black or white, whichever reads better on the colour. */
export const onTone = (hex: string) => ((1.05) / (lum(hex) + .05) >= 4.5 ? "#fff" : "#04070b");
/** The colour as text on black: lightened until it reads. */
export const inkOf = (hex: string) => { let k = 0, c = hex; while ((lum(c) + .05) / .05 < 7 && k < .7) c = mix(hex, 255, k += .05); return c; };
const vars = (hex: string) => `--signal:${hex};--signal-ink:${inkOf(hex)};--on-signal:${onTone(hex)};--signal-deep:${mix(hex, 0, .55)}`;
/** One rule per project: for anything marked with data-tone, and for the whole page when its article is. */
export const toneCss = Object.entries(TONES).map(([k, [hex]]) => `[data-tone="${k}"],:root:has(main>[data-tone="${k}"]){${vars(hex)}}`).join("");
