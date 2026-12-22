import { Media } from "../Media";
export default function Gallery({ items, credit }: { items: { src: string; alt: string; caption?: string }[]; credit?: string }) {
  return (
    <div className="gallery wide">
      {items.map((it) => <Media key={it.src} {...it} />)}
      {credit && <p className="source">{credit}</p>}
    </div>
  );
}
