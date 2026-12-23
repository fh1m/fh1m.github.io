import { slider, readout } from "./ui";

/** Controlled arithmetic, not a camera replay or a run of the archived pipeline. */
export function mount(el: HTMLElement) {
  let intervalMs = 100, extraDelayMs = 170, speed = 0.5;
  const firstDelayMs = 30;
  let say: ReturnType<typeof readout>;
  const lanes = document.createElement("div");
  lanes.className = "timing-lanes";
  lanes.innerHTML = `<div class="timing-capture"><p class="timing-label">Taken <span></span></p><div class="timing-track" aria-hidden="true"><i></i><i></i></div></div><div class="timing-completion"><p class="timing-label">Finished <span></span></p><div class="timing-track" aria-hidden="true"><i></i><i></i></div></div>`;
  const labels = lanes.querySelectorAll<HTMLElement>(".timing-label span");
  const markers = lanes.querySelectorAll<HTMLElement>(".timing-track i");
  const update = () => {
    const captureSeconds = intervalMs / 1000;
    const displacement = speed * captureSeconds;
    const captureVelocity = displacement / captureSeconds;
    const completionVelocity = displacement / ((intervalMs + extraDelayMs) / 1000);
    const secondCompletion = intervalMs + firstDelayMs + extraDelayMs;
    const percentPerMs = 100 / (secondCompletion + 50);
    labels[0].textContent = `0 → ${intervalMs} ms`;
    labels[1].textContent = `${firstDelayMs} → ${secondCompletion} ms`;
    markers[0].style.left = "0%";
    markers[1].style.left = `${intervalMs * percentPerMs}%`;
    markers[2].style.left = `${firstDelayMs * percentPerMs}%`;
    markers[3].style.left = `${secondCompletion * percentPerMs}%`;
    say(`My old code says <b>${displacement.toFixed(3)}</b> and calls it speed. Divide by when the pictures were taken: <b>${captureVelocity.toFixed(3)} m/s</b>, which is right. Divide by when the computer finished: <b>${completionVelocity.toFixed(3)} m/s</b>. ${extraDelayMs === 0 ? "Both pictures were equally late, so it cancels." : "The only difference is that the second picture took longer to process."}`);
  };
  slider(el, { id:"dhara-interval-ms", label:"Time between pictures", min:10, max:1000, step:1, value:intervalMs, fmt:v => `${v} ms` }, value => { intervalMs = value; update(); });
  slider(el, { id:"dhara-delay-ms", label:"How much longer the second one takes", min:0, max:500, step:10, value:extraDelayMs, fmt:v => `${v} ms` }, value => { extraDelayMs = value; update(); });
  slider(el, { id:"dhara-speed", label:"Real speed", min:0, max:1.2, step:0.05, value:speed, fmt:v => `${v.toFixed(2)} m/s` }, value => { speed = value; update(); });
  el.append(lanes);
  say = readout(el);
  update();
}
