# Recording the bench

Home opens on a film of the real 3D bench, so a small graphics chip has nothing to draw while the page is opening (`src/components/Film.tsx`, `src/bench/chip.ts`).
Record it again whenever the bench, its lights or `frame()` in `Bench.tsx` change:

1. Copy `page.tsx.txt` to `src/app/rec/page.tsx`, build, and serve `out/` on port 4400. Don't commit that page.
2. `python3 -I scripts/bench-film/save.py FOLDER` keeps the pictures the page sends.
3. Open `/rec/` and run `rec.stills`, `rec.apart` and `rec.film` in the console, each with `"wide"` and then `"tall"`. It takes about ten minutes and works in a hidden window.
4. In FOLDER: `encode.sh wide 2500 1000 public/media/bench/film`, then `encode.sh tall 900 1000 …`, and turn `apart/*.png` into AVIF at 2000×800 and 900×1000.
