# fh1m.github.io

Fahim Faisal's personal observatory and working archive. A direct entrance leads to the life story, engineering work or an optional navigable solar system. The record begins with a 2021 web internship, not with the latest robotics stack.

## What's here

- **Observatory** (`/`): a direct personal entrance and optional three.js system. “Find a place” collapses out of the way; Enter opens the matching project, selection closes the index, and Escape closes the index before a project panel. Project/world fragments are bookmarkable and restore their destination when returning from a story. Domain entry frames the planet and its project neighbourhood rather than hiding most moons off-screen. Air, water, land and silicon contain schematic artefacts and source-linked panels. Bunnu is opt-in; sound is separate. The Voyager opening at `/?intro` is optional.
- **Missions**: four real failures you can debug, each with an after-action report (`/missions/*`) and an explorable that reproduces the bug.
- **Notebook** (`/notes`): suggested starting points and URL-shareable filtering across note titles, descriptions, series and repository names. The complete archive remains readable without JavaScript. Continuous long-form reading has a section/source rail. Compact tables fit their content instead of inheriting an artificial minimum width. Authored diagrams and runtime SVG charts with text retain labelled, keyboard-accessible horizontal regions rather than shrinking axis labels to a few pixels on phones; text-free illustrations still fit the viewport. Evidence remains beside its explanation.
- **What I got wrong** (`/lessons`): sixteen lessons learned in NASA's format, each linked to its fix.
- **All the work** (`/everything`): problem-led routes explain the practical relevance and evidence boundaries of camera freshness, visual guidance and hardware control before the complete project and public-repository archive. The repository ledger uses the available page width, separates dates into a desktop column, and stacks cleanly on narrow screens.
- **Life archive** (`/log`): twelve chapters, original photographs, silent archival film excerpts, interactive models, education and public repositories. Early work, transitions and unfinished experiments remain visible.
- **Work and credibility** (`/about`): responsibilities, measured experiments, team achievements, all preserved press/mentions, certificates and publications. Newsroom, institutional and sponsor sources are distinguished.
- **Professional documents**: a two-page technical CV (`/cv`) and one-page résumé (`/resume`), both with centred headers, 10pt print body text and tagged, selectable-text PDFs. Dates stay beside their roles and degrees in normal reading order. The résumé selects concise contributions from the featured roles; the full CV retains the complete role bullets. Visible source URLs lead to campaign records and bounded engineering measurements. Public PDF links use the configured site URL, never the temporary print-server address.

Work and Notebook remain visible in the shared navigation on phones; the one-page résumé is a direct header link. The destination menu retains the timeline, interactive lab, domain pages, lessons and professional documents.

Reduced motion, low-end devices and browsers without WebGL2 get separate sharp entrance and responsive observatory stills, with the same navigation, panels, missions and cat-story controls; three.js never loads. The time machine still changes its readable chapters, while its status explicitly identifies the map as a still rather than claiming a visual year filter. Without JavaScript the entrance keeps ordinary work, timeline, profile and résumé links; reading pages retain their content.

## Stack

