/**
 * The site palette for code that draws (canvas, SVG, WebGL). Mirrors the CSS
 * custom properties in src/styles/globals.css; change both together.
 * Each signal keeps one meaning across prose, diagrams and data.
 */
export const siteTheme = {
  "--page": "#090c0f",
  "--surface": "#0f1419",
  "--raised": "#151c22",
  "--line": "#1e2830",
  "--line-2": "#2a3640",
  "--ink-hi": "#f1eee6",
  "--ink": "#d9d5cb",
  "--chalk": "#f1eee6",
  "--dim": "#9aa3a8",
  "--faint": "#6f7a80",
  "--medium": "#7fb3c4",   // water, the medium
  "--measured": "#a9c99a", // measured truth
  "--estimate": "#d8b46a", // estimate, caution
  "--failure": "#e0735a",  // failure, disturbance
  "--accent": "#ff6b3d",   // fire: rationed
  "--me": "#ff6b3d",       // the author's own input in a diagram
  "--time": "#a99bd6",     // a second series where time is the subject
} as const;

/** Project groups keep a quiet tone each; used only where a group needs telling apart. */
export const domainColours = {
  air: "#b9cbd6", water: siteTheme["--medium"], earth: "#b7a98a", fire: siteTheme["--accent"],
} as const;
