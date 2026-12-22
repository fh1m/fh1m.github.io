/**
 * The site palette for code that draws (canvas, SVG, WebGL). Mirrors the CSS
 * custom properties in src/styles/globals.css; change both together.
 * Each signal keeps one meaning across prose, diagrams and data.
 */
export const siteTheme = {
  "--page": "#0f1110",
  "--surface": "#151715",
  "--raised": "#1c1f1c",
  "--line": "#2a2d29",
  "--line-2": "#3b3f39",
  "--ink-hi": "#efe9dd",
  "--ink": "#e2dccf",
  "--chalk": "#efe9dd",
  "--dim": "#b9b3a6",
  "--faint": "#969083",
  "--medium": "#7fb3c4",   // water, the medium
  "--measured": "#a9c99a", // measured truth
  "--estimate": "#d8b46a", // estimate, caution
  "--failure": "#ff7a6e",  // failure, disturbance
  "--accent": "#ff7a6e",   // fire: rationed
  "--me": "#ff7a6e",       // the author's own input in a diagram
  "--time": "#a99bd6",     // a second series where time is the subject
} as const;

/** Project groups keep a quiet tone each; used only where a group needs telling apart. */
export const domainColours = {
  air: "#b9cbd6", water: siteTheme["--medium"], earth: "#b7a98a", fire: siteTheme["--accent"],
} as const;
