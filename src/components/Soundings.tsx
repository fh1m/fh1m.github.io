import github from "@/data/github.json";
import { formatDate } from "@/lib/format";

/**
 * A year of public GitHub contributions drawn as a depth sounding: each day hangs
 * from the waterline, deeper for more work. Data: scripts/github-stats.mjs.
 */
export function Soundings() {
  const days = github.days as [string, number][];
  const W = 1460, top = 40, H = 300, n = days.length, bw = W / n;
  const max = Math.max(...days.map((d) => d[1]));
  const depth = (c: number) => (Math.sqrt(c) / Math.sqrt(max)) * (H - top - 30);
  const pts = days.map(([, c], i) => [i * bw + bw / 2, top + depth(c)] as const);
  const area = `M0 ${top} ` + pts.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + ` L${W} ${top} Z`;
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const months = days.map((d, i) => [d[0], i] as const).filter(([d]) => d.endsWith("-01"));
  const [bd, bc] = github.busiestDay as [string, number];
  const bi = days.findIndex((d) => d[0] === bd);
  const active = days.filter((d) => d[1] > 0).length;
  return (
    <figure className="soundings" data-reveal>
      <svg viewBox={`0 0 ${W} ${H + 24}`} role="img" aria-labelledby="snd-t snd-d" preserveAspectRatio="none">
        <title id="snd-t">A year of public contributions as a depth profile</title>
        <desc id="snd-d">{`${github.contributionsLastYear} contributions over ${n} days, ${active} active days; deepest day ${bd} with ${bc}.`}</desc>
        <defs>
          <linearGradient id="snd-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5fe3ff" stopOpacity="0.38" />
            <stop offset="0.6" stopColor="#36f0cf" stopOpacity="0.12" />
            <stop offset="1" stopColor="#36f0cf" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line key={f} x1="0" x2={W} y1={top + f * (H - top - 30)} y2={top + f * (H - top - 30)} className="snd-grid" />
        ))}
        <line x1="0" x2={W} y1={top} y2={top} className="snd-water" />
        <path d={area} fill="url(#snd-fill)" className="snd-area" />
        <path d={line} className="snd-line" pathLength={1} />
        {months.map(([d, i]) => (
          <g key={d}>
            <line x1={i * bw} x2={i * bw} y1={top - 8} y2={top} className="snd-tick" />
            <text x={i * bw + 4} y={top - 14} className="snd-lab">{new Date(d + "T00:00:00Z").toLocaleString("en-GB", { month: "short", timeZone: "UTC" })}</text>
          </g>
        ))}
        {bi >= 0 && (
          <g className="snd-peak">
            <circle cx={pts[bi][0]} cy={pts[bi][1]} r="5" />
            <text x={pts[bi][0] + 10} y={pts[bi][1] + 4}>{bc} · {formatDate(bd)}</text>
          </g>
        )}
      </svg>
      <figcaption>
        <span className="tier" data-t="measured">measured</span> {github.contributionsLastYear.toLocaleString("en-US")} public contributions in {n} days, {active} of them active. Depth is the square root of the day's count. GitHub, {github.generatedAtLabel}.
      </figcaption>
    </figure>
  );
}
