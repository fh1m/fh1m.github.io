import { mediaSize } from "@/lib/media-size";

/** One image with its own dimensions (no layout shift) and an honest caption. */
export function Media({ src, alt, caption, credit, wide, plot }: { src: string; alt: string; caption?: string; credit?: string; wide?: boolean; plot?: boolean }) {
  const size = mediaSize(src);
  return (
    <figure className={["media", wide && "wide", plot && "plot"].filter(Boolean).join(" ")}>
      <img src={src} alt={alt} width={size?.width} height={size?.height} loading="lazy" decoding="async" />
      {(caption || credit) && (
        <figcaption>
          {caption && <span dangerouslySetInnerHTML={{ __html: caption }} />}
          {credit && <span className="credit"> {credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}
