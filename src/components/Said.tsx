import { said } from "@/data/trails";
import { bare, commit, day, time } from "@/lib/commits";
/** A few messages from a project's own log, word for word. */
export default function Said({ slug }: { slug: string }) {
  const list = said[slug]?.map(commit).sort((a, b) => +a.at - +b.at); if (!list) return null;
  return <section className="fromlog" aria-labelledby="said-h"><h2 id="said-h">From its log</h2><ol data-n={list.length}>{list.map((c) => <li key={c.hash}><a href={c.href}><q>{bare(c.says)}</q><small>{day(c)}, {time(c)}</small></a></li>)}</ol><p className="go"><a href="/log/">The whole log</a></p></section>;
}
