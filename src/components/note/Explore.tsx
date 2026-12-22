/**
 * Placeholder for an interactive diagram from the previous site (kept in the
 * backup branch). It names what the diagram showed so the note still reads;
 * the rebuilt explorable replaces this once the art direction is chosen.
 */
export default function Explore({ id, bench, n, title, hint, caption, src }: { id?: string; bench?: string; n?: string; title: string; hint?: string; caption?: string; src?: string; fallback?: string }) {
  return (
    <figure className="explore wide" data-explore={id ?? bench}>
      <div className="explore-frame">
        <p className="explore-label">{n && <span>{n}</span>} {title}</p>
        {hint && <p className="explore-hint">Interactive diagram being rebuilt: {hint}.</p>}
      </div>
      {caption && <figcaption dangerouslySetInnerHTML={{ __html: caption }} />}
      {src && <p className="source" dangerouslySetInnerHTML={{ __html: src }} />}
    </figure>
  );
}
