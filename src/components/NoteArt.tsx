/**
 * Covers for the notes that have no photograph, drawn from the note's own numbers. Built on the server: plain SVG, no script.
 * Rule: every count, height and length here is one the note states or the recording holds. Where a position is only a picture, nothing is written on it.
 */
import type { ReactNode } from "react";
import evening from "@/benches/evening.json";
import arati from "@/data/arati.json";

const W = 640, H = 400, INK = "#eef3f8", DIM = "#8ea0b2", LINE = "#c4dcf53d", BLUE = "#3b8bff", RED = "#ff5747", AMBER = "#ffb340", TEAL = "#2fc4b2", COPPER = "#d08b52";
const f = (n: number) => +n.toFixed(1), range = (n: number) => Array.from({ length: n }, (_, i) => i);
const line = (p: [number, number][]) => p.map(([x, y], i) => `${i ? "L" : "M"}${f(x)} ${f(y)}`).join("");
const T = ({ x, y, s = 30, c = INK, at = "start", w = 640, children }: { x: number; y: number; s?: number; c?: string; at?: "start" | "middle" | "end"; w?: number; children: ReactNode }) => <text x={x} y={y} fontSize={s} fill={c} textAnchor={at} fontWeight={w} letterSpacing={-s * .02}>{children}</text>;

