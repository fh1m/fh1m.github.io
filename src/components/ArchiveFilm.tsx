import { mediaSize } from "@/lib/media-size";
/** An archival film: native controls, a poster, and a caption that says what it shows. */
export default function ArchiveFilm({ name, caption, src = `/media/archive/${name}.mp4`, poster = `/media/archive/${name}.webp`, label, hasSound = false }: { name: string; caption: string; src?: string; poster?: string; label?: string; hasSound?: boolean }) {
  const size = mediaSize(poster);
  const title = label ?? name.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
  return (
    <figure className="media film plate wide" style={{ "--w": `${Math.min(size?.width ?? 960, Math.round(720 * (size?.width ?? 16) / (size?.height ?? 9)))}px` } as React.CSSProperties}>
      <video controls preload="none" playsInline muted={!hasSound} poster={poster} width={size?.width} height={size?.height} aria-label={title}>
        <source src={src} type="video/mp4" />
      </video>
      <figcaption dangerouslySetInnerHTML={{ __html: caption }} />
    </figure>
  );
}
