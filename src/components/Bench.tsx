"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Name, Shot, Stage, StageEvents , Tag } from "@/bench/stage";
import { canGoFar, farStage } from "@/bench/far";
import { chip, remember } from "@/bench/chip";
import { bench, jobs } from "@/data/bench";
import Picto from "./Picto";
import Film from "./Film";

const zero = { body: 0, eye: 0, brain: 0, muscle: 0 };
const ramp = (v: number) => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); };
/** Narrow or upright screens stack: words, then the machine, then its keys. */
const stacked = () => matchMedia("(max-width: 56rem), (max-width: 62rem) and (max-height: 32rem)").matches;
/** On a stacked stage: the remote and the turntable centred as a pair, or the turntable alone, as large as the width allows. */
const fit = (el: HTMLElement | null, pair: number, trim = 1) => { const w = el?.clientWidth || innerWidth, h = el?.clientHeight || innerHeight, size = Math.min(.8, w * .565 / h) * pair + Math.min(.86, w * .92 / h) * trim * (1 - pair); return { size, x: .5 + .325 * size * h / w * pair, y: .8 - .03 * (1 - pair) }; };
/** Resolves once the still picture is on screen, or after a second: a phone shouldn't wait for the picture behind half a megabyte of 3D code. */
const seen = (el: HTMLElement | null) => { const img = el?.querySelector<HTMLImageElement>(".bench-still"), painted = new Promise<void>((ok) => { requestAnimationFrame(() => requestAnimationFrame(() => ok())); }); return Promise.race([Promise.resolve(img?.decode()).catch(() => {}).then(() => painted), new Promise<void>((ok) => { setTimeout(ok, 1000); })]); };
/** One dropped download shouldn’t cost somebody the robot. Tries once more, a little later. */
const again = <T,>(get: () => Promise<T>) => get().catch(() => new Promise<void>((ok) => { setTimeout(ok, 1500); }).then(get));
/** Around the remote: left of the machine, low on the stage. Reaching for it wakes the real one. */
const reaching = (el: HTMLElement, e: PointerEvent) => { const q = el.getBoundingClientRect(), u = (e.clientX - q.left) / q.width, v = (e.clientY - q.top) / q.height; return v > .5 && v < 1 && u < (stacked() ? .5 : .56) && u > (stacked() ? 0 : .3); };
/**
 * Mounts the stage once the browser is idle enough, and keeps one live handle to it.
 * On a small graphics chip nothing is built until somebody reaches for it: `film` pages show a recording until then, and the others their still picture (and build after four quiet seconds, when nobody is scrolling).
 */