/** 19:54 to 21:39 on 15 December: how deep, and which 29 minutes the motors were allowed. */
function Evening() {
  const d = evening.depth as (number | null)[], n = d.length, cols = 320, top = 118, X = (i: number) => (i / n) * W, Y = (v: number) => top + Math.max(0, v) * 4.6; // floating, it reads a little above nought; that’s still the surface
 
  const pts: [number, number][] = range(cols).map((k) => { const cut = d.slice(Math.floor(k * n / cols), Math.floor((k + 1) * n / cols)).filter((v): v is number => v !== null); return [k * W / cols, cut.length ? Y(cut.reduce((a, b) => a + b, 0) / cut.length) : Y(0)]; });
  return <><rect width={W} height={H} fill="#04141c" /><rect width={W} height={top} fill="#020509" />
    {(evening.arm as [number, number][]).map(([a, b]) => <rect key={a} x={X(a / evening.step)} width={Math.max(3, X((b - a) / evening.step))} y={0} height={H} fill={BLUE} opacity=".2" />)}
    <path d={`${line(pts)}L${W} ${top}L0 ${top}Z`} fill={TEAL} opacity=".28" /><path d={line(pts)} fill="none" stroke="#7fe6d8" strokeWidth="3" strokeLinejoin="round" /><path d={`M0 ${top}H${W}`} stroke={INK} strokeWidth="2" opacity=".55" />
    <T x={28} y={70} s={44}>19:54</T><T x={W - 28} y={70} s={44} at="end">21:39</T></>;
}
/** Four jobs. The second one breaks, and the last two still happen. */
const Winners = () => <>{range(4).map((i) => { const x = 98 + i * 148, bad = i === 1; return <g key={i}>{i < 3 && <path d={`M${x + 52} 200H${x + 96}`} stroke={LINE} strokeWidth="6" strokeLinecap="round" />}<circle cx={x} cy={200} r={50} fill={bad ? "none" : BLUE} stroke={bad ? RED : BLUE} strokeWidth="7" />{bad ? <path d={`M${x - 17} 183L${x + 17} 217M${x + 17} 183L${x - 17} 217`} stroke={RED} strokeWidth="9" strokeLinecap="round" /> : <path d={`M${x - 20} 201L${x - 5} 217L${x + 22} 185`} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />}</g>; })}<path d="M194 134C218 74 296 74 332 134" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" /><path d="M334 112L334 138L309 132" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></>;
/** The same two minutes at three levels of trust: it changed its spot 0, 4 and 29 times. */
const Anchor = () => <>{([[0, 88, TEAL], [4, 200, AMBER], [29, 312, RED]] as const).map(([n, y, c]) => <g key={n}><path d={`M150 ${y}H604`} stroke={LINE} strokeWidth="3" /><T x={116} y={y + 24} s={68} at="end" c={c}>{n}</T><circle cx={164} cy={y} r={15} fill="none" stroke={INK} strokeWidth="6" />{range(n).map((i) => <circle key={i} cx={196 + (i + .5) * (404 / n)} cy={y} r={n > 9 ? 6 : 13} fill={c} />)}</g>)}</>;
/** Five orders, and the depth it thinks it was asked for walks from 20 cm to 39. */
function Nod() {
  const Y = (cm: number) => 34 + cm * 7.6, x = (i: number) => 40 + i * 94, p: [number, number][] = []; range(6).forEach((i) => { const y = Y(20 + i * 3.8); p.push([x(i), y], [x(i + 1) - (i === 5 ? 6 : 0), y]); });
  return <><rect width={W} height={H} fill="#04171d" /><rect width={W} height={34} fill="#020509" /><path d={`M0 34H${W}`} stroke={INK} strokeWidth="2" opacity=".5" /><path d={`M40 ${Y(20)}H604`} stroke={TEAL} strokeWidth="4" strokeDasharray="3 13" strokeLinecap="round" /><path d={line(p)} fill="none" stroke={AMBER} strokeWidth="11" strokeLinejoin="round" strokeLinecap="round" /><T x={40} y={Y(20) - 26} s={46}>20 cm</T><T x={598} y={Y(39) + 48} s={46} at="end" c={AMBER}>39 cm</T></>;
}
/** On, off, nothing heard yet, and nothing heard lately. Four answers, where there used to be two. */
const Four = () => <>{([[170, 118, "on"], [470, 118, "off"], [170, 292, "never"], [470, 292, "stale"]] as const).map(([x, y, k]) => <g key={k}><circle cx={x} cy={y} r={62} fill={k === "on" ? COPPER : k === "stale" ? "#d08b5233" : "none"} stroke={k === "on" || k === "stale" ? COPPER : k === "off" ? INK : DIM} strokeWidth="7" strokeDasharray={k === "never" ? "4 17" : k === "stale" ? "30 14" : undefined} strokeLinecap="round" />{k === "on" ? <path d={`M${x} ${y - 25}V${y + 25}`} stroke="#160c04" strokeWidth="11" strokeLinecap="round" /> : k === "off" ? <circle cx={x} cy={y} r={22} fill="none" stroke={INK} strokeWidth="10" /> : <T x={x} y={y + 24} s={68} at="middle" c={k === "stale" ? COPPER : DIM}>?</T>}</g>)}</>;
/** 71 transposes, 72 slices, 70 unsqueezes: 213 refusals, and the one line they all came from. */
const Shuffles = () => <>{range(213).map((i) => { const c = i % 24, r = Math.floor(i / 24); return <rect key={i} x={36 + c * 23.8} y={36 + r * 23.8} width={18} height={18} rx={3} fill={i < 71 ? BLUE : i < 143 ? TEAL : AMBER} opacity={.88} />; })}<rect x={36} y={318} width={568} height={42} rx={7} fill={INK} /></>;
/** 400 ms at sixty a second is 24 pictures. The queue kept the first four. */
const Boxes = () => <>{range(24).map((i) => { const kept = i < 4, c = i % 8, r = Math.floor(i / 8); return <rect key={i} x={38 + c * 71.5} y={62 + r * 98} width={58} height={78} rx={8} fill={kept ? AMBER : i === 23 ? "none" : "#c4dcf514"} stroke={i === 23 ? BLUE : kept ? AMBER : LINE} strokeWidth={i === 23 ? 7 : 2} />; })}{range(4).map((i) => <T key={i} x={67 + i * 71.5} y={114} s={36} at="middle" c="#1b1003">{i + 1}</T>)}</>;
/** The first ten seconds of a board on a table, in its own words. */
function Table() {
  const rows = (arati.imuStill.rows as number[][]).slice(0, 500), m = rows.map((r) => Math.hypot(r[1], r[2], r[3])), mean = m.reduce((a, b) => a + b, 0) / m.length, big = Math.max(...m.map((v) => Math.abs(v - mean)));
  return <><path d={line(m.map((v, i) => [i * W / 499, 175 - (v - mean) / big * 118]))} fill="none" stroke="#c58bff" strokeWidth="2.4" strokeLinejoin="round" /><rect x={206} y={318} width={228} height={24} rx={4} fill={INK} /><path d="M56 346H584" stroke={DIM} strokeWidth="7" strokeLinecap="round" /></>;
}
/** An answer about where you were arrives after you've turned the corner. */
const Corner = () => <><path d="M70 322H338Q398 322 398 262V70" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" /><circle cx={252} cy={322} r={19} fill="#000" stroke={AMBER} strokeWidth="8" /><circle cx={398} cy={92} r={23} fill={BLUE} /><path d="M268 302C330 250 470 220 508 92" fill="none" stroke={AMBER} strokeWidth="5" strokeDasharray="4 15" strokeLinecap="round" /><circle cx={508} cy={92} r={19} fill="none" stroke={RED} strokeWidth="8" /><path d="M424 92H482" stroke={RED} strokeWidth="5" strokeLinecap="round" /></>;
/** Always half a metre a second. What the code said, by how often a picture came. */
const Speed = () => <><path d="M44 74H596" stroke={TEAL} strokeWidth="10" strokeLinecap="round" /><T x={44} y={52} s={34} c={TEAL}>0.5</T>{([.05, .02, .01, .008]).map((v, i) => { const h = v / .5 * 256, x = 60 + i * 142; return <g key={v}><rect x={x} y={74} width={94} height={256} rx={6} fill="#c4dcf50f" /><rect x={x} y={330 - h} width={94} height={h} rx={3} fill={AMBER} /><T x={x + 47} y={372} s={32} at="middle" c={AMBER}>{v}</T></g>; })}</>;
/** The same pixel, 6.222 both times. The ruler moved: 11.156 metres, then 0.682. */
const Ruler = () => <>{([[128, 11.156, TEAL], [296, .682, RED]] as const).map(([y, m, c]) => <g key={y}><path d={`M44 ${y}H596`} stroke={LINE} strokeWidth="5" strokeLinecap="round" />{range(5).map((i) => <path key={i} d={`M${44 + i * 138} ${y}v18`} stroke={LINE} strokeWidth="4" />)}<path d={`M44 ${y}H${f(44 + m / 20 * 552)}`} stroke={c} strokeWidth="10" strokeLinecap="round" /><g transform={`translate(${f(44 + m / 20 * 552)} ${y - 8})`} fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"><path d="M-17 -62V0M-17 -29H17V0" /></g><T x={596} y={y - 24} s={42} at="end" c={c}>{m.toFixed(2)} m</T></g>)}</>;

/** Three parts the start-up file reaches, and the fourth one, finished, tested and joined to nothing. */
const Unplugged = () => <><path d="M132 200H216M216 200C262 200 262 84 312 84H380M216 200H380M216 200C262 200 262 316 312 316H380" fill="none" stroke={BLUE} strokeWidth="8" strokeLinecap="round" /><circle cx={96} cy={200} r={36} fill={BLUE} /><path d="M86 183L113 200L86 217Z" fill="#fff" />{[84, 200, 316].map((y) => <rect key={y} x={380} y={y - 34} width={68} height={68} rx={12} fill={BLUE} />)}<rect x={526} y={166} width={68} height={68} rx={12} fill="none" stroke={RED} strokeWidth="7" strokeDasharray="15 11" /><path d="M526 200H506" stroke={RED} strokeWidth="8" strokeLinecap="round" /></>;
/** Thirty centimetres by the tape, 31.09 by the camera: the worst of the three slides. Drawn to scale. */
const Slide = () => { const x = (cm: number) => 52 + cm * 16.8; return <><path d={`M${x(0)} 96L${x(0) - 34} 262H${x(0) + 34}Z`} fill="#c4dcf512" /><path d={`M${x(31.09)} 96L${x(31.09) - 34} 262H${x(31.09) + 34}Z`} fill="#3b8bff38" />{range(26).map((i) => <circle key={i} cx={24 + i * 24} cy={274 + (i * 7 % 3) * 7} r={3.2} fill={DIM} />)}<g fill="none" stroke={DIM} strokeWidth="5"><rect x={x(0) - 30} y={56} width={60} height={40} rx={8} strokeDasharray="8 8" /></g><rect x={x(31.09) - 30} y={56} width={60} height={40} rx={8} fill={BLUE} /><circle cx={x(31.09)} cy={76} r={10} fill="#fff" /><path d={`M${x(0) + 46} 76H${x(31.09) - 52}`} stroke={LINE} strokeWidth="5" strokeDasharray="3 13" strokeLinecap="round" /><rect x={x(0)} y={318} width={x(30) - x(0)} height={34} rx={4} fill={AMBER} />{range(31).map((i) => <path key={i} d={`M${x(i)} 318v${i % 10 ? 10 : 20}`} stroke="#1b1003" strokeWidth="2.5" />)}<path d={`M${x(31.09)} 300V366`} stroke={BLUE} strokeWidth="7" strokeLinecap="round" /><T x={x(15)} y={206} s={64} at="middle">31.09</T><T x={x(15)} y={390} s={26} at="middle" c={AMBER}>30</T></>; };
/** Four photographs. It used to read the picture five times; now it reads it once and hands it round. */
const Once = () => { const eye = (x: number, y: number, r: number, c: string) => <g key={`${x}-${y}`}><path d={`M${x - r * 1.7} ${y}Q${x} ${y - r * 1.75} ${x + r * 1.7} ${y}Q${x} ${y + r * 1.75} ${x - r * 1.7} ${y}Z`} fill={INK} /><circle cx={x} cy={y} r={r * .62} fill={c} /></g>; return <>{range(5).map((i) => eye(84 + i * 118, 92, 27, RED))}<path d="M36 176H604" stroke={LINE} strokeWidth="3" /><path d="M206 290H262" stroke={LINE} strokeWidth="6" strokeLinecap="round" />{eye(124, 290, 42, BLUE)}{range(4).map((i) => <g key={i}><rect x={286 + i * 82} y={256} width={64} height={68} rx={8} fill="#3b8bff30" stroke={BLUE} strokeWidth="5" /><path d={`M${297 + i * 82} 308l13 -17l10 11l9 -15l11 21Z`} fill={BLUE} /></g>)}</>; };

const ART: Record<string, () => ReactNode> = { "a-capability-is-only-real": Unplugged, "turning-a-camera-into-a-sensor": Slide, "the-bank-that-ran-the-backbone-five-times": Once, "an-hour-and-three-quarters": Evening, "i-read-the-winners-code": Winners, "arati-hold-anchor": Anchor, "arati-depth-control": Nod, "srot-power-and-hull": Four, "the-71-transposes": Shuffles, "the-frame-age-problem": Boxes, "what-thirty-minutes-of-sitting-still-taught-us": Table, "low-cost-vio-and-the-dvl-question": Corner, dhara: Speed, matra: Ruler };
/** What the drawing says, for the notes that open with it. */
export const SAYS: Record<string, string> = {
  dhara: "It was always doing half a metre a second. The orange is what my code said, for a picture every 100, 40, 20 and 17 milliseconds.",
  "the-71-transposes": "Every square is something the chip refused to do: 213 of them. The white bar is the one line of code they all came from.",
  "a-capability-is-only-real": "Three things the robot starts, and one that’s finished, tested and plugged into nothing.",
  "turning-a-camera-into-a-sensor": "The tape said 30 centimetres and the camera said 31.09. That’s the worst of the three.",
  "the-bank-that-ran-the-backbone-five-times": "Top: reading one picture five times. Bottom: once.",
  "the-frame-age-problem": "The 24 pictures that went by while the robot was busy. It got the first four. It wanted the blue one.",
  "what-thirty-minutes-of-sitting-still-taught-us": "Ten seconds of a board that isn’t moving. The purple is what it felt.",
};
export const hasArt = (slug: string) => slug in ART;
export default function NoteArt({ slug }: { slug: string }) { const Draw = ART[slug]; return <svg className="note-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Draw /></svg>; }
