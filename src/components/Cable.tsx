/**
 * The same blue cable that leaves the remote, running down the page between sections. Scrolling pulls it through.
 * Every shape starts where the last one ended, so the page reads as one length of wire. It ends at the switch in the footer.
 */
const RUNS = {
  drop: ["M1010 0 C1010 120 960 170 820 178 C640 188 600 60 700 48 C790 38 800 170 660 210 C520 250 250 180 96 250 L96 320", 320],
  cross: ["M96 0 C96 130 220 170 470 150 C760 126 930 60 1040 110 C1130 152 1060 230 990 196 C920 160 1010 70 1180 96 C1310 116 1344 170 1344 240", 240],
  back: ["M1344 0 C1344 150 1180 120 980 130 C800 138 740 210 660 180 C590 150 640 84 700 112 C770 146 660 236 440 226 C240 218 96 190 96 300", 300],
} as const;
export default function Cable({ run }: { run: keyof typeof RUNS }) {
  const [d, h] = RUNS[run];
  return <svg className="run" viewBox={`0 0 1440 ${h}`} aria-hidden="true"><path d={d} pathLength={1} className="run-off" /><path d={d} pathLength={1} className="run-on" /></svg>;
}
