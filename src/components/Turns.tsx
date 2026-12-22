/** Five runs of the same route on 18 December 2026; the third quarter-turn in each. Drawn from the vehicle's log. */
const THIRD = [88.4, 88.6, 88.6, 88.8, 89.3];
export default function Turns() {
  const R = 420, at = (d: number, r = R) => { const a = (d - 90) * 9 * Math.PI / 180; return [500 + r * Math.sin(a), 470 - r * Math.cos(a)]; };
  return (
    <figure className="project-wide turns">
      <h2>Turn three came up short. Every single time.</h2>
      <svg viewBox="0 0 1000 480" role="img" aria-label={`The third turn in five runs measured ${THIRD.join(", ")} degrees. Ninety was asked for.`}>
        <line x1="500" y1="470" x2="500" y2="20" className="t-ask" /><text x="512" y="34">90° asked for</text>
        {THIRD.map((d, i) => { const [x, y] = at(d, 300 + i * 32); return <g key={i}><line x1="500" y1="470" x2={x} y2={y} className="t-got" /><circle cx={x} cy={y} r="6" className="t-dot" /><text x={x - 14} y={y + 5} textAnchor="end">{d}°</text></g>; })}
      </svg>
      <figcaption className="small">Error drawn nine times larger than life. Four turns a run, five runs, 18 December 2026; the third was the shortest in all five. Random error would wander. This doesn’t, so something is causing it, and I’d rather have that than a lucky average.</figcaption>
    </figure>
  );
}
