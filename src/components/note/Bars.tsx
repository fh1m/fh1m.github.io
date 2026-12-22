type Tone = "measured" | "failure" | "medium" | "estimate" | "dim";
interface Row { label: string; v: number; tone?: Tone; note?: string }
/** A measured comparison as a real table, with proportional bars drawn beside the numbers. */
export default function Bars({ title, rows, unit = "", max, src, log = false }: { title: string; rows: Row[]; unit?: string; max?: number; src?: string; log?: boolean }) {
  const positive = rows.filter((r) => r.v > 0).map((r) => r.v);
  const floor = positive.length ? Math.min(...positive) / 2 : 1;
  const scale = (v: number) => (log ? Math.max(0, Math.log10(Math.max(v, floor) / floor)) : v);
  const top = max ?? Math.max(0, ...rows.map((r) => scale(r.v)));
  const fmt = (v: number) => (Math.abs(v) >= 1000 ? v.toLocaleString("en-US") : String(v));
  return (
    <figure className="bars wide">
      <div className="table-scroll" tabIndex={0} role="region" aria-label={title}>
        <table>
          <caption>{title}{log && " (log scale)"}</caption>
          <thead><tr><th scope="col">Comparison</th><th scope="col">Result</th></tr></thead>
          <tbody>
            {rows.map((r) => {
              const length = top > 0 ? Math.max(0, Math.min(1, scale(r.v) / top)) * 100 : 0;
              return (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  <td>
                    <span className="num">{fmt(r.v)}{unit}</span>
                    {r.note && <small> {r.note}</small>}
                    <span className="track" aria-hidden="true"><span style={{ width: `${length}%`, background: `var(--${r.tone ?? "measured"})` }} /></span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {src && <figcaption>{src}</figcaption>}
    </figure>
  );
}
