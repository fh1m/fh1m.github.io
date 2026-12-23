"use client";
import { useState } from "react";
import { held, runs, type Line } from "@/lib/held";
const CODE: { line?: Line; code: string; note: string }[] = [
  { line: "kind", code: `kinds = {r['kind'] for _, r in reports}\nif kinds != {'hold_move'}:\n    return False`, note: "Is this even my pause? The pilot can hold the robot still too. That’s nice of them, and it isn’t this." },
  { line: "back", code: `if last_cap is not None and c < last_cap:\n    return False`, note: "Time doesn’t go backwards. If the camera’s clock does, the board has restarted and none of this counts." },
  { code: `if c != last_cap:\n    seen.append(t)\n    last_cap = c`, note: "This is the whole idea. Reports arrive ten times a second whether the camera is alive or not. So stop counting reports. Count new pictures." },
  { line: "starved", code: `if starved > sp.FLOW_MAX_AGE_S:\n    return False`, note: "How long is too long? I didn’t pick a number. The board already refuses pictures older than 0.4 seconds, so this uses the board’s." },
  { line: "held", code: `return True`, note: "Only now is it allowed to say it held." },
];
/** One real fix with the reasoning beside it. The buttons run a port of the function on the inputs from its own tests. */
export default function OneFix() {
  const [at, set] = useState(1), run = runs[at], out = held(run.r), xs = run.r.map((x, i) => ({ ...x, fresh: !i || x.capture !== run.r[i - 1].capture }));
  return (
    <div className="fix">
      <div className="fix-run">
        <div className="chair-checks" role="group" aria-label="Choose what goes wrong">{runs.map((r, i) => <button key={r.id} type="button" className="key" aria-pressed={i === at} onClick={() => set(i)}>{r.label}</button>)}</div>
        <svg key={run.id} viewBox="0 0 620 120" role="img" aria-label={`Three seconds of reports. ${out.why}`}>{xs.map((x, i) => <g key={i} className="fix-tick" style={{ animationDelay: `${i * 28}ms` }}><rect x={i * 20 + 2} y="66" width="12" height="12" rx="2" fill="#31475c" />{x.fresh && <rect x={i * 20 + 1} y="22" width="14" height="26" rx="2" fill={x.capture < 1000 ? "#ff8a70" : "#0a68ff"} />}</g>)}<text x="2" y="12" fill="#a2b1c0" fontSize="12">New pictures</text><text x="2" y="98" fill="#a2b1c0" fontSize="12">Reports, over three seconds</text></svg>
        <p className="fix-says" aria-live="polite" data-ok={out.ok || undefined}><b>{out.ok ? "Held" : "Not held"}</b> {out.why}</p>
        <p className="small">Before this fix, {run.id === "good" || run.id === "slow" ? "this one passed too, and it should." : "this one passed."} {run.id !== "good" && <>From <code>{run.test}</code>.</>}</p>
      </div>
      <ol className="fix-code">{CODE.map((c) => <li key={c.code} data-hit={c.line === out.line || undefined}><pre><code>{c.code}</code></pre><p>{c.note}</p></li>)}</ol>
    </div>
  );
}
