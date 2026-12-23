/** Bondor #20: the heartbeat used to outlive the window. Close the window under each build and watch what the robot believes. */
import { buttons, readout } from "./ui";
export function mount(el: HTMLElement) {
  let open = true, fixed = false, quiet = 0, beat = 0, seen = false; const v = document.createElement("div"); v.className = "duo"; v.innerHTML = `<div class="win"><h3>Bondor, on the laptop</h3><p data-w></p></div><i aria-hidden="true"></i><div><h3>The board, underwater</h3><p>Last heard from you: <b data-q></b></p><p data-b></p></div>`; el.append(v); const say = readout(el), $ = (s: string) => v.querySelector(s)!;
  const show = () => { v.dataset.open = String(open); $("[data-w]").innerHTML = open ? "Someone is watching the screen." : "The window is gone. <b>Nobody is watching.</b>"; $("[data-q]").textContent = quiet < 1 ? "just now" : `${quiet.toFixed(0)} s ago`; $("[data-b]").innerHTML = quiet >= 5 ? "<b>Coming up.</b>" : open || fixed ? "Carrying on. Someone’s there." : "Carrying on. <b>Thinks someone’s there.</b>"; };
  const talk = () => say(open ? "Close the window and see who tells the robot." : fixed ? quiet >= 5 ? "<b>Five seconds of silence, so it surfaces by itself.</b> That’s the point of a heartbeat." : "The heartbeat stopped with the window. The board is counting." : "<b>The heartbeat is still going.</b> It came from a part of the app that never knew the window had closed.");
  setInterval(() => { if (!seen) return; if (open || !fixed) { quiet = 0; if (++beat % 2) { const i = $("i"); i.classList.remove("send"); void (i as HTMLElement).offsetWidth; i.classList.add("send"); } } else quiet += .5; show(); if (!open) talk(); }, 500);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(v);
  buttons(el, [{ label: "Before the fix", pressed: true, on: () => { fixed = false; quiet = 0; show(); talk(); } }, { label: "After", pressed: false, on: () => { fixed = true; quiet = 0; show(); talk(); } }], "Which build");
  const [b] = buttons(el, [{ label: "Close the window", on: () => { open = !open; quiet = 0; b.textContent = open ? "Close the window" : "Open it again"; show(); talk(); } }]); show(); talk();
}
