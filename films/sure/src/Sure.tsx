import { useMemo, type CSSProperties } from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import Picto from "@/components/Picto";
import { FACE } from "@/lib/lesson-face";
import { TONES, inkOf } from "@/data/tone";
import { work } from "@/data/work";
import { lessons } from "@/data/lessons";
import beats from "../beats.json";

const plain = (s: string) => s.replace(/<[^>]+>/g, ""), OUT = Easing.bezier(.16, 1, .3, 1), IN = Easing.bezier(.7, 0, .84, 0), both = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const face = (slug: string) => FACE[slug] ?? slug, tone = (slug: string) => { const l = lessons.find((x) => x.slug === slug); return (TONES[slug] ?? TONES[l?.project ?? ""] ?? TONES[face(slug)] ?? ["#0a68ff"])[0]; };
/** Everything the site says I was sure about: one from most projects, and all the lessons. */
const ALL = [...Object.entries(work).flatMap(([slug, w]) => (w.turn ? [{ slug, text: plain(w.turn.thought) }] : [])), ...lessons.map((l) => ({ slug: l.slug, text: plain(l.believed) }))];
/** Lines are broken by hand-rule, not by the browser, so that each one can be struck through by itself. */
const greedy = (text: string, max: number) => { const out: string[] = []; let line = ""; for (const w of text.split(" ")) { if (line && (line + " " + w).length > max) { out.push(line); line = w; } else line = line ? line + " " + w : w; } return [...out, line]; };
/** Then squeezed until one more would spill, so no word is left alone on the last line. */
const wrap = (text: string, max: number) => { const n = greedy(text, max).length; let m = max; while (m > 8 && greedy(text, m - 1).length === n) m--; return greedy(text, m); };
/** Big type breathes where the sentence does. */
const speak = (text: string, max: number) => { const parts = text.match(/[^.?!]+[.?!]+(?=\s|$)|[^.?!]+$/g)?.map((t) => t.trim()).filter(Boolean) ?? [text]; const out = parts.length > 1 ? parts.flatMap((t) => wrap(t, max)) : []; return out.length && out.length <= 4 ? out : wrap(text, max); };
const textWidth = (r: Room) => (r.tall ? r.W - r.pad * 2 : r.W * .56);
const useBeat = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(); return (f / fps) * (beats.bpm / 60); };
type Room = { W: number; H: number; tall: boolean; pad: number };