- [Astro](https://astro.build) 7, static output, MDX on the unified processor
- three.js for the observatory; plain SVG and canvas for explorables (`src/explore`, `src/benches`)
- Shared type, rhythm, table and media rules live in `src/styles/global.css` and `src/styles/content.css`. `src/lib/rehype-reading.mjs` applies evidence layout to Markdown at build time.
- Manrope headings, IBM Plex Sans reading text, Zed Sans interface labels, IBM Plex Mono code/data, and Tiro Bangla; all self-hosted. Professional documents retain their own print layout.

## Develop

Tests require Chromium and Poppler's `pdfinfo` and `pdftotext` (`poppler` on Arch, `poppler-utils` on Ubuntu). The PDF regression checks page counts, document tagging, public project links, the documented 2.5MB parsing limit, and critical fields and date association in logical and layout-preserving text extraction from the actual served files. These are local compatibility checks, not an ATS score, vendor certification or a guarantee of screening results. No résumé is uploaded to a screening service. [Greenhouse documents why image-only documents, complex columns, text boxes and misplaced contact information can prevent parsing](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse).

```bash
npm ci
npm run dev          # http://localhost:4321
npm run stats        # refresh src/data/github.json from the GitHub API (uses gh auth or GITHUB_TOKEN)
npm run build        # astro build, then both professional-document PDFs
npx playwright install chromium
npm test             # smoke tests against the built site
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: refresh the GitHub stats, install Poppler and Chromium, type-check, build, run the smoke/PDF regressions, then publish to GitHub Pages. It also runs daily so the numbers stay current.

## Rules the content keeps

- Live GitHub aggregates come from the public API at build time. Technical numbers are dated, source-backed measurements, not live telemetry; commit history snapshots come from `scripts/mine-commits.mjs`. API failure preserves the previous timestamped snapshot.
- Credit is explicit: Mongla's board and firmware are Rakibul Islam's; the university-programme vehicles are BRACU Duburi's.
- Duburi leadership is a former role ending August 2026, when Fahim also left BRAC University, per his direct correction. Older team listings do not override that departure date. Historical campaign credits remain dated rather than being rewritten as current membership.
- Media sources are listed in [`public/media/CREDITS.md`](public/media/CREDITS.md).

## Archive maintenance

`src/data/story.ts` holds the life chapters; `facts.ts` holds dated roles, education and publications. `project-context.ts` adds each project's problem, method and explicit validation boundary. Public repository inventory includes archived work and forks, but never private repositories.

Author prose, lists, and tables as ordinary Markdown. Tables with fewer than four columns reflow in the reading lane; dense tables and labelled SVGs can scroll within their own focusable region. For photos, documents or covers use `MediaImage` (or `Fig` in an article), `Gallery` for comparisons, and `ArchiveFilm` for playback. Supply the source, alternative text and context rather than display dimensions: the build reads local image/poster dimensions, and CSS fits them without cropping. Put originals in `public/media` and keep their credit in the source record.

Full photographs, documents and films use the archive window: minimize pauses a film, maximize keeps the same player, and close leaves a Reopen action. Use short field labels where helpful. Keep navigation thumbnails unframed and put evidence where its story discusses it; `heroInline` keeps a notebook thumbnail without repeating the exhibit at the top of its article.

Use `.screens` and `.screen` for editorial pages and their sections, `.pair` when two blocks belong together, and `.pair--cover` for a title and its lead image. The same gutters link navigation, body and footer. `.reader` sets the copy and evidence lanes; use the existing media components instead of positioning captions or sizing individual figures in-page. The observatory uses the shared gaps but reserves its own viewport for the canvas and controls. The CV's print layout is independent of viewport sizing.

The design follows [W3C reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) and [semantic table guidance](https://www.w3.org/WAI/tutorials/tables/). The reading lane uses a character-based measure; the separate evidence lane is for material that needs more room. [Intrinsic dimensions](https://web.dev/articles/optimize-cls#images-without-dimensions) reserve space before images decode. To change typography, reading width or media limits, change the shared tokens in `src/styles/global.css`, not the article.

The supplied controller, DINO and modular perception trees are preserved experiments, not automatically deployment records. `/notes/the-2025-workbench` distinguishes source inspection and isolated numerical probes from hardware validation. `/notes/reading-the-ping360` credits Fahim's four applications separately from modified upstream-based helpers and upstream data; independent firmware remains the development motivation, not a completed release. Archive films are silent, user-started and `preload="none"`. Original assets remain untouched; derivative sources are in the media credits.

`/notes/dhrubotara` separates the historical XFeat/YOLO/IMU interface from a new ORB-assisted CPU replay and a controlled image-translation experiment. The measured image-space results do not claim metric pose or depth. The 4:3 pool preview is a lower-bandwidth inspection copy, not the research input.

`/notes/matra` follows metric-scale recovery and the scene-dependent depth conversion with a keyboard-operable numerical explainer. Both [Dhrubotara](https://github.com/fh1m/dhrubotara) and [Matra](https://github.com/fh1m/matra) are published research repositories; their source links appear beside article introductions and their public metadata enters the normal GitHub inventory. Dhrubotara's historical backend has one recorded publication-only signing-key sanitization; the supplied original remains untouched.

`/notes/happy-little-trees` distinguishes realised label flips from their probability, derives the conditional population-accuracy reference, explains greedy splitting and cost-complexity pruning, and bounds the compiled-C comparison to its tested inputs. The published experiment's plot annotation and README carry the same correction; its seed, data and printed model scores are unchanged.

`/notes/turning-a-camera-into-a-sensor` keeps its animated scale illustration separate from the measured evidence. `FlowRecords.astro` renders all four source records once, as a native table that remains readable without JavaScript and does not scale its labels down with an SVG. The dated diagonal diagnostic is retained, not selected by an error threshold; its unverified path is not graded against the three axial 30cm references. The chapter distinguishes integrated-distance magnitude, direction, reference uncertainty and algebraically derived height consistency from underwater velocity validation.

`/notes/dhara` follows the temporal-unit boundary in the same modular perception snapshot. The public [Dhara repository](https://github.com/fh1m/dhara) preserves the complete odometry/state modules, replays the unchanged velocity assignment on controlled metric poses, and contrasts capture-time and completion-time intervals. Its native-control illustration is arithmetic, not a run of the historical vision pipeline; event labels remain HTML text rather than shrinking inside an SVG. The source modules are byte-preserved, and no hardware, model weights or active Mongla repository is modified.

Mongla's [December pool story](/notes/mongla-water-tests/) separates tested mission-to-thruster control from bench, replay and simulation, and distinguishes the submitted SAUVC pre-qualification film from any competition decision. The dated 19 November accelerator-sharing experiment remains on the architecture and work pages: two 30 Hz detector workers plus 3 Hz XFeat for 15 seconds on one repeated image, not camera throughput, live ROS performance or accuracy. The cautioned B-61 18 ms / 53.9 Hz headlines stay retired. `/notes/the-frame-age-problem` separates kernel-stamp age, call duration, clock propagation and ownership from physical sensor-to-actuator timing.

The observatory's Mongla miniature depicts two camera inputs, compute and a control interface. Its panel names that illustrative scope and leads with a frame from the real December swim. Earlier hull CAD remains labelled design context, not a cover. Bunnu's canopy contains the cat pilot; repeated eye, ear and fin parts share geometry and materials.

The work-led entrance keeps the four-world observatory and returns its foreground vehicle to the existing orbit on entry. The Duburi navigation illustration is based on the supplied single-enclosure, six-thruster photograph; it is not CAD. The 2025 workbench still at the entrance links to the complete story and playable clip. Adaptive rendering does not reduce the drawing buffer below one pixel per CSS pixel. Bunnu's toggle controls both the 3D ship and narration; the poster renderer provides a keyboard-operable cat/story control. The water mission qualifies the archived latency report consistently with the long-form articles.

The 2025 workbench also records two isolated version-7 identity probes using the unchanged Kalman, IoU, feature-bank and assignment definitions on CPU with OpenCV 4.12. Expiration can invalidate returned display indices, and omitted feature rows can assign another track's appearance evidence to the wrong ID. No model weights, camera or vehicle are exercised by those probes; their results are not a historical tracking-accuracy score.

The optional landing cat is now a real keyboard-operable route into Bunnu's stories rather than an inert toggle. Captions have a contrasting, dismissible reading surface and return focus to Story; requested stories stay until dismissed or navigated away from, while automatic mobile captions leave an active work sheet clear. The four-world overview adapts to portrait widths and rotation, and wheel zoom retains that responsive range rather than snapping back to a desktop clamp. Returning from a hidden tab cancels the previous animation-frame request before scheduling its replacement, keeping one renderer loop.

The short technical essays retain their historical protocols and incorporate later corrections: selected-track changes are not automatically identity errors; inlier losses are not absolute counts; batched accelerator throughput is not single-call latency; a ray-traced ranging regression is not a pool measurement; and an unmatched exposure comparison does not isolate the effect of automatic exposure. Their pinned sources, model assumptions and further reading stay beside the results. The workbench includes the nested tracker families and all twelve supplied SuperGlue-labelled previews without claiming an unestablished matching revision.
