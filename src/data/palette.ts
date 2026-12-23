/**
 * The site palette for code that draws (canvas, SVG, WebGL). Mirrors the CSS
 * custom properties in src/styles/system.css; change both together.
 * Each signal keeps one meaning across prose, diagrams and data.
 */
export const siteTheme = {
  "--page": "#04080d",
  "--surface": "#070d14",
  "--raised": "#101a25",
  "--line": "#1c2b3b",
  "--line-2": "#31475c",
  "--ink-hi": "#edf3f8",
  "--ink": "#d3dde6",
  "--chalk": "#edf3f8",
  "--dim": "#a2b1c0",
  "--faint": "#778a9c",
  "--medium": "#7fc4d6",   // water, the medium
  "--measured": "#a9c99a", // measured truth
  "--estimate": "#d8b46a", // estimate, caution
  "--failure": "#ff7a6e",  // failure, disturbance
  "--accent": "#6cb0ff",   // the signal
  "--me": "#6cb0ff",       // the author's own input in a diagram
  "--time": "#a99bd6",     // a second series where time is the subject
} as const;

/** Project groups keep a quiet tone each; used only where a group needs telling apart. */
export const domainColours = {
  air: "#b9cbd6", water: siteTheme["--medium"], earth: "#b7a98a", fire: siteTheme["--accent"],
} as const;
