# fh1m.me

Fahim Faisal's site. It asks one question: **what’s between the button and the wheel?** A remote control is wired to a turntable, and his machines stand on it.

Next.js static export, React, MDX, plain three.js (one stage, loaded after the words), GitHub Pages.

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
| The proof list on the front page | `src/data/home.ts` |
| The machines on the bench and what is said about them | `src/data/bench.ts` |
| A Bangla name | `src/data/bangla.ts` |
| A note | add `src/content/notes/<slug>.mdx`; copy the frontmatter of any other |
| A thing I got wrong | `src/data/lessons.ts` |
| Colour, type, spacing, motion | the tokens at the top of `src/styles/system.css` |
| The bench and front page / other pages / phone and tablet | `src/styles/home.css`, `pages.css`, `narrow.css` |

How to add a machine, a pictogram, a picture or a page is in [DESIGN.md](DESIGN.md). Where every picture came from is in [public/media/CREDITS.md](public/media/CREDITS.md).
