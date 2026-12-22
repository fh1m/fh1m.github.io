/**
 * The site palette for code that draws (canvas, SVG, WebGL). Mirrors the CSS
 * custom properties in src/styles/system.css; change both together.
 * Each signal keeps one meaning across prose, diagrams and data.
 */
export const siteTheme = {
  "--page": "#06080d",
  "--surface": "#0a0d14",
  "--raised": "#141924",
  "--line": "#222a3a",
  "--line-2": "#38435a",
  "--ink-hi": "#eef1f7",
  "--ink": "#d5dae4",
  "--chalk": "#eef1f7",
  "--dim": "#a7afbd",
  "--faint": "#7d8696",
  "--medium": "#7fc4d6",   // water, the medium
  "--measured": "#a9c99a", // measured truth
  "--estimate": "#d8b46a", // estimate, caution
  "--failure": "#ff7a6e",  // failure, disturbance
  "--accent": "#7d9dff",   // the signal
  "--me": "#7d9dff",       // the author's own input in a diagram
  "--time": "#a99bd6",     // a second series where time is the subject
} as const;

/** Project groups keep a quiet tone each; used only where a group needs telling apart. */
export const domainColours = {
  air: "#b9cbd6", water: siteTheme["--medium"], earth: "#b7a98a", fire: siteTheme["--accent"],
} as const;
