type Tone = "measured" | "failure" | "medium" | "estimate";
/** Measured numbers in a row, each with what it measures. */
export default function Stats({ items, src }: { items: { v: string; l: string; tone?: Tone }[]; src?: string }) {
  return (
    <div className="stats wide">
      <dl>
        {items.map((s, i) => (
          <div key={i}>
            <dt data-tone={s.tone}>{s.v}</dt>
            <dd>{s.l}</dd>
          </div>
        ))}
      </dl>
      {src && <p className="source">{src}</p>}
    </div>
  );
}
