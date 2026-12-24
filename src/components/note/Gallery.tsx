import { Shots, type Pic } from "../Media";
export default function Gallery({ items, credit }: { items: Pic[]; credit?: string }) {
  return <div className="gallery wide"><Shots items={items} aim={.3} />{credit && <p className="source">{credit}</p>}</div>;
}