/** One statement: it rises word by word, then gets a line through it. */
function Say({ text, at, strike, size, room, colour, dim }: { text: string; at: number; strike?: number; size: number; room: Room; colour: string; dim?: boolean }) {
  const b = useBeat(), lines = speak(text, Math.floor(textWidth(room) / (size * .445))), gone = strike === undefined ? 0 : interpolate(b, [strike, strike + .3], [0, 1], both); let n = 0;
  return <div style={{ fontSize: size, lineHeight: 1.06, letterSpacing: "-.034em", fontWeight: 640, color: interpolateHex("#f2f6fb", "#66768a", gone) }}>
    {lines.map((l, i) => { const words = l.split(" "), cut = strike === undefined ? 0 : interpolate(b, [strike + i * .1, strike + .34 + i * .1], [0, 100], { ...both, easing: OUT });
      return <div key={i} style={{ position: "relative", width: "fit-content", whiteSpace: "pre" }}>
        {words.map((w, j) => { const d = at + (dim ? 0 : n++ * .045); return <span key={j} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: ".12em", marginBottom: "-.12em" }}><span style={{ display: "inline-block", whiteSpace: "pre", translate: `0 ${interpolate(b, [d, d + .6], [110, 0], { ...both, easing: OUT })}%` }}>{w + (j < words.length - 1 ? " " : "")}</span></span>; })}
        <i style={{ position: "absolute", left: "-.12em", top: "50%", height: ".105em", width: `calc(${cut}% + ${cut ? .24 : 0}em)`, borderRadius: 99, background: colour, opacity: cut ? 1 : 0 }} />
      </div>; })}
  </div>;
}
const interpolateHex = (a: string, c: string, k: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
const Icon = ({ slug, size, style }: { slug: string; size: number; style?: CSSProperties }) => <div style={{ width: size, height: size, color: "#f2f6fb", "--signal": tone(slug), "--signal-deep": "#0a1420", "--room": "#000", ...style } as CSSProperties}><Picto name={face(slug)} /></div>;
/** The thing I was wrong about, as big as the sentence. A line through the words knocks it over; the truth stands it up again, or it falls out of the picture. */
function Star({ slug, room, from, hit, up, out }: { slug: string; room: Room; from: number; hit: number; up?: number; out: number }) {
  const b = useBeat(), size = room.tall ? room.W * .4 : room.H * .56, t = Math.max(0, b - hit), side = room.tall ? 0 : 1;
  const tip = up === undefined ? t * 62 : interpolate(b, [hit, hit + .18, hit + .5, up, up + .7], [0, -24, -17, -17, 0], both), fall = up === undefined ? -190 * t + 1150 * t * t : interpolate(b, [hit, hit + .12, hit + .45, up, up + .6], [0, -34, 26, 26, 0], both), push = up === undefined ? t * 190 * (room.tall ? .5 : 1) : 0;
  return <div style={{ position: "absolute", left: side ? room.W * .81 - size / 2 : room.pad, top: side ? room.H / 2 - size / 2 : room.H * .13, opacity: interpolate(b, [from, from + .15, out - .3, out], [0, 1, 1, 0], both), translate: `${push + interpolate(b, [from, from + .55], [side ? 260 : 0, 0], { ...both, easing: OUT })}px ${fall}px`, rotate: `${tip + interpolate(b, [from, from + .7], [16, 0], { ...both, easing: OUT })}deg`, scale: String(interpolate(b, [from, from + .55], [.72, 1], { ...both, easing: OUT })) }}><Icon slug={slug} size={size} /></div>;
}
/** The light a strike gives off. */
function Flash({ at, slug, room }: { at: number; slug: string; room: Room }) {
  const b = useBeat(), k = interpolate(b, [at, at + .08, at + 1.5], [0, 1, 0], both); return k ? <AbsoluteFill style={{ opacity: k * .34, background: `radial-gradient(${room.W * .75}px ${room.H * .7}px at ${room.tall ? "42% 40%" : "78% 50%"}, ${tone(slug)}, transparent 70%)` }} /> : null;
}
function Slow({ s, room }: { s: (typeof beats.slow)[number]; room: Room }) {
  const b = useBeat(); if (b < s.in - .1 || b > s.out) return null;
  const long = s.say.reduce((n, [t]) => n + String(t).length, 0) + s.found.reduce((n, [t]) => n + String(t).length, 0), size = room.W * (room.tall ? (long > 130 ? .078 : .088) : long > 150 ? .043 : long > 95 ? .056 : .064), away = interpolate(b, [s.out - .35, s.out], [0, 1], { ...both, easing: IN }), ink = inkOf(tone(s.slug));
  return <><Flash at={s.strike} slug={s.slug} room={room} /><Star slug={s.slug} room={room} from={s.in} hit={s.strike} up={Math.max(Number(s.found[0][1]), s.strike + .6)} out={s.out} /><AbsoluteFill style={{ padding: room.pad, paddingTop: room.tall ? room.H * .3 : room.pad, justifyContent: "center", gap: size * .42, opacity: 1 - away, translate: `0 ${-away * 60}px` }}>
    <div style={{ display: "grid", gap: size * .16 }}>{s.say.map(([t, at], i) => <Say key={i} text={String(t)} at={Number(at)} strike={s.strike + i * .16} size={size} room={room} colour={tone(s.slug)} />)}</div>
    <div style={{ display: "grid", gap: size * .16, minHeight: size * 1.1 }}>{s.found.map(([t, at], i) => <div key={i} style={{ "--c": ink } as CSSProperties}><Say text={String(t)} at={Number(at)} size={size} room={room} colour={ink} /></div>)}</div>
  </AbsoluteFill></>;
}
/** Where every wrong idea ends up: packed into columns, shortest column first. */
function useWall(room: Room) {
  return useMemo(() => { const cols = room.tall ? 2 : 3, gap = room.tall ? 44 : 56, w = (room.W - room.pad - gap * (cols - 1)) / cols, size = room.tall ? 22 : 20, lh = size * 1.3, max = Math.floor(w / (size * .485)), tall = Array(cols).fill(0) as number[];
    const at = ALL.map((x) => { const lines = wrap(x.text, max), c = tall.indexOf(Math.min(...tall)), y = tall[c]; tall[c] += lines.length * lh + size * .72; return { ...x, lines, x: room.pad / 2 + c * (w + gap), y }; }), top = (room.H - Math.max(...tall)) / 2;
    return { size, lh, at: at.map((p) => ({ ...p, y: p.y + top })) }; }, [room.W, room.H, room.tall, room.pad]);
}
const FAST = beats.fast.say.map(([slug, text], i) => ({ slug, text, at: beats.fast.from + i * beats.fast.every }));
const SPOKEN = new Map<string, number>([...beats.slow.map((s) => [String(s.say[0][0]), beats.fast.from + .2] as const), ...FAST.map((f) => [f.text, f.at + beats.fast.every - .25] as const)]);
const whenOf = (() => { let n = 0; const rest = ALL.filter((a) => ![...SPOKEN.keys()].some((k) => a.text.includes(k))).length; return ALL.map((a) => { const k = [...SPOKEN.keys()].find((q) => a.text.includes(q)); return k ? SPOKEN.get(k)! : beats.wall.from + (n++ / rest) * (beats.wall.full - beats.wall.from); }); })();
function Wall({ room }: { room: Room }) {
  const b = useBeat(), wall = useWall(room); if (b < beats.fast.from || b >= beats.wall.out) return null;
  const up = interpolate(b, [beats.wall.from - .4, beats.wall.from + .6], [.5, 1], both), z = interpolate(b, [beats.fast.from, beats.wall.from - .5, beats.wall.from + .7], [1.05, 1.03, 1], { ...both, easing: OUT });
  return <AbsoluteFill style={{ opacity: up, scale: String(z) }}>{wall.at.map((p, i) => { const t = whenOf[i]; if (b < t) return null; const k = interpolate(b, [t, t + .35], [0, 100], { ...both, easing: OUT }), hot = interpolate(b, [t, t + .9], [1, 0], both);
    return <div key={i} style={{ position: "absolute", left: p.x, top: p.y, fontSize: wall.size, lineHeight: `${wall.lh}px`, fontWeight: 560, letterSpacing: "-.012em", color: interpolateHex("#7d8da1", "#ffffff", hot) }}>
      {p.lines.map((l, j) => <div key={j} style={{ position: "relative", width: "fit-content", whiteSpace: "pre" }}>{l}<i style={{ position: "absolute", left: -3, top: "52%", height: 2.6, borderRadius: 9, width: `calc(${k}% + 6px)`, background: tone(p.slug) }} /></div>)}
    </div>; })}</AbsoluteFill>;
}
/** The quick ones. Each is struck on the snare, then thrown back at its own place on the wall. */
function Fast({ room }: { room: Room }) {
  const b = useBeat(), wall = useWall(room), i = Math.floor((b - beats.fast.from) / beats.fast.every), f = FAST[i]; if (b < beats.fast.from || !f) return null;
  const slot = wall.at[ALL.findIndex((a) => a.text.includes(f.text))], hit = f.at + 1, size = room.W * (room.tall ? .098 : f.text.length > 44 ? .064 : f.text.length > 30 ? .074 : .09), go = interpolate(b, [f.at + 1.55, f.at + 2], [0, 1], { ...both, easing: IN }), knock = interpolate(b, [hit, hit + .06, hit + .5], [0, 1, 0], both);
  return <><Flash at={hit} slug={f.slug} room={room} />
    <AbsoluteFill style={{ background: "radial-gradient(70% 60% at 40% 50%, rgba(0,0,0,.8), rgba(0,0,0,.2) 75%, transparent)", opacity: 1 - go }} />
    <Star slug={f.slug} room={room} from={f.at - .02} hit={hit} out={f.at + 2} />
    <AbsoluteFill style={{ padding: room.pad, paddingTop: room.tall ? room.H * .3 : room.pad, justifyContent: "center", gap: size * .36, transformOrigin: "0 0", opacity: 1 - go ** 3, scale: String(1 - go * .74), translate: `${go * slot.x + Math.sin(b * 90) * knock * 9}px ${go * (slot.y - room.H * .1) + Math.cos(b * 70) * knock * 6}px`, rotate: `${(i % 2 ? 1 : -1) * knock * .5}deg` }}>
      <Say text={f.text} at={f.at - .1} strike={hit} size={size} room={room} colour={tone(f.slug)} dim />
    </AbsoluteFill></>;
}
function Count({ room }: { room: Room }) {
  const b = useBeat(), { from, out } = beats.wall; if (b < from + 1 || b >= out) return null; const k = interpolate(b, [from + 1, from + 1.4], [0, 1], { ...both, easing: OUT });
  return <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `radial-gradient(56% 46% at 50% 50%, rgba(0,0,0,${.93 * k}), rgba(0,0,0,${.5 * k}) 70%, transparent)` }}><div style={{ textAlign: "center", scale: String(interpolate(b, [from + 1, out], [.94, 1.02])), opacity: k, color: "#f2f6fb", fontWeight: 680, letterSpacing: "-.05em", lineHeight: .86, fontSize: room.W * (room.tall ? .42 : .25) }}>{ALL.length}<div style={{ fontSize: room.W * (room.tall ? .058 : .034), letterSpacing: "-.02em", fontWeight: 600, marginTop: ".9em", lineHeight: 1.1 }}>things I was sure about</div></div></AbsoluteFill>;
}
/** The site's own two eyes. They blink once. */
function Eyes({ size, at }: { size: number; at: number }) {
  const b = useBeat(), lid = interpolate(b, [at + 1.9, at + 2.05, at + 2.2], [1, .06, 1], both), look = interpolate(b, [at + .6, at + 1.1, at + 3, at + 3.4], [-7, 7, 7, 0], { ...both, easing: Easing.inOut(Easing.cubic) });
  return <svg width={size} viewBox="0 0 212 118"><rect width="212" height="118" rx="26" fill="#f2f6fb" />{[59, 153].map((x) => <g key={x} style={{ transformOrigin: `${x}px 59px`, scale: `1 ${lid}` }}><circle cx={x} cy="59" r="43" fill="#000" /><circle cx={x + look} cy="59" r="18" fill="#2f80ff" /></g>)}</svg>;
}
function Ends({ room }: { room: Room }) {
  const b = useBeat(), { open, end } = beats, size = room.W * (room.tall ? .125 : .092);
  if (b >= open.in && b < open.out) return <AbsoluteFill style={{ padding: room.pad, justifyContent: "center", opacity: interpolate(b, [open.out - .4, open.out], [1, 0], both) }}><Say text="I was sure." at={open.in} size={size} room={room} colour="#0a68ff" /></AbsoluteFill>;
  if (b < end.sure) return null;
  return <AbsoluteFill style={{ padding: room.pad, justifyContent: "center", gap: size * .3, opacity: interpolate(b, [beats.beats - 1.6, beats.beats - .2], [1, 0], both) }}>
    <Say text="I was sure." at={end.sure} strike={end.strike} size={size} room={room} colour="#0a68ff" />
    <div style={{ minHeight: size * 1.06 }}><Say text="I checked." at={end.checked} size={size} room={room} colour="#0a68ff" /></div>
    <div style={{ display: "flex", alignItems: "center", gap: size * .36, marginTop: size * .55, opacity: interpolate(b, [end.link, end.link + .7], [0, 1], both), translate: `0 ${interpolate(b, [end.link, end.link + .8], [24, 0], { ...both, easing: OUT })}px`, color: "#aebccb", fontSize: size * .36, fontWeight: 560, letterSpacing: "-.02em" }}><Eyes size={size * .92} at={end.link} />fh1m.me/lessons</div>
  </AbsoluteFill>;
}
export function Sure() {
  const { width: W, height: H } = useVideoConfig(), room: Room = { W, H, tall: H > W, pad: H > W ? 84 : 150 };
  return <AbsoluteFill style={{ background: "#000", fontFamily: "Archivo", fontFeatureSettings: '"kern"', color: "#f2f6fb" }}>
    <style>{".picto{display:block;width:100%;aspect-ratio:1;overflow:visible}.picto .b{fill:var(--stuff,currentColor)}.picto .k{fill:var(--room)}.picto .y{fill:var(--signal)}.picto .y .k{fill:var(--room)}.picto[data-dyed] .y{fill:#f4f8fb}.picto .o7{opacity:.7}.picto .o4{opacity:.42}.picto .o2{opacity:.22}"}</style>
    <Wall room={room} />{beats.slow.map((s) => <Slow key={s.slug} s={s} room={room} />)}<Fast room={room} /><Count room={room} /><Ends room={room} />
    <Audio src={staticFile("score.wav")} />
  </AbsoluteFill>;
}
