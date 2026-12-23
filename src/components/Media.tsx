import { mediaSize } from "@/lib/media-size";
import { standIn } from "@/lib/blur";
import { sized } from "@/lib/sized";
/**
 * One picture in its frame. Every picture on the site goes through here, so they all have the same bezel, corners and caption.
 * The picture is whole and never larger than it was taken. Pressing it opens it full size (components/Fx.tsx); without JavaScript the link opens the file.
 * `max` caps the width in px. `plot` is for charts drawn on white: they are turned dark so they belong to the page.
 */
export interface Pic { src: string; alt: string; caption?: string; credit?: string; plot?: boolean }
export function Media({ src, alt, caption, credit, wide, plot, max, tall = 640, shared }: Pic & { wide?: boolean; max?: number; tall?: number; /** The picture that carries over from the page before. */ shared?: boolean }) {
  const s = mediaSize(src), vector = src.endsWith(".svg"), own = s ? (vector ? 1200 : s.width) : undefined;
  const w = s ? Math.min(max ?? (vector ? 900 : 1100), own!, Math.round(tall * s.width / s.height)) : max;
  return (
    <figure className={["plate media", wide && "wide", plot && "plot"].filter(Boolean).join(" ")} style={{ "--w": `${w}px`, "--r": s ? (s.width / s.height).toFixed(3) : 1.5 } as React.CSSProperties} data-shared={shared || undefined}>
      <a className="glass" href={src} data-zoom={own} aria-label={`Enlarge: ${alt || caption || "picture"}`}><img src={src} {...sized(src, `min(94vw, ${w ?? 1100}px)`, shared)} alt={alt} width={s?.width} height={s?.height} loading={shared ? "eager" : "lazy"} decoding="async" style={standIn(src)} /></a>
      {(caption || credit) && <figcaption>{caption && <span dangerouslySetInnerHTML={{ __html: caption }} />}{credit && <span className="credit"> {credit}</span>}</figcaption>}
    </figure>
  );
}
/** Pictures in rows of equal height, edges lined up. Each is as wide as its own shape asks for, so nothing is cropped to fit. */
export function Shots({ items, tall = 17 }: { items: Pic[]; tall?: number }) {
  return <div className={items.length < 4 ? "shots few" : "shots"} style={{ "--tall": `${tall}rem` } as React.CSSProperties}>{items.map((p) => <Media key={p.src} {...p} max={p.src.endsWith(".svg") ? 660 : 1100} />)}</div>;
}
