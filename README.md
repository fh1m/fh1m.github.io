# fh1m.me

Fahim Faisal's site. One idea runs through it: **I build machines you can let go of.** You hold something, you let go, and you see whether it copes.

Next.js static export, React, MDX, plain three.js (loaded only near the 3D hull), GitHub Pages.

```sh
npm ci
npm run dev        # work on it
npm run check      # types
npm run build      # static site in out/, plus the CV PDF printed from /cv/
npm test           # Playwright against out/
```

Pushing to `main` builds, tests and deploys (`.github/workflows/deploy.yml`).

## Where things are

| To change | Edit |
|---|---|
| A fact, role, result or paper (feeds /cv/ and the PDF) | `src/data/facts.ts`, and name the source |
| A project | `src/data/elements.ts`; its problem, approach and limits in `src/data/project-context.ts` |
| The four strips and the proof list on the front page | `src/data/home.ts` |
| A note | add `src/content/notes/<slug>.mdx`; copy the frontmatter of any other |
| A thing I got wrong | `src/data/lessons.ts` |
| Colour, type, spacing, motion | the tokens at the top of `src/styles/globals.css` |
| Front page scenes / other pages / phone | `src/styles/home.css`, `pages.css`, `phone.css` |

Reusable pieces: `Loop` (silent footage that runs only on screen), `Roll` (index with one large picture), `Media`, `Ground` (page colour follows `data-ground`), `Explore` (interactive diagrams), and the machines in `src/machines/`, which hold the physics apart from the drawing.

Design rules are in [DESIGN.md](DESIGN.md). Where every picture came from is in [public/media/CREDITS.md](public/media/CREDITS.md).
