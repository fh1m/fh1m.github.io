import { slider, readout } from "./ui";

/** A numerical illustration of Matra's archived conversion, not depth inference. */
export function mount(el: HTMLElement) {
  const explanation = document.createElement("p");
  explanation.className = "bench-note";
  explanation.textContent = "Watch one pixel. Its own reading never changes. You’re only making a different pixel brighter.";
  el.append(explanation);

  const ruler = document.createElement("div");
  ruler.setAttribute("aria-hidden", "true");
  ruler.style.cssText = "margin:1.5rem 0 1rem;padding-top:.5rem";
  ruler.innerHTML = `<div style="position:relative;height:1.5rem;border-bottom:2px solid var(--line-2)"><span style="position:absolute;bottom:-5px;width:3px;height:1.7rem;background:var(--measured);transform:translateX(-50%)"></span></div><div style="display:flex;justify-content:space-between;margin-top:.5rem;font:400 .85rem var(--mono);color:var(--ink)"><span>0.1</span><span>where our pixel lands</span><span>20.0</span></div>`;
  const marker = ruler.querySelector<HTMLElement>("div > span")!;
  const heldRaw = 6.222222328186035;
  let maximum = 8;
  let say: ReturnType<typeof readout>;
  const update = () => {
    const normalized = (heldRaw - 4) / (maximum - 4);
    const mapped = .1 + normalized * 19.9;
    marker.style.left = `${normalized * 100}%`;
    say(`This pixel still reads <b>6.222</b>. After “normalising”, it says <b>${mapped.toFixed(3)}</b>. Nothing moved except the ruler.`);
  };
  slider(el, { id:"matra-far-raw", label:"The brightest pixel, somewhere else", min:8, max:80, step:1, value:8, fmt:(v) => `${v}` }, (value) => { maximum = value; update(); });
  el.append(ruler);
  say = readout(el);
  update();
}
