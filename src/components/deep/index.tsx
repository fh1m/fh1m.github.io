import type { ReactNode } from "react";
/** The pieces the long versions (content/projects/*.mdx) are made of. */
export { default as Flow } from "./Flow";
export { default as Choices } from "./Choices";
/** Numbers, never without what they were standing on. [what, value, conditions, tone?]. A bar is drawn when `of` gives the whole. */
export function Measured({ rows, head = ["", "Measured", "Under what conditions"], src }: { rows: [string, string, string, number?][]; head?: [string, string, string]; src?: ReactNode }) {
  const top = Math.max(0, ...rows.map((r) => r[3] ?? 0));
  return <div className="measured wide"><table><thead><tr>{head.map((h, i) => <th key={i} scope="col">{h || <span className="visually-hidden">What</span>}</th>)}</tr></thead><tbody>{rows.map(([a, v, c, n]) => <tr key={a + v}><th scope="row" data-l={head[0] || undefined}>{a}</th><td data-l={head[1] || undefined}><b>{v}</b>{n !== undefined && <i style={{ "--k": top ? n / top : 0 } as React.CSSProperties} aria-hidden="true" />}</td><td data-l={(c && head[2]) || undefined} dangerouslySetInnerHTML={{ __html: c }} /></tr>)}</tbody></table>{src && <p className="source">{src}</p>}</div>;
}
/** Things that broke, one drawer each: what happened, why, and what changed. */
export interface Fault { title: string; saw: string; was: string; now?: string; href?: string; link?: string }
export function Broke({ items }: { items: Fault[] }) {
  return <div className="broke wide">{items.map((f, i) => <details key={f.title} open={i === 0 || undefined}><summary><b>{f.title}</b><i aria-hidden="true" /></summary><dl><div><dt>What happened</dt><dd dangerouslySetInnerHTML={{ __html: f.saw }} /></div><div><dt>Why</dt><dd dangerouslySetInnerHTML={{ __html: f.was }} /></div>{f.now && <div><dt>Since then</dt><dd dangerouslySetInnerHTML={{ __html: f.now }} /></div>}</dl>{f.href && <p className="go"><a href={f.href}>{f.link ?? "The proof"}</a></p>}</details>)}</div>;
}
/** Something said quietly, to one side. */
export const Aside = ({ children }: { children: ReactNode }) => <aside className="aside">{children}</aside>;
/** What isn't known yet, said plainly. */
export const Unknown = ({ items }: { items: ReactNode[] }) => <ul className="unknown wide">{items.map((x, i) => typeof x === "string" ? <li key={i} dangerouslySetInnerHTML={{ __html: x }} /> : <li key={i}>{x}</li>)}</ul>;