function useStage(first: Name, frame: () => Shot, on: { drive?(x: number, y: number): void; dial?(d: number): void; pressed?(): void; tags?(t: Tag[]): void }, film = false) {
  const wish = useRef<Name>(first), wake = useRef<() => void>(() => {}), [small, setSmall] = useState(false), [waking, setWaking] = useState(false);
  const el = useRef<HTMLDivElement>(null), stage = useRef<Stage | null>(null), cb = useRef(on), fr = useRef(frame); cb.current = on; fr.current = frame;
  const [at, setAt] = useState<Name>(first), [said, setSaid] = useState(""), [state, setState] = useState<"wait" | "film" | "ready" | "none">("wait"), [mine, setMine] = useState(false);
  useEffect(() => {
    let dead = false; const undo: (() => void)[] = [];
    const ev: StageEvents = { drive: (x, y) => cb.current.drive?.(x, y), change: setAt, said: setSaid, pressed: () => cb.current.pressed?.(), ready: () => setState("ready"), touched: () => setMine(true), slow: () => queueMicrotask(() => { stage.current?.dispose(); stage.current = null; setState("none"); }), weak: () => { void chip().then((c) => { if (!c.hand) remember("small"); }); }, dial: cb.current.dial ? (d) => cb.current.dial?.(d) : undefined, tags: cb.current.tags ? (t) => cb.current.tags?.(t) : undefined };
    const take = (made: Stage) => { if (dead) { made.dispose(); return; } stage.current = made; made.aim(fr.current(), true); };
    const here = async () => { if (dead || !el.current) return; const m = await again(() => import("@/bench/stage")); if (dead || !el.current) return; take(await m.mountStage(el.current, wish.current, ev, how)); }; const how: { small?: boolean; standing?: boolean } = {};
    /** Resolves when somebody reaches for the machine. */
    const wanted = () => new Promise<void>((ok) => { const box = el.current!, go = () => { undo.splice(0).forEach((f) => f()); setWaking(true); ok(); }; wake.current = go; let over = 0; const on = (t: EventTarget, n: string, f: (e: never) => void) => { t.addEventListener(n, f as EventListener, { passive: true }); undo.push(() => t.removeEventListener(n, f as EventListener)); };
      on(box, "pointerdown", (e: PointerEvent) => { if (reaching(box, e)) go(); }); on(box, "click", go); on(box, "pointermove", (e: PointerEvent) => { if (e.pointerType !== "mouse") return; if (!reaching(box, e)) { clearTimeout(over); over = 0; } else over ||= window.setTimeout(go, 260); }); on(box, "pointerleave", () => { clearTimeout(over); over = 0; }); undo.push(() => clearTimeout(over));
      if (!film) { let quiet = 0; const again = () => { clearTimeout(quiet); quiet = window.setTimeout(go, 4000); }; again(); on(window, "scroll", again); undo.push(() => clearTimeout(quiet)); } });
    void seen(el.current).then(async () => { if (dead || !el.current) return; const c = await chip(); if (dead || !el.current) return; if (c.chip === "small" && !matchMedia("(prefers-reduced-motion: reduce)").matches) { how.small = true; how.standing = film; setSmall(true); if (film) setState("film"); await wanted(); if (dead || !el.current) return; } const far = await canGoFar(); if (dead || !el.current) return; if (far) try { await again(() => { if (dead || !el.current) throw new Error("gone"); return farStage(el.current, wish.current, ev, take, how); }); return; } catch { stage.current = null; } await here(); }).catch(() => { if (!dead) setState("none"); });
    return () => { dead = true; undo.forEach((f) => f()); stage.current?.dispose(); stage.current = null; };
  }, [first, film]);
  useEffect(() => {
    let due = 0; const go = () => { due ||= requestAnimationFrame(() => { due = 0; stage.current?.aim(fr.current()); }); }; addEventListener("scroll", go, { passive: true }); addEventListener("resize", go); return () => { cancelAnimationFrame(due); removeEventListener("scroll", go); removeEventListener("resize", go); };
  }, []);
  useEffect(() => {
    if (at !== "arm") return; // The arm types what you type, as long as you aren't typing somewhere else.
    const k = (e: KeyboardEvent) => { if (e.ctrlKey || e.metaKey || e.altKey || !/^[a-z]$/i.test(e.key) || (e.target as HTMLElement).closest("input, textarea")) return; const r = el.current!.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) stage.current?.key(e.key); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [at]);
    /** Changes machine, whether or not there is a real one to change yet. */
  const pick = (id: Name) => { if (stage.current) { stage.current.show(id); return; } wish.current = id; setAt(id); wake.current(); };
  return { el, stage, at, setAt, said, state, mine, small, waking: waking && state !== "ready", wake: () => wake.current(), pick };
}
/** The same remote for the keyboard: arrows drive, space presses the button. Shown as a focus ring round the stage. */
function Keys({ stage, onTurn, onReach }: { stage: React.RefObject<Stage | null>; onTurn?: (d: number) => void; onReach?: () => void }) {
  const down = useRef(new Set<string>());
  const push = () => { const d = down.current, x = +d.has("ArrowRight") - +d.has("ArrowLeft"), y = +d.has("ArrowUp") - +d.has("ArrowDown"); if (d.size) stage.current?.stick(x, y); else stage.current?.release(); };
  return <button type="button" className="keys" onFocus={onReach} aria-label="Remote control. Arrow keys drive the machine, space presses the button." onKeyDown={(e) => { if (e.key.startsWith("Arrow")) { e.preventDefault(); down.current.add(e.key); push(); } else if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) stage.current?.press(); } else if (onTurn && (e.key === "," || e.key === ".")) onTurn(e.key === "," ? -1 : 1); }} onKeyUp={(e) => { down.current.delete(e.key); push(); }} onBlur={() => { down.current.clear(); stage.current?.release(); }}><span>Arrow keys drive. Space is the button.</span></button>;
}
/** Four blue arrowheads round the stick on touch layouts, until someone takes it. */
function Cue({ stage, gone }: { stage: React.RefObject<Stage | null>; gone: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => { // Follows the stick, and leaves with the remote.
    if (gone) return; const put = () => { const p = stage.current?.spot(), e = ref.current; if (!e) return; e.toggleAttribute("data-away", !p); if (p) { const to = `${p[0].toFixed(0)}px ${p[1].toFixed(0)}px`; if (to !== e.style.translate) e.style.translate = to; } };
    put(); const t = setInterval(put, 160); return () => clearInterval(t);
  }, [stage, gone]);
  return <span className="cue" ref={ref} data-away data-gone={gone || undefined} aria-hidden="true"><i /><i /><i /><i /></span>;
}
/** The machine as a picture. It holds the place until the real one is ready, then steps aside; without WebGL it stays. */
const Still = ({ id, gone }: { id: Name; gone?: boolean }) => <img className="bench-still" data-gone={gone || undefined} fetchPriority="high" src={`/media/bench/${id}.webp`} width={1920} height={1000} alt={`${bench.find((b) => b.id === id)!.name} on a turntable, wired to a remote control`} />;

