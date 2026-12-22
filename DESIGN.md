# Design system: Field Datasheet

The site reads as a technical document: warm paper, one cobalt signal colour, hairline rules, crop-marked figures and a code on every machine. Dark mode is the same sheet at night.

## Where it comes from
- **shaownak.github.io:**
  - the datasheet structure: sidebar-free numbered sections;
  - figures with crop marks and `FIG nn` ids;
  - platform codes (`PLT-01`), spec rows and tinted outcome boxes;
  - an achievement table, press and certificate grids;
  - domain colours at equal OKLCH lightness;
  - a light theme by default with a dark theme by preference.
- **smsakeefsani.hbitcorp.com:**
  - Geist and Geist Mono;
  - two-tone headlines (ink, then grey);
  - mono section tags with a dot and a dotted run;
  - pill navigation and a black contact pill;
  - the stat row under the lede;
  - an annotated 3D object in the hero with leader-line callouts;
  - the masonry "moments" gallery with a lightbox.
- **Ours, not theirs:**
  - the hero object is Arati's own CAD, drawn hidden-line, and it comes apart on scroll;
  - the photon-to-thrust explorable runs a real queue/mailbox simulation;
  - commit subjects are quoted as rules;
  - a year of commits is drawn as a depth sounding;
  - every image carries an evidence tier.

## Tokens (src/styles/globals.css)
- Paper `--bg #f7f7f4`, ink `--ink #0f1012`, ink ramp `--ink-2…4`.
- Signal `--sig #1650d0`, with `--sig-3` for tints.
- Domains: `--water`, `--air`, `--ground`, `--silicon`. Use them for small marks only, never as fills behind text.
- `--fire` is reserved for failure.
- Type: Geist Variable for the sans, Geist Mono for labels. Headings use tracking from −0.035 to −0.058em; labels are 11px uppercase with 0.14em tracking.
- Spacing runs on a 4px spine (`--s1…--s10`).
- Motion uses one curve, `cubic-bezier(.16,1,.3,1)`. Reveals only run with JS; content is complete without it.

## Rules
- Tier tags must be honest: water, bench, sim, cad, team, fail.
- Team results are named as team results.
- One accent per view. No glass, gradients behind text, emoji or icon filler.
- Reduced motion turns off the sonar field, autorotation and reveals.
