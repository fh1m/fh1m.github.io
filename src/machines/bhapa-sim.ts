/**
 * E-Bhapa in an empty 3 by 3 metre room: the 2024 sketch as flashed, the same
 * sketch with the drive corrected, and the revised policy. One copy, used by the
 * note's bench and by the home page. A qualitative reconstruction, not a recording.
 */
export type BhapaVersion = "v1" | "v1-drive" | "v2";
export const ROOM = 3, SPEED = 0.45, TRACK = 0.14, BODY = 0.09;

export function bhapaSim(initial: BhapaVersion = "v1") {
  let version = initial;
  let st = fresh();
  function fresh() {
    return { x: 0.9, y: 0.9, th: 0.55, cmd: [0, 0] as [number, number], t: 0, pinned: 0, busyUntil: 0, plan: [] as { until: number; cmd: [number, number] }[], boredD: -1, boredT: 0, trail: [] as [number, number][], rng: 7 };
  }
  const rand = () => ((st.rng = (st.rng * 1664525 + 1013904223) >>> 0) / 4294967296);
  const sonar = () => {
    const c = Math.cos(st.th), s = Math.sin(st.th);
    return Math.min(4, c > 1e-9 ? (ROOM - st.x) / c : c < -1e-9 ? -st.x / c : Infinity, s > 1e-9 ? (ROOM - st.y) / s : s < -1e-9 ? -st.y / s : Infinity) * 100;
  };
  const drive = (l: number, r: number): [number, number] => {
    if (version === "v1") { const side = (((l % 256) + 256) % 256 + ((r % 256) + 256) % 256) / 2 / 255 * SPEED; return [side, side]; }
    return [(Math.max(-255, Math.min(255, l)) / 255) * SPEED, (Math.max(-255, Math.min(255, r)) / 255) * SPEED];
  };
  const decide = () => {
    const d = sonar();
    const at = (ms: number, cmd: [number, number]) => {
      const start = st.plan.length ? st.plan[st.plan.length - 1].until : st.t; // actions run back to back, like delay() calls
      st.plan.push({ until: start + ms / 1000, cmd });
    };
    if (version !== "v2") {
      if (d > 0 && d < 25) { const s = Math.trunc(100 + (155 * d) / 25); st.cmd = drive(s, s); }
      else if (d >= 25 && d < 30) {
        at(300 + rand() * 500, [0, 0]);
        const left = rand() < 0.5;
        at(200 + rand() * 300, drive(left ? 0 : 200, left ? 200 : 0));
        st.cmd = [0, 0];
      } else {
        const a = Math.floor(rand() * 10), sp = d > 25 ? 255 : 150;
        if (a === 0) st.cmd = drive(sp, sp);
        else if (a === 1) st.cmd = drive(-sp, -sp);
        else if (a === 2 || a === 3) { at(200 + rand() * 300, drive(a === 2 ? -200 : 200, a === 2 ? 200 : -200)); st.cmd = [0, 0]; }
        else if (a === 4) { st.cmd = [0, 0]; at(300 + rand() * 500, st.cmd); }
      }
      at(100, st.cmd);
    } else {
      const turnAway = () => { const left = rand() < 0.5; at(250 + rand() * 350, drive(left ? -200 : 200, left ? 200 : -200)); st.cmd = [0, 0]; };
      if (d < 12) { at(300, drive(-180, -180)); turnAway(); }
      else if (d < 60) {
        if (st.boredD < 0 || Math.abs(d - st.boredD) > 3) { st.boredD = d; st.boredT = st.t; }
        if (st.t - st.boredT > 2.5) { turnAway(); st.boredD = -1; }
        else { const e = d - 30; let p = Math.abs(e) <= 4 ? 0 : Math.trunc(Math.max(-255, Math.min(255, 9 * e))); if (p && Math.abs(p) < 90) p = Math.sign(p) * 90; st.cmd = drive(p, p); }
      } else { st.boredD = -1; const a = Math.floor(rand() * 4);
        if (a < 2) { st.cmd = drive(180, 180); at(400, st.cmd); } else if (a === 2) turnAway(); else { st.cmd = [0, 0]; at(200 + rand() * 300, st.cmd); } }
      at(50, st.cmd);
    }
  };
  const step = (dt: number) => {
    while (st.plan.length && st.plan[0].until <= st.t) st.plan.shift();
    if (!st.plan.length) decide();
    const [vl, vr] = st.plan.length ? st.plan[0].cmd : st.cmd;
    const v = (vl + vr) / 2, w = (vr - vl) / TRACK;
    const nx = st.x + v * Math.cos(st.th) * dt, ny = st.y + v * Math.sin(st.th) * dt;
    const hit = nx < BODY || nx > ROOM - BODY || ny < BODY || ny > ROOM - BODY;
    if (hit && Math.abs(v) > 1e-6) st.pinned += dt; else { st.x = nx; st.y = ny; }
    st.th += w * dt; st.t += dt;
  };
  return {
    get state() { return st; },
    get version() { return version; },
    sonar, step,
    reset(v: BhapaVersion = version) { version = v; st = fresh(); },
    /** Put it down somewhere else: forget the plan, keep the statistics honest by restarting them. */
    place(x: number, y: number, th = st.th) {
      const m = BODY + 0.01; st = fresh(); st.th = th;
      st.x = Math.max(m, Math.min(ROOM - m, x)); st.y = Math.max(m, Math.min(ROOM - m, y));
    },
  };
}
