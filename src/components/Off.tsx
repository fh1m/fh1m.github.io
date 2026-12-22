"use client";
import { useEffect, useState } from "react";
import Mark from "./Mark";
/** The last control on the page: a switch. It turns the site off, politely. */
export default function Off() {
  const [off, set] = useState(false);
  useEffect(() => { document.documentElement.toggleAttribute("data-off", off); return () => document.documentElement.removeAttribute("data-off"); }, [off]);
  return (
    <div className="off">
      <Mark shut={off} className="off-face" />
      <button type="button" role="switch" aria-checked={!off} onClick={() => set(!off)} className="switch"><i /><span>{off ? "Asleep. Email still works." : "On"}</span></button>
    </div>
  );
}