export function HomeBench({ children, all }: { children: ReactNode; all: number }) {
  const letters = useRef<{ e: HTMLElement; a: number; was: string }[] | null>(null), box = useRef<HTMLDivElement | null>(null), now = useRef<Name>("e-bhapa"), root = useRef<HTMLElement>(null), name = useRef<HTMLHeadingElement>(null);
  const frame = useCallback((): Shot => {
    const vh = innerHeight, wide = innerWidth / vh, r = root.current; if (!r) return { x: .66, y: .74, size: .7, az: .5, el: .33, open: zero, hush: zero, remote: 1 };
    const top = (s: string) => r.querySelector(s)!.getBoundingClientRect().top / vh, tall = stacked(), a = ramp(tall ? (.52 - top(".ask")) / .3 : (1 - top(".ask")) / .8), [e, b, m] = ["eye", "brain", "muscle"].map((j) => ramp(tall ? (.86 - top(`.job[data-job="${j}"]`)) / .3 : (.8 - top(`.job[data-job="${j}"]`)) / .6));
    const end = ramp((1 - (r.getBoundingClientRect().bottom / vh - 1)) / .7), talk = e * (1 - end), lerp = (p: number, q: number, k: number) => p + (q - p) * k, narrow = wide < 1.45 ? wide / 1.45 : 1;
    return { ...(tall ? fit(box.current, 1 - a, now.current === "arati" ? .84 : 1) : { x: lerp(.67, .725, a), y: lerp(.79, .74, a), size: lerp(.74, .72, a) * narrow }), az: lerp(.46, .62, a) + (now.current === "arati" ? -.55 * a : b * .25 - m * .5 * (1 - end)), el: lerp(.3, .26, a), remote: tall ? 1 - a : 1 - ramp(a * 1.75),
      open: { body: 0, eye: e * (1 - end), brain: b * (1 - end), muscle: m * (1 - end) }, hush: { body: talk, eye: b * (1 - end), brain: talk * (1 - b) + m * (1 - end), muscle: talk * (1 - m) } };
  }, []);
  /** How far the page has scrolled through the machine, 0 to 5, for the pictures of it coming apart. */
  const far = useRef(() => { const tall = stacked(), vh = innerHeight, r = root.current; if (!r) return 0; const top = (q: string) => r.querySelector(q)!.getBoundingClientRect().top / vh, a = Math.max(0, Math.min(1, tall ? (.52 - top(".ask")) / .3 : (1 - top(".ask")) / .8)), J = (j: string) => Math.max(0, Math.min(1, tall ? (.86 - top(`.job[data-job="${j}"]`)) / .3 : (.8 - top(`.job[data-job="${j}"]`)) / .6)), end = Math.max(0, Math.min(1, (1 - (r.getBoundingClientRect().bottom / vh - 1)) / .7)); return a + J("eye") + J("brain") + J("muscle") + end; });
  const { el, stage, at, said, state, mine, small, waking, wake, pick } = useStage("e-bhapa", frame, {
    // The name is on the same cable: every letter leans a moment after the one before it.
    drive: (x) => { const ls = letters.current ??= [...name.current!.querySelectorAll<HTMLElement>("i")].map((e) => ({ e, a: 0, was: "" })); let lead = x * 7; for (const l of ls) { const d = (lead - l.a) * .24; if (Math.abs(d) > .02) { l.a += d; const to = `skewX(${(-l.a).toFixed(1)}deg)`; if (to !== l.was) l.e.style.transform = l.was = to; } lead = l.a; } },
    pressed: () => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; name.current?.querySelectorAll("i").forEach((e, i) => e.animate([{ translate: "0 0" }, { translate: "0 -14%", easing: "cubic-bezier(.4,0,.8,.4)" }, { translate: "0 0" }], { duration: 420, delay: i * 28, easing: "cubic-bezier(.2,.7,.3,1)" })); },
  }, true);
  now.current = at; useEffect(() => { box.current = el.current; stage.current?.aim(frame(), true); }, [el, frame, stage, state]); useEffect(() => { stage.current?.aim(frame()); }, [at, frame, stage]);
  const me = bench.find((b) => b.id === at)!;
  return (
    <section className="bench" ref={root} data-tone={at === "arm" ? "mongol-tori" : at} data-machine={at} data-state={state} aria-label="The bench">
      <div className="bench-stick">
        <div className="stage-view" ref={el}>{state === "ready" && <Cue stage={stage} gone={mine} />}<Film id={state === "ready" ? "e-bhapa" : at} gone={state === "ready"} scrub={small && !mine} far={far} spot={state === "film"} waking={waking} /></div>
        {state !== "none" && <Keys stage={stage} onReach={wake} onTurn={(d) => pick(bench[(bench.indexOf(me) + d + bench.length) % bench.length].id)} />}
      </div>
      <div className="bench-flow">
        <header className="hero">
          <h1 className="name" ref={name} aria-label="Fahim Faisal">{["Fahim", "Faisal"].map((w, k) => <span key={w} aria-hidden="true">{[...w].map((c, i) => <i key={i}><b style={{ "--i": k * 5 + i } as React.CSSProperties}>{c}</b></i>)}</span>)}</h1>
          {children}
          <p className="hero-hint" data-gone={mine || undefined} aria-live="polite">{waking ? "Plugging it in." : "Take the stick. It’s connected."}</p>
        </header>
        <div className="ask"><h2>What’s between the button and the wheel?</h2><p>I took apart every remote control car I was given to find out. I still do this. The cars got more expensive.</p></div>
        {jobs.map((j) => (
          <section key={j.id} className="job" data-job={j.id} aria-labelledby={`job-${j.id}`}>
            <h2 id={`job-${j.id}`}><Picto name={j.picto} live />{j.title}</h2><p className="job-line">{j.line}</p>
            <p className="job-this" key={at}><b>{me.name}</b>{me[j.key]}</p>
            <p><a href={j.href}>{j.mine}</a></p>
          </section>
        ))}
      </div>
      <div className="deck">
        <p className="deck-now" key={at}><span className="deck-id"><b>{me.name}</b>{me.bn && <span lang="bn">{me.bn}</span>}</span><span><span className="deck-what">{me.what}</span><span className="deck-note">{at === "arm" && said ? <>It says: <i>{said}</i></> : me.note}</span></span></p>
        <div className="deck-pick" role="radiogroup" aria-label="Machine on the bench" onKeyDown={(e) => { const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0; if (!d) return; e.preventDefault(); const n = bench[(bench.indexOf(me) + d + bench.length) % bench.length]; pick(n.id); (e.currentTarget.querySelector(`[data-id="${n.id}"]`) as HTMLElement)?.focus(); }}>
          {bench.map((b) => <button key={b.id} type="button" role="radio" data-id={b.id} aria-checked={b.id === at} tabIndex={b.id === at ? 0 : -1} aria-label={b.name} title={b.name} onClick={() => pick(b.id)}><Picto name={b.picto} /></button>)}
          <a className="deck-all" href="#shelf">All<br />{all}</a>
        </div>
      </div>
    </section>
  );
}

