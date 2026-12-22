"use client";
import { useEffect, useRef, useState } from "react";

/** Any element with [data-lightbox] (an <a> to the full image) opens in a native dialog. Without JS the link just opens the image. */
export function Lightbox() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [item, setItem] = useState<{ src: string; cap: string } | null>(null);
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-lightbox]");
      if (!a || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      setItem({ src: a.href, cap: a.dataset.lightbox ?? "" });
      dlg.current?.showModal();
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return (
    <dialog ref={dlg} className="lightbox" onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}>
      {item && (
        <figure>
          <img src={item.src} alt={item.cap} />
          <figcaption><span>{item.cap}</span><button type="button" className="btn-txt" onClick={() => dlg.current?.close()}>Close ✕</button></figcaption>
        </figure>
      )}
    </dialog>
  );
}
