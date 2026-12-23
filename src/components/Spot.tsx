"use client";
import { useState } from "react";
/** Real lines, each with one real bug. Press the word that's wrong. Code is quoted from the repositories named in `from`, comments and spacing aside. */
interface Line { id: string; from: string; what: string; code: string; bad: string; nth?: number; good: string; why: string; hint: string; href: string; link: string }
const LINES: Line[] = [
  { id: "search", from: "My new tab page, 2023", what: "The search box.", code: `name: 'Duckduckgo',\nurl: 'https://google.com',\nsearch: '/search?q={}'`, bad: "'Duckduckgo'", good: "'Google'", hint: "It works perfectly. That’s the trouble with it.", why: "It searched Google and said DuckDuckGo. Every address in there is right. It’s the label that’s lying.", href: "/work/start-page/", link: "The start page" },
  { id: "drive", from: "E-Bhapa, 2024", what: "It’s been asked to go backwards at 255.", code: `motor1.setSpeed(leftSpeed);\nmotor1.run(FORWARD);`, bad: "FORWARD", good: "leftSpeed < 0 ? BACKWARD : FORWARD", hint: "Which way did we say?", why: "It says forward. Always. And the speed goes into a box that can’t hold a minus sign, so −255 comes out as 1. Ask it to reverse and it creeps towards you.", href: "/lessons/uint8-and-the-polite-crawl/", link: "The polite crawl" },
  { id: "angle", from: "A tilting rocket motor, 2024", what: "It mixes in the last angle, so it doesn’t jump about.", code: `float angleX = 0.96 * (angleX + gyroXrate * dt)\n             + 0.04 * accAngleX;`, bad: "float", good: "", hint: "The sum’s fine. Ask where the last angle’s kept.", why: "That word makes a brand new angleX, every time round. So the “last angle” is whatever was lying about in memory.", href: "/lessons/a-filter-with-no-memory/", link: "A filter with no memory" },
  { id: "speed", from: "Dhara’s original, 2025", what: "How fast are we going?", code: `self.state.velocity = self.state.position - prev_pos`, bad: "velocity", good: "moved", hint: "The subtraction’s right. What do you get when you subtract two places?", why: "That’s a distance. Nobody’s divided by time. The slower the computer got, the faster it thought it was going.", href: "/work/dhara/", link: "Dhara" },
  { id: "tag", from: "Durbin’s calibration board, 2026", what: "Draw a tag for the detector to find.", code: `image = cv2.aruco.generateImageMarker(dictionary, tag_id, 8)`, bad: "8", good: "10", hint: "It draws a lovely tag. The detector wanted a different one.", why: "Six cells of pattern and one of border each side makes 8. This detector wants a border two cells wide, which is 10. It found 0 of 35. (The real fix draws the border by hand, but it comes to the same.)", href: "https://github.com/fh1m/durbin/commit/6b7e65a5af78933ea8544ea8845a29b8a2317b10", link: "The commit" },
];
const cut = (code: string) => code.split(/('[^'\n]*'|[A-Za-z_][A-Za-z0-9_]*|\d+(?:\.\d+)?)/);
export default function Spot() {
  const [at, set] = useState(0), [got, win] = useState<Record<string, boolean>>({}), [miss, setMiss] = useState<{ k: number; n: number } | null>(null), [tries, tried] = useState(0), l = LINES[at], ok = !!got[l.id], found = Object.keys(got).length;
  const parts = cut(l.code), go = (i: number) => { set(i); setMiss(null); tried(0); };
  const press = (p: string, k: number) => { if (ok) return; if (p === l.bad) { win({ ...got, [l.id]: true }); setMiss(null); } else { setMiss({ k, n: tries + 1 }); tried(tries + 1); } };
  return (
    <div className="spot">
      <div className="spot-top"><p><b>{l.from}</b> {l.what}</p><ol aria-label="Which line">{LINES.map((x, i) => <li key={x.id}><button type="button" aria-label={`Line ${i + 1}, ${x.from}${got[x.id] ? ", found" : ""}`} aria-current={i === at || undefined} data-got={got[x.id] || undefined} onClick={() => go(i)} /></li>)}</ol></div>
      <pre key={l.id} data-ok={ok || undefined}><code>{parts.map((p, k) => k % 2 === 0 ? p : ok && p === l.bad ? <span key={k} className="spot-fix"><s>{p}</s>{l.good && <ins>{l.good}</ins>}</span> : <button key={k + (miss?.k === k ? `-${miss.n}` : "")} type="button" disabled={ok} data-miss={miss?.k === k || undefined} onClick={() => press(p, k)}>{p}</button>)}</code></pre>
      <div className="spot-say" aria-live="polite">{ok ? <><p>{l.why}</p><p className="go"><a href={l.href}>{l.link}</a>{found < LINES.length ? <button type="button" className="key" onClick={() => go(LINES.findIndex((x, i) => i !== at && !got[x.id]))}>Another one</button> : <span>All five. I took years over those.</span>}</p></> : <p>{!miss ? "One word’s wrong. Press it." : tries < 2 ? "That one’s innocent." : l.hint}</p>}</div>
      <noscript><p>{l.why}</p></noscript>
    </div>
  );
}
