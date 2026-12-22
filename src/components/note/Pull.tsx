import type { ReactNode } from "react";
/** A pulled line: something the work taught, in its own words. */
export default function Pull({ by, children }: { by?: string; children: ReactNode }) {
  return (
    <blockquote className="pull">
      <p>{children}</p>
      {by && <footer>{by}</footer>}
    </blockquote>
  );
}
