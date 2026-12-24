/** Nine changes since it last worked, and one of them broke it. Find it by looking at them, or by turning off half. The culprit is chosen when you start; nothing here is a record of a real bug. */
import { buttons, readout, retone } from "./ui";
const CHANGES = ["A new colour scheme", "A bar along the bottom", "Icons, for files that have names", "A key that saves", "A second key that saves", "A plugin to manage the plugins", "Line numbers, but relative", "A dashboard with a quote on it", "Smooth scrolling"];
export function mount(el: HTMLElement) {
  retone(el); const box = document.createElement("div"); box.className = "halve"; el.append(box);
  const on = CHANGES.map(() => true); let bad = 0, tries = 0, known = CHANGES.map(() => true), over = false;
  const sw = CHANGES.map((t, i) => { const b = document.createElement("button"); b.type = "button"; b.innerHTML = `<i></i><span>${t}</span>`; b.addEventListener("click", () => { if (over) return; on[i] = !on[i]; draw(); say(`${on.filter(Boolean).length} switched on. Open the editor and see.`); }); box.append(b); return b; });
  const say = readout(el);
  const draw = () => sw.forEach((b, i) => { b.setAttribute("aria-pressed", String(on[i])); b.dataset.clear = String(!known[i]); b.dataset.guilty = String(over && i === bad); });
  const left = () => known.map((k, i) => k ? i : -1).filter((i) => i >= 0);
  const test = () => {
    if (over) return; tries++; const broken = on[bad]; known = known.map((k, i) => k && (broken ? on[i] : !on[i])); const l = left(); on.forEach((_, i) => { if (!known[i]) on[i] = false; });
    if (l.length === 1) { over = true; draw(); say(`<b>It was “${CHANGES[bad]}”.</b> You opened the editor ${tries} time${tries === 1 ? "" : "s"}. ${tries <= 4 ? "Turning them off one at a time could’ve taken eight." : "Halving gets there in four, every time. It doesn’t need luck, or to know anything about editors."}`); return; }
    draw(); say(`<b>${broken ? "Still broken." : "It works!"}</b> So it’s one of the ${l.length} ${broken ? "that were on" : "that were off"}. The others are in the clear.`);
  };
  const half = () => { if (over) return; const l = left(), keep = new Set(l.slice(0, Math.ceil(l.length / 2))); on.forEach((_, i) => { on[i] = keep.has(i); }); draw(); say(`Half of them off. ${keep.size} still on. Now open the editor.`); };
  const start = () => { bad = Math.floor(Math.random() * CHANGES.length); tries = 0; over = false; known = CHANGES.map(() => true); on.fill(true); draw(); say("<b>It worked yesterday.</b> You’ve changed nine things since, and one of them broke it. Switch some off, and open the editor."); };
  buttons(el, [{ label: "Open the editor", on: test }, { label: "Turn off half", on: half }, { label: "Start again", on: start }], "Find the broken one"); start();
}
