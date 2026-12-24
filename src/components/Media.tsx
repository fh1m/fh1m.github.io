import { mediaSize } from "@/lib/media-size";
import { standIn } from "@/lib/blur";
import { sized } from "@/lib/sized";
import { Fragment, type ReactNode } from "react";
import { narrow, rows } from "@/lib/rows";
import { onPaper } from "@/lib/paper";
/**
 * One picture in its frame. Every picture on the site goes through here, so they all have the same bezel, corners and caption.
 * The picture is whole and never larger than it was taken. Pressing it opens it full size (components/Fx.tsx); without JavaScript the link opens the file.
 * `max` caps the width in px. `plot` is for charts drawn on white: they are turned dark so they belong to the page.
 */
export interface Pic { src: string; alt: string; caption?: string; credit?: string; plot?: boolean }
export function Media({ src, alt, caption, credit, wide, plot, max, tall = 640, shared }: Pic & { wide?: boolean; max?: number; tall?: number; /** The picture that carries over from the page before. */ shared?: boolean }) {
  const dark = plot || onPaper(src), s = mediaSize(src), vector = src.endsWith(".svg"), own = s ? (vector ? 1200 : s.width) : undefined;
  const w = s ? Math.min(max ?? (vector ? 1200 : 1100), own!, Math.round(tall * s.width / s.height)) : max;
  return (
    <figure className={["plate media", wide && "wide", dark && "plot"].filter(Boolean).join(" ")} style={{ "--w": `${w}px`, "--own": vector ? "200rem" : `${own ?? 1100}px`, "--r": s ? (s.width / s.height).toFixed(3) : 1.5 } as React.CSSProperties} data-shared={shared || undefined}>
      <a className="glass" href={src} data-zoom={own} aria-label={`Enlarge: ${alt || caption || "picture"}`}><img src={src} {...sized(src, `min(94vw, ${w ?? 1100}px)`, shared)} alt={alt} width={s?.width} height={s?.height} loading={shared ? "eager" : "lazy"} decoding="async" style={standIn(src)} /></a>
      {(caption || credit) && <figcaption>{caption && <span dangerouslySetInnerHTML={{ __html: caption }} />}{credit && <span className="credit"> {credit}</span>}</figcaption>}
    </figure>
  );
}
/** One thing in a row: a picture or a film, its shape, and its words in case the row has to put them beside it. */
export interface Shown { key: string; r: number; h: number; says?: string; node: (bare: boolean) => ReactNode }
/** Pictures in full rows (lib/rows.ts): both edges lined up, one height, nothing cropped and nobody left on a line alone. */
export function Rows({ items, aim = .24 }: { items: Shown[]; aim?: number }) {
  return (
    <div className={items.length < 4 ? "shots few" : "shots"}>
      {rows(items, aim).map((row) => {
        const beside = row.length > 1 && narrow(row);
        return (
          <div key={row[0].key} className="row" data-beside={beside || undefined} style={{ "--sum": row.reduce((s, x) => s + x.r, 0).toFixed(3), "--n": row.length, "--own": `${Math.min(...row.map((x) => x.h))}px` } as React.CSSProperties}>
            {beside ? <><div className="row-in">{row.map((x) => <Fragment key={x.key}>{x.node(true)}</Fragment>)}</div><ul className="row-says">{row.filter((x) => x.says).map((x) => <li key={x.key} dangerouslySetInnerHTML={{ __html: x.says! }} />)}</ul></> : row.map((x) => <Fragment key={x.key}>{x.node(false)}</Fragment>)}
          </div>
        );
      })}
    </div>
  );
}
export const shownPic = (p: Pic): Shown => { const s = mediaSize(p.src) ?? { width: 3, height: 2 }; return { key: p.src, r: s.width / s.height, h: p.src.endsWith(".svg") ? 4000 : s.height, says: [p.caption, p.credit].filter(Boolean).join(" "), node: (bare) => <Media {...p} caption={bare ? undefined : p.caption} credit={bare ? undefined : p.credit} max={1600} /> }; };
export const Shots = ({ items, aim }: { items: Pic[]; aim?: number }) => <Rows items={items.map(shownPic)} aim={aim} />;
