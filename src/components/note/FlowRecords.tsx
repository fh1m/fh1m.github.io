import data from "@/data/arati.json";
const names: Record<string, string> = { lat: "Lateral", fwd: "Forward", back: "Back" };
type Run = { when: string; phase: string; axis_deg: number; abs_m: number; implied_h_m: number };
/** Recorded optical-flow slide outputs from the pinned Arati snapshot. */
export default function FlowRecords() {
  const runs = (data as unknown as { flowRuns: Run[] }).flowRuns;
  return (
    <div className="table-scroll wide" tabIndex={0} role="region" aria-label="Recorded slide outputs">
      <table>
        <caption>Recorded slide outputs, 7 September 2026</caption>
        <thead><tr><th scope="col">Record</th><th scope="col">Distance magnitude</th><th scope="col">Implied height</th></tr></thead>
        <tbody>
          {runs.map((r) => {
            const diagnostic = r.when === "04:20:05";
            return (
              <tr key={r.when}>
                <th scope="row">{diagnostic ? "Diagonal" : names[r.phase] ?? r.phase}<br /><small>{r.when}{diagnostic && `, ${r.axis_deg.toFixed(1)}°`}</small></th>
                <td className="num">{(r.abs_m * 100).toFixed(2)} cm</td>
                <td className="num">{diagnostic ? "Not comparable" : `${r.implied_h_m.toFixed(3)} m`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
