import { logLines, logRepo } from "@/data/log";
import { formatDate } from "@/lib/format";

export function LogLines() {
  return (
    <ol className="loglines">
      {logLines.map((l, i) => (
        <li key={l.sha} data-reveal data-delay={String((i % 3) * 80)}>
          <blockquote>
            <p>{l.text}</p>
            <footer><a href={`https://github.com/${logRepo}/commit/${l.sha}`}><code>{l.sha}</code></a> · {formatDate(l.date)}</footer>
          </blockquote>
        </li>
      ))}
    </ol>
  );
}
