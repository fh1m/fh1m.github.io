/** Captured terminal output. Titles say when it is a summary rather than a verbatim capture. */
export default function Term({ lines, title }: { lines: string[]; title?: string }) {
  return (
    <figure className="term">
      {title && <figcaption>{title}</figcaption>}
      <pre tabIndex={0}>{lines.join("\n")}</pre>
    </figure>
  );
}
