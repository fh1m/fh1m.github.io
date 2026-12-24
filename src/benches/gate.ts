/**
 * You be the detector. Six real frames from the BRACU Duburi team's pools, 2023 to 2026. The answers are boxes people on the team drew, and "shades" is
 * how much darker the two posts are than the water beside them, out of 255, averaged over both and measured on 24 December 2026.
 */
import data from "./gate.json";
import { buttons, readout, retone } from "./ui";
export function mount(el: HTMLElement) {
  retone(el); el = el.appendChild(Object.assign(document.createElement("div"), { className: "gate-play" })); let i = 0, done = false, x = .5, y = .5, keys = false; const got: boolean[] = [];
  const pic = document.createElement("div"); pic.className = "gate-pic"; pic.tabIndex = 0; pic.setAttribute("role", "application"); el.append(pic);
  const im = document.createElement("img"); im.alt = ""; im.draggable = false; const box = document.createElement("i"), dot = document.createElement("b"), n = document.createElement("span"); box.className = "gate-box"; dot.className = "gate-dot"; n.className = "gate-n"; pic.append(im, box, dot, n);
  const say = readout(el), at = (e: HTMLElement, a: number, b: number) => { e.style.left = `${a * 100}%`; e.style.top = `${b * 100}%`; };
  const row = buttons(el, [{ label: "I can’t see one", on: () => done ? next() : answer(false) }], "Your answer") as HTMLButtonElement[];
  const show = () => {
    const d = data[i]; done = false; x = y = .5; im.src = `/media/gates/${i + 1}.webp`; pic.style.aspectRatio = `${d.w}/${d.h}`; pic.dataset.done = ""; dot.hidden = !keys; at(dot, x, y); n.textContent = `${i + 1} of ${data.length}`; row[0].textContent = "I can’t see one";
    pic.setAttribute("aria-label", `Pool ${i + 1} of ${data.length}. Somewhere in here there’s a gate. Move with the arrow keys, and press Enter to say it’s here.`);
    say(i ? "<span>And here?</span>" : "<span><b>There’s a gate in here.</b> Two posts and a bar. Tap it.</span>");
  };
  const answer = (tried: boolean) => {
    const d = data[i], [a, t, b, u] = d.box, hit = tried && x > a - .02 && x < b + .02 && y > t - .02 && y < u + .02; done = true; got[i] = hit; pic.dataset.done = hit ? "yes" : "no"; at(box, a, t); box.style.width = `${(b - a) * 100}%`; box.style.height = `${(u - t) * 100}%`; dot.hidden = !tried; at(dot, x, y);
    say(`<span><b>${hit ? "That’s it." : tried ? "Not there. It’s in the box." : "It’s in the box. Lean back a bit."}</b> ${d.where}. The posts are <b>${d.shades}</b> shades darker than the water, out of 255.</span>`); row[0].textContent = i < data.length - 1 ? "Next pool" : "How did I do?";
  };
  const end = () => {
    const s = got.filter(Boolean).length; i = -1; pic.dataset.done = ""; dot.hidden = true; n.textContent = "";
    say(`<span><b>${s} out of ${data.length}.</b> ${s === data.length ? "Better than ours. " : ""}Going from the first pool to the last, the posts went from ${data[0].shades} shades darker to ${data[data.length - 1].shades}. You still know what a gate is, so you went looking for one. A detector doesn’t look. It only recognises.</span>`); row[0].textContent = "Go again";
  };
  const next = () => { if (i < 0) { got.length = 0; i = 0; show(); } else if (i === data.length - 1) end(); else { i++; show(); } };
  pic.addEventListener("click", (e) => { if (done || i < 0) return; const r = pic.getBoundingClientRect(); x = (e.clientX - r.left) / r.width; y = (e.clientY - r.top) / r.height; keys = false; answer(true); });
  pic.addEventListener("keydown", (e) => {
    const m = ({ ArrowLeft: [-.04, 0], ArrowRight: [.04, 0], ArrowUp: [0, -.04], ArrowDown: [0, .04] } as Record<string, number[]>)[e.key];
    if (m && !done && i >= 0) { e.preventDefault(); keys = true; x = Math.min(.98, Math.max(.02, x + m[0])); y = Math.min(.98, Math.max(.02, y + m[1])); dot.hidden = false; at(dot, x, y); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!done && i >= 0) answer(true); else next(); }
  });
  show();
}
