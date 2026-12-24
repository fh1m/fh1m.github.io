/** The bench on its own thread. far.ts is the page's end of the line; the two only send each other the messages below. */
import { buildStage, type Hand, type Name, type Shot, type Stage, type Tag, type Zone } from "./stage";
export type ToWorker =
  | { t: "start"; canvas: OffscreenCanvas; w: number; h: number; dpr: number; first: Name; solo: boolean; small?: boolean; standing?: boolean }
  | { t: "size"; w: number; h: number } | { t: "seen"; yes: boolean } | { t: "touched" }
  | { t: "down" | "move"; hand: Hand } | { t: "up" }
  | { t: "show"; name: Name } | { t: "aim"; shot: Shot; now?: boolean } | { t: "stick"; x: number; y: number } | { t: "release" } | { t: "press" } | { t: "key"; k: string };
export type FromWorker =
  | { t: "alive" } | { t: "drive"; x: number; y: number } | { t: "change"; name: Name } | { t: "said"; s: string } | { t: "tags"; v: Tag[] } | { t: "ready" } | { t: "pressed" } | { t: "touched" } | { t: "dial"; d: number } | { t: "slow" } | { t: "fail"; why: string }
  | { t: "zones"; z: Partial<Record<Zone, [number, number, number]>> };

const line = self as unknown as { postMessage(m: FromWorker): void; onmessage: ((e: MessageEvent<ToWorker>) => void) | null; fonts?: FontFaceSet };
const say = (m: FromWorker) => line.postMessage(m);
let stage: Stage | null = null, w = 1, h = 1, resized = () => {}, seen = (_: boolean) => {}, visible = false, firstTouch = () => {}; const early: ToWorker[] = [];
const touched = new Promise<void>((ok) => { firstTouch = ok; }), hands: { down?(e: Hand): void; move?(e: Hand): void; up?(): void } = {};

async function start(m: Extract<ToWorker, { t: "start" }>) {
  say({ t: "alive" }); w = m.w; h = m.h; let dx = 9, dy = 9;
  // The arm's keyboard has letters on it, and a worker has to fetch its own typeface.
  const type = typeof FontFace === "function" && line.fonts ? new FontFace("Archivo", "url(/fonts/archivo.woff2)", { weight: "100 900" }).load().then((f) => { line.fonts!.add(f); }).catch(() => {}) : null; if (m.first === "arm") await type;
  stage = await buildStage({
    canvas: m.canvas, small: m.small, standing: m.standing, still: false, coarse: true, dpr: m.dpr, styled: false, size: () => ({ w, h }),
    watch(size, see) { resized = size; seen = see; see(visible); return () => {}; }, hands(x) { Object.assign(hands, x); }, hold() {}, cursor() {}, touched: () => touched, zones: (z) => say({ t: "zones", z }),
  }, m.first, {
    drive(x, y) { if (Math.abs(x - dx) + Math.abs(y - dy) < .008) return; dx = x; dy = y; say({ t: "drive", x, y }); },
    change: (name) => say({ t: "change", name }), said: (s) => say({ t: "said", s }), ready: () => say({ t: "ready" }), pressed: () => say({ t: "pressed" }), touched: () => say({ t: "touched" }), slow: () => say({ t: "slow" }), dial: m.solo ? (d) => say({ t: "dial", d }) : undefined, tags: m.solo ? (v) => say({ t: "tags", v }) : undefined,
  });
  for (const e of early.splice(0)) take(e);
}
function take(m: ToWorker) {
  if (m.t === "start") { start(m).catch((e) => say({ t: "fail", why: String(e) })); return; }
  if (m.t === "size") { w = m.w; h = m.h; resized(); return; } if (m.t === "seen") { visible = m.yes; seen(m.yes); return; } if (m.t === "touched") { firstTouch(); return; }
  if (!stage) { early.push(m); return; }
  if (m.t === "down") hands.down?.(m.hand); else if (m.t === "move") hands.move?.(m.hand); else if (m.t === "up") hands.up?.();
  else if (m.t === "show") stage.show(m.name); else if (m.t === "aim") stage.aim(m.shot, m.now); else if (m.t === "stick") stage.stick(m.x, m.y); else if (m.t === "release") stage.release(); else if (m.t === "press") stage.press(); else if (m.t === "key") stage.key(m.k);
}
line.onmessage = (e) => take(e.data);
