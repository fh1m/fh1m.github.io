import { mediaSize } from "@/lib/media-size";
/**
 * A plate: one picture, whole, never larger than it was taken, with a caption that says what it is.
 * `max` caps the width in px; the file's own width always wins if it is smaller.
 */
export function Media({ src, alt, caption, credit, wide, plot, max, side }: { src: string; alt: string; caption?: string; credit?: string; wide?: boolean; plot?: boolean; max?: number; side?: boolean }) {
  const s = mediaSize(src), vector = src.endsWith(".svg");
  const w = s ? Math.min(max ?? (vector ? 900 : 1200), vector ? 1200 : s.width, Math.round(720 * s.width / s.height)) : max;
  return (
    <figure className={["plate media", wide && "wide", plot && "plot", side && "plate-side"].filter(Boolean).join(" ")} style={{ "--w": `${w}px` } as React.CSSProperties}>
      <img src={src} alt={alt} width={s?.width} height={s?.height} loading="lazy" decoding="async" />
      {(caption || credit) && <figcaption>{caption && <span dangerouslySetInnerHTML={{ __html: caption }} />}{credit && <span className="credit"> {credit}</span>}</figcaption>}
    </figure>
  );
}
