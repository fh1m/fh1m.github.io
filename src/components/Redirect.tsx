/** Static-export redirect for an old address: meta refresh plus a visible link. */
export function Redirect({ to }: { to: string }) {
  return (
    <div className="page">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <link rel="canonical" href={to} />
      <p>This page moved to <a href={to}>{to}</a>.</p>
    </div>
  );
}
