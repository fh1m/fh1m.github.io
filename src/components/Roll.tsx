/** A number whose digits roll into place like an odometer as it scrolls into view. The real text is there for everything that reads instead of looks. */
export default function Roll({ children }: { children: string }) {
  if (!/\d/.test(children)) return <>{children}</>;
  return <span className="roll"><span className="sr">{children}</span><span aria-hidden="true">{[...children].map((c, i) => /\d/.test(c) ? <span key={i} className="roll-d" style={{ "--d": +c, "--i": i } as React.CSSProperties}><i>{"0123456789"}</i></span> : <span key={i}>{c}</span>)}</span></span>;
}
