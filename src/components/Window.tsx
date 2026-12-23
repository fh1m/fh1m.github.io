import type { Card } from "@/lib/cards";
import Picto from "./Picto";
import { sized } from "@/lib/sized";
/** What a project looks like through its window: a picture, a second one behind it, or its pictogram at work. */
export default function Window({ c, eager }: { c: Card; eager?: boolean }) {
  const wide = eager ? "(max-width: 56rem) 94vw, 50vw" : "(max-width: 56rem) 94vw, 34vw";
  return (
    <span className={`glass${c.plot ? " glass-plot" : ""}`}>
      {c.img ? <img src={c.img} {...sized(c.img, wide, eager)} alt="" loading={eager ? "eager" : "lazy"} decoding="async" style={{ ...c.bg, objectPosition: c.at }} /> : <Picto name={c.slug} live />}
      {c.img2 && <img src={c.img2} {...sized(c.img2, wide)} alt="" loading="lazy" decoding="async" style={{ objectPosition: c.at2 }} />}
    </span>
  );
}
