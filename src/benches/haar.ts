/**
 * The nine stage-0 Haar features of OpenCV's frontal-face cascade, on my 2023 webcam face.
 * Each feature compares the brightness of rectangles; the cascade weights are real
 * (extracted from fh1m/pareidolia/cascade.xml). The verdict per feature is computed live
 * on the image's actual pixels.
 */
import { canvas, readout, buttons, C, emit } from "./ui";
import features from "./haar-stage0.json";

export function mount(el: HTMLElement, bus: EventTarget) {
  const cv = canvas(el, 1, "My face in 2023, with one of the cascade's first nine light-versus-dark comparisons drawn over it");
  const say = readout(el);
  const img = new Image();
  img.src = "/media/notes/face-2023.webp";
  let k = 0, gray: Float32Array | null = null;
  const G = 24;

  img.decode().then(() => {
    const off = new OffscreenCanvas(G, G).getContext("2d")!;
    off.drawImage(img, 0, 0, G, G);
    const d = off.getImageData(0, 0, G, G).data;
    gray = new Float32Array(G * G);
    for (let i = 0; i < G * G; i++) gray[i] = (0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]) / 255;
    draw();
  }).catch(() => {}); // no picture, or the reader has left: the squares still make sense

  const sum = (x: number, y: number, w: number, h: number) => { let s = 0; for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) s += gray![j * G + i]; return s; };

  function draw() {
    const { ctx, w, h } = cv; const s = Math.min(w, h) / G;
    ctx.clearRect(0, 0, w, h);
    if (img.complete) ctx.drawImage(img, 0, 0, G * s, G * s);
    const f = (features as number[][][])[k];
    let score = 0;
    for (const [x, y, rw, rh, wt] of f) {
      ctx.fillStyle = wt > 0 ? "rgba(242,240,232,.62)" : "rgba(0,0,0,.68)";
      ctx.fillRect(x * s, y * s, rw * s, rh * s);
      ctx.strokeStyle = wt > 0 ? C.chalk : C.dim; ctx.strokeRect(x * s, y * s, rw * s, rh * s);
      if (gray) score += wt * sum(x, y, rw, rh);
    }
    ctx.fillStyle = C.measured; ctx.font = "500 13px Archivo, sans-serif";
    ctx.fillText(`${k + 1} of 9`, 10, 20);
    if (!gray) return void say("Nine questions decide whether it looks again.");
    const area = f[0][2] * f[0][3];
    const contrast = score / area;
    say(`Question ${k + 1} of 9. My face is ${contrast > 0 ? "lighter" : "darker"} where it hopes for light, by <b>${Math.abs(contrast).toFixed(3)}</b>. Nine answers decide whether it looks again.`);
    emit(bus, "haar", k);
  }
  buttons(el, [
    { label: "Previous", on: () => { k = (k + 8) % 9; draw(); } },
    { label: "Next", on: () => { k = (k + 1) % 9; draw(); } },
  ], "Stage-0 feature");
  const note = document.createElement("p");
  note.className = "bench-note";
  note.textContent = "The rectangles come straight from OpenCV’s frontal-face file, by Rainer Lienhart. The face is mine, from November 2023.";
  el.append(note);
  cv.onResize(draw);
  draw();
}
