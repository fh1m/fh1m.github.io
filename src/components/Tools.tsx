"use client";
import { useState } from "react";
import Picto from "./Picto";
export interface Used { slug: string; href: string; title: string; how: string }
/** “Does he know ROS 2?” Press the word and see where it was used, and how far that thing got. The list comes from data/built.ts, so nothing is here that wasn't in a project. */
export default function Tools({ list }: { list: [string, Used[]][] }) {
  const [at, set] = useState(0), [name, used] = list[at];
  return (
    <div className="tools">
      <div className="tools-keys" role="group" aria-label="Tools">{list.map(([n, u], i) => <button key={n} type="button" className="key" aria-pressed={i === at} onClick={() => set(i)}>{n}<small>{u.length}</small></button>)}</div>
      <div className="tools-say" aria-live="polite"><p><b>{name}</b> {used.length === 1 ? "in one project" : `in ${used.length} projects`}</p>
        <ul key={name}>{used.map((p) => <li key={p.slug}><a href={p.href}><Picto name={p.slug} /><span><b>{p.title}</b><span>{p.how}</span></span></a></li>)}</ul></div>
    </div>
  );
}
