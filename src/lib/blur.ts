import blur from "@/data/blur.json";
/** Server-only. The tiny stand-in for a picture, as a background for its <img>. Regenerate with `node scripts/blur.mjs`. */
export const standIn = (src?: string): React.CSSProperties => { const b = src && (blur as Record<string, string>)[src]; return b ? { background: `url(data:image/webp;base64,${b}) center / cover` } : {}; };
