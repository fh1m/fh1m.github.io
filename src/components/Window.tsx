import type { Card } from "@/lib/cards";
import Picto from "./Picto";
/** What a project looks like through its window: a picture, a second one behind it, or its pictogram at work. */
export default function Window({ c, eager }: { c: Card; eager?: boolean }) {
  return (
    <span className={`glass${c.plot ? " glass-plot" : ""}`}>
      {c.img ? <img src={c.img} alt="" loading={eager ? "eager" : "lazy"} decoding="async" style={{ ...c.bg, objectPosition: c.at }} /> : <Picto name={c.slug} live />}
      {c.img2 && <img src={c.img2} alt="" loading="lazy" decoding="async" style={{ objectPosition: c.at2 }} />}
    </span>
  );
}
