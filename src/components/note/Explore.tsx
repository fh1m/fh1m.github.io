import ExploreMount from "./ExploreMount";
/** An interactive diagram: one idea, inputs the reader can change, outputs computed live. */
export default function Explore({ id, bench, n, title, hint, caption, src, fallback }: { id?: string; bench?: string; n?: string; title: string; hint?: string; caption?: string; src?: string; fallback?: string }) {
  return (
    <figure className="x wide">
      <header className="x-head">
        {n && <span className="x-n">{n}</span>}
        <span className="x-title">{title}</span>
        {hint && <span className="x-hint">{hint}</span>}
      </header>
      <ExploreMount id={id} bench={bench} fallback={fallback ?? "Interactive diagram. It needs JavaScript; the text around it says the same thing in words."} />
      {caption && <figcaption dangerouslySetInnerHTML={{ __html: caption }} />}
      {src && <p className="source x-src" dangerouslySetInnerHTML={{ __html: src }} />}
    </figure>
  );
}