/** What each machine lets you do to it on its own page. `k` goes to the machine's key(). */
const TRY: Record<Name, { k: string; name: string; says: string }[]> = {
  arati: [{ k: "forward", name: "Forward", says: "One thruster in the tail. The whole hull follows it." }, { k: "turn", name: "Turn", says: "Two through the sides, pushing opposite ways." }, { k: "dive", name: "Dive", says: "Two straight up and down, one at each end." }, { k: "roll", name: "Level", says: "Two out in the shoulders. They only fight roll." }],
  "e-bhapa": [{ k: "ping", name: "Listen", says: "A click goes out, an echo comes back. That’s the whole world, as a number." }, { k: "hop", name: "Hop", says: "It can’t really do this. It would like to." }],
  gimbal: [{ k: "wind", name: "Wind", says: "The nozzle goes the other way. That’s the whole job, a few hundred times a flight." }, { k: "gust", name: "One hard gust", says: "Watch it overshoot, then settle. Tuning is deciding how much of that you can live with." }],
  rupsha: [{ k: "bump", name: "Hit a bump", says: "In the simulator it’s a number. Outside it will be a brick." }],
  arm: [], durbin: [{ k: "fire", name: "Take a pair", says: "One pulse, two wires, both eyes. That’s the entire trick." }],
};
/** What the pieces are called once they are apart: [name, what it does], by job. Arati has its own way in (Reel.tsx). */
const PARTS: Partial<Record<Name, Partial<Record<Tag[0], [string, string]>>>> = {
  "e-bhapa": { eye: ["Ultrasonic sensor", "its only sense"], brain: ["Arduino", "one thing at a time"], muscle: ["Four hobby motors", "forwards, mostly"], body: ["Clear plastic chassis", "what was left in the cupboard"] },
  rupsha: { eye: ["Camera", "tilted up 17 degrees"], brain: ["Pi, and a board of its own", "one decides, one stops"], muscle: ["One driven axle", "the front wheels steer"], body: ["Chassis", "being built"] },
  arm: { eye: ["Camera", "finds the keys"], brain: ["The arithmetic", "a letter in, two angles out"], muscle: ["Two links", "15.5 and 14 inches"], body: ["Keyboard", "an ordinary one"] },
  gimbal: { eye: ["MPU6050", "how far it’s tipping"], brain: ["Arduino", "push, brake, grudge"], muscle: ["Two servos", "they tilt the nozzle"], body: ["The stand", "stays where it is"] },
  durbin: { eye: ["Two AR0234 cameras", "one instant between them"], brain: ["ESP32-S3", "one clock for everybody"], muscle: ["Shutters", "real ones have no lids"], body: ["The bar", "keeps the eyes apart"] },
};
/** The names, each on a line to its own piece. Written straight to the page as the machine moves: no React in the loop. */
function Names({ of, to }: { of: Partial<Record<Tag[0], [string, string]>>; to: React.RefObject<(t: Tag[]) => void> }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!, svg = el.querySelector("svg")!, item = (j: string) => el.querySelector<HTMLElement>(`[data-j="${j}"]`), line = (j: string) => svg.querySelector<SVGGElement>(`[data-l="${j}"]`);
    to.current = (tags) => {
      el.dataset.on = tags.length ? "1" : ""; if (!tags.length) return; const w = el.clientWidth, h = el.clientHeight, small = w < 700, gap = small ? 38 : 76, top = small ? 14 : 96, list = tags.filter(([j]) => of[j]).map(([j, x, y]) => ({ j, x: x * w, y: y * h, to: y * h })).sort((a, b) => a.y - b.y);
      list.forEach((o, i) => { o.to = Math.max(o.to - 24, i ? list[i - 1].to + gap : top); }); const over = list.length ? list.at(-1)!.to + gap - h * (small ? .98 : .93) : 0; if (over > 0) for (const o of list) o.to -= over;
      for (const o of list) { const e = item(o.j)!, g = line(o.j)!, right = w - (small ? 12 : 44), left = right - e.offsetWidth; e.style.transform = `translate(${left}px, ${o.to}px)`; const [a, b, c] = g.children, X2 = Math.max(left - 10, o.x + 4), Y2 = o.to + 14; for (const l of [a, b]) { l.setAttribute("x1", String(o.x)); l.setAttribute("y1", String(o.y)); l.setAttribute("x2", String(X2)); l.setAttribute("y2", String(Y2)); } c.setAttribute("cx", String(o.x)); c.setAttribute("cy", String(o.y)); }
    };
  }, [of, to]);
  const js = Object.keys(of) as Tag[0][];
  return <div className="names" ref={box} data-on=""><svg aria-hidden="true">{js.map((j) => <g key={j} data-l={j}><line /><line /><circle r="5" /></g>)}</svg>{js.map((j) => <p key={j} data-j={j}><b>{of[j]![0]}</b><span>{of[j]![1]}</span></p>)}</div>;
}
/** One machine that comes apart as far as you pull it: the top of a project page. */
export function SoloBench({ id, children }: { id: Name; children: ReactNode }) {
  const names = useRef<(t: Tag[]) => void>(() => {}), solo = useRef<HTMLElement>(null), slider = useRef<HTMLInputElement>(null), pull = useRef(0), [far, setFar] = useState(false), [did, setDid] = useState("");
  const frame = useCallback((): Shot => { const k = pull.current, wide = innerWidth / innerHeight, n = wide < 1.45 ? wide / 1.45 : 1; return { ...(stacked() ? (({ size, x, y }) => ({ size: size * (1 - .2 * k), x: x - .05 * k, y }))(fit(solo.current?.querySelector<HTMLElement>(".stage-view") ?? null, 1)) : { x: .67, y: .77, size: .7 * n }), az: id === "arati" ? .5 - .3 * k : .5, el: .3, remote: 1, open: { body: 0, eye: k, brain: k, muscle: k }, hush: zero }; }, [id]);
  const aim = useRef<() => void>(() => {}), set = (v: number) => { pull.current = v; if (slider.current) { slider.current.value = String(Math.round(v * 100)); slider.current.style.setProperty("--v", String(v)); } setFar(v > .5); aim.current(); };
  const { el, stage, said, state, mine, wake } = useStage(id, frame, { dial: () => set(pull.current > .5 ? 0 : 1), tags: PARTS[id] ? (t) => names.current(t) : undefined }), me = bench.find((b) => b.id === id)!; aim.current = () => stage.current?.aim(frame());
  useEffect(() => { aim.current(); }, [state]);
  return (
    <section className="solo" ref={solo} data-state={state} aria-label={`${me.name} on the bench`}>
      <div className="stage-view" ref={el}>{state === "ready" && <Cue stage={stage} gone={mine} />}<Still id={id} gone={state === "ready"} />{PARTS[id] && <Names of={PARTS[id]!} to={names} />}</div>
      {state !== "none" && <Keys stage={stage} onReach={wake} />}
      {children}
      <div className="deck solo-deck" onPointerEnter={wake} onPointerDown={wake} onFocus={wake}>
        <div className="tries">
          {state !== "none" && TRY[id].length > 0 && <div className="try-keys">{TRY[id].map((t) => <button key={t.k} type="button" onClick={() => { stage.current?.key(t.k); setDid(t.says); }}>{t.name}</button>)}</div>}
          {state !== "none" && id === "arm" && <label className="try-type">Give it a word<input type="text" maxLength={12} autoComplete="off" spellCheck={false} placeholder="HELLO" onChange={(e) => { const c = e.target.value.slice(-1); if (/[a-z]/i.test(c) && (e.nativeEvent as InputEvent).inputType !== "deleteContentBackward") stage.current?.key(c); }} /></label>}
          <p aria-live="polite">{id === "arm" && said ? <>It says: <i>{said}</i></> : did || me.note}</p>
        </div>
        {state !== "none" && <label className="fader"><span>{far ? "Push it back together" : "Pull it apart"}</span><input ref={slider} type="range" min={0} max={100} defaultValue={0} aria-label="Pull the machine apart" onChange={(e) => set(+e.target.value / 100)} /></label>}
      </div>
    </section>
  );
}
