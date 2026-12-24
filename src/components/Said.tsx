import { said } from "@/data/trails";
import { bare, commit, day, time } from "@/lib/commits";
/** A few messages from a project's own log, word for word, each with a plain line under it. */
export default function Said({ slug }: { slug: string }) {
  const list = said[slug]?.map(([h, note]) => ({ c: commit(h), note })).sort((a, b) => +a.c.at - +b.c.at); if (!list) return null;
  return <section className="fromlog" aria-labelledby="said-h"><h2 id="said-h">From its log</h2><ol>{list.map(({ c, note }) => <li key={c.hash}><p className="fromlog-when">{day(c)}, {time(c)}</p><q><a href={c.href}>{bare(c.says)}</a></q><p>{note}</p></li>)}</ol><p className="go"><a href="/log/">The whole log</a></p></section>;
}
