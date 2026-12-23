import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
const at = (slug: string) => join(process.cwd(), "src/content/projects", `${slug}.mdx`);
/** Whether a project has a long version, and roughly how long it takes to read. Attributes count too: most of what is in the diagrams is words. */
const count = (f: string) => { const words = readFileSync(f, "utf8").replace(/^---[\s\S]*?\n---/, "").replace(/^import .*$/gm, "").replace(/<[A-Za-z/][^>\n]{0,40}>|[{}[\]"`]/g, " ").split(/\s+/).filter((w) => /[a-z]/i.test(w)).length; return { words, minutes: Math.max(2, Math.round(words / 230)) }; };
export const deep = (slug: string) => { const f = at(slug); return existsSync(f) ? count(f) : null; };
export const noteMinutes = (slug: string) => count(join(process.cwd(), "src/content/notes", `${slug}.mdx`)).minutes;
