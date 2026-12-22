import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page">
      <header className="page-head"><h1>Not here</h1><p>That address does not exist, or it moved in the rebuild.</p></header>
      <p><Link href="/">Start from the index</Link>, or try <Link href="/notes/">Notes</Link> and <Link href="/work/">Work</Link>.</p>
    </div>
  );
}
