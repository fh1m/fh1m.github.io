import { mediaSize } from "@/lib/media-size";
/** A film in the same frame as the pictures: native controls, a poster, and a caption that says what it shows. */
export default function ArchiveFilm({ name, caption, src = `/media/archive/${name}.mp4`, poster = `/media/archive/${name}.webp`, label, hasSound = false, max, captions }: { name: string; caption: string; src?: string; poster?: string; label?: string; hasSound?: boolean; max?: number; captions?: string }) {
  const size = mediaSize(poster), title = label ?? name.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
  return (
    <figure className="media film plate wide" style={{ "--w": `${Math.min(max ?? 1100, size?.width ?? 960, Math.round(640 * (size?.width ?? 16) / (size?.height ?? 9)))}px`, "--own": `${size?.width ?? 960}px`, "--r": ((size?.width ?? 16) / (size?.height ?? 9)).toFixed(3) } as React.CSSProperties}>
      <span className="glass"><video controls preload="none" playsInline muted={!hasSound} poster={poster} width={size?.width} height={size?.height} aria-label={title} data-film={captions ? "sauvc" : undefined}><source src={src} type="video/mp4" />{captions && <track kind="captions" srcLang="en" label="English" src={captions} />}</video></span>
      <figcaption dangerouslySetInnerHTML={{ __html: caption }} />
    </figure>
  );
}
