const monthYear = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const dayMonthYear = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
/** Dates may give a year, a month or a day; never invent the missing parts. */
export function formatDate(value: string): string {
  if (value.length === 4) return value;
  const d = new Date(`${value.length === 7 ? `${value}-01` : value}T00:00:00Z`);
  return (value.length === 7 ? monthYear : dayMonthYear).format(d);
}
/** Internal hrefs from the data files predate trailing slashes. */
export const href = (h: string) => (h.startsWith("/") && !h.includes("#") && !h.endsWith("/") ? `${h}/` : h);
/** Charts and diagrams are shown whole on paper; photographs are allowed to fill the frame. */
export const isPlot = (src?: string) => !!src && (/\.svg$|pipeline|budget|_vs_|sweep|error|breakdown|thirty|one_try|range|split|states/.test(src));
/** "Eight", so a heading never has to be corrected by hand. */
export const inWords = (n: number) => ["None", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"][n] ?? String(n);
