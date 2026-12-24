/**
 * Two programs and a pipe, behaving the way a named pipe does on Linux: opening it to write waits until there's a reader; if the reader goes away, the
 * next write kills the writer. That's the arrangement on Fahim's reCamera (the detector writes, the sender reads), not a recording of it.
 */
import { buttons, readout, retone } from "./ui";
type W = "off" | "waiting" | "on" | "dead";
export function mount(el: HTMLElement) {
  retone(el); let w: W = "off", r = false, n = 0, timer = 0; const box = document.createElement("div"); box.className = "pipe"; el.append(box);
  box.innerHTML = `<div class="pipe-end" data-who="w"><b>Finds people</b><span></span></div><div class="pipe-tube" aria-hidden="true"><i></i><i></i><i></i></div><div class="pipe-end" data-who="r"><b>Tells you</b><span></span></div><p class="pipe-out" aria-hidden="true"></p>`;
  const [a, b] = [...box.querySelectorAll<HTMLElement>(".pipe-end")], out = box.querySelector<HTMLElement>(".pipe-out")!, say = readout(el), log: string[] = [];
  const flows = () => w === "on" && r;
  const line = () => { n++; const x = 180 + Math.round(120 * Math.sin(n / 3)); log.push(`{"dets": [{"x": ${x}, "y": 271, "s": 0.90}]}`); if (log.length > 3) log.shift(); out.textContent = log.join("\n"); };
  const draw = () => {
    a.dataset.s = w; b.dataset.s = r ? (flows() ? "on" : "waiting") : "off"; box.dataset.flow = String(flows());
    a.querySelector("span")!.textContent = { off: "Not started", waiting: "Waiting", on: "Working", dead: "Gone" }[w]; b.querySelector("span")!.textContent = r ? (flows() ? "Working" : "Listening") : "Not started";
    row[0].textContent = w === "off" || w === "dead" ? "Start the finder" : "Stop the finder"; row[1].textContent = r ? "Stop the teller" : "Start the teller"; if (!flows() && !log.length) out.textContent = "";
    clearInterval(timer); if (flows()) { line(); timer = window.setInterval(() => { if (document.hidden || !el.isConnected) return; line(); }, 900); }
  };
  const row = buttons(el, [
    { label: "Start the finder", on: () => { if (w === "off" || w === "dead") { w = r ? "on" : "waiting"; say(r ? "<b>People, one line each.</b> There was somebody listening, so it got straight on with it." : "<b>Nothing. No error either.</b> It’s opened its end of the pipe, and it’s waiting for somebody at the other. The camera’s on. It’s looking at a room. It just isn’t mentioning it."); } else { w = "off"; say("The finder’s stopped."); } draw(); } },
    { label: "Start the teller", on: () => { if (!r) { r = true; const late = w === "waiting"; if (late) w = "on"; say(late ? "<b>And there it goes.</b> It was fine the whole time. It was only being polite." : "<b>Listening.</b> Nobody’s talking yet. This one’s allowed to go first."); } else { r = false; if (w === "on") { w = "dead"; say("<b>Now they’ve both gone.</b> The finder said its next line into a pipe with nobody on the end, and that kills it. You only stopped one of them."); } else say("The teller’s stopped."); } draw(); } },
    { label: "Start again", on: () => { w = "off"; r = false; log.length = 0; n = 0; draw(); say("<b>Two programs and a pipe.</b> One finds people. The other tells you. Which do you start first?"); } },
  ], "Start and stop the two programs") as HTMLButtonElement[];
  draw(); say("<b>Two programs and a pipe.</b> One finds people. The other tells you. Which do you start first?");
}
