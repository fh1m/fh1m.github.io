# Observatory and archive handoff

## Current intent

Continue the approved personal-site redesign; do not restart. The latest request prioritizes mobile quality, UI/UX, visuals and depth across the whole site. Preserve the full documented history, all press/mentions, team achievements, certificates and publications. Use the supplied CV and visually inspected archive without inventing dates, travel, completed degrees or field validation. Mongla repositories and profile snake are out of scope.

## Implemented

- Immediate personal entrance, optional Voyager opening, closed searchable observatory index. Mobile entrance has separated controls and a scrollable reading area on short screens.
- Brighter Plex Sans prose, Manrope headings, selected Oxocarbon controls and native-aspect technical photographs. Existing project miniatures remain schematic pending the approved world rebuild.
- Opt-in Bunnu with local visit/story memory, an accessible story button and source attribution. No idle interruption.
- Full eleven-chapter life archive from 2021 onward, 28 chapter images, five user-started silent film excerpts and lazy interactive benches. Education and job transitions remain explicit.
- All 18 project pages have problem, approach and claim-boundary context. The 2025 workbench note opens archived PID/DINO iterations, including failed captures and incomplete source fragments.
- Work page retains press, achievements, certificates and linked publications alongside responsibilities. Added the old CV's college-club role, sonar/back-end/documentation work and rover calibration tooling; corrected the 2023 newspaper date.
- Conventional two-page CV and one-page résumé, selectable-text PDFs. White paper margins were visually verified after disabling print backgrounds.
- GitHub refresh now uses native `gh api graphql`, public repositories only, including archived work and forks. Successful refresh: 23 public repositories, timestamp 2026-11-18T10:20:40.499Z.

## Evidence already observed

- Astro check: zero errors/warnings, 22 existing diagnostic hints.
- Nine smoke tests passed after the broad redesign, including optional opening, all objects, missions, reduced motion, professional documents and persistent Bunnu story/visit state.
- Full built-site audit: 104 routes including legacy paths; zero console errors, failed requests, broken internal links or unmounted explorables; all 46 observatory objects opened.
- Browser visual inspection at 1440x1000 and 390x844: work hero, immediate entrance, selected-world panel, life chapter and new notebook.
- All five archive video sources actually played and decoded, with autoplay false and preload none.
- PDF page counts: CV two, résumé one; text extraction and rendered first pages inspected.

## Mobile gate in progress

A phone pass found real overflow in long notebook code and the water-contact table. Fixed the grid's intrinsic minimum width and put the table in a labelled, keyboard-focusable horizontal scroll region. Added a consumer-visible regression that also mounts every life-archive bench before checking the phone width.

Latest completed verification:
- `bg_34`: build and ten smoke tests passed.
- `bg_35`: first whole-site phone audit found shared lesson-button, article-table and chapter-navigation overflow. These were repaired in the shared templates rather than per page.
- `bg_36` and `bg_37`: ten smoke tests passed; all 89 nonredirect pages passed width checks at 320, 390 and 768 px, with zero page errors. `bg_37` also ran Astro check (zero errors/warnings, 22 hints), build, and Lighthouse mobile home: performance 81, accessibility 100. Lighthouse report: `/tmp/audit/mobile-home-final.json`.
- Shared article figures now carry intrinsic dimensions, retain native aspect ratios, and open at full size; galleries no longer crop technical captures to 4:3. Manrope headings, Zed Sans prose and stronger brass link underlines are implemented. CV keeps Plex Sans.
- Do not rebuild while a route audit is reading `dist`; an earlier audit was invalidated by a concurrent rebuild, then rerun successfully.
- `/tmp/audit/audit.mjs` is the full functional audit; `/tmp/audit/mobile.mjs` is the responsive-width audit. Both are temporary verification programs, not shipped site files.
- `obsAudit` became detached; do not reuse it. Current owned browser tab/JS handle is `closeReview`, name `whole-site-close-review`, opened successfully at `/about`, 1440x1000.

## Remaining before publication

The user approved a materially broader six-part redesign after a `grilling` interview. Passing tests are only a baseline; do not call the existing visual design complete or publish it. The active todo list now tracks the renewed work. Preserve user files and Git state; no reset, force push, data deletion or co-author trailers. Nothing from this redesign pass has been committed/published yet.

## Source boundaries

The supplied files remain untouched in `/home/fh1m/Pictures/relevent` and `/home/fh1m/Downloads/Resume_fh1m.md`. Web derivatives and provenance are listed in `public/media/CREDITS.md`. Team results are not individual results. Archived participation material is not proof of travel. Mongla has zero dives; Rupsha's documented results are simulation, not field trials. Never publish private implementation details or private repository inventory.

## Latest approved creative direction

Approval: user selected **Proceed** after being shown the six-part whole-site plan.

1. Research a coherent dark palette, vary editorial layouts, clarify type/link roles, reduce excessive gaps, and replace indiscriminate card/corner styling. Black, navy and bottle green were examples, not a restricted palette.
2. Rebuild the world with credible textures/lighting/materials, project objects that match their names, source-backed hardware exhibits and meaningful destinations. The user wants an **openly themed personal world**, not merely subtle references: recognizable ATLA/Iroh, Rick and Morty, Baymax, Bob Ross and other tastes should shape scenes/interactions without another quote wall.
3. Improve the personal entrance, controls, navigation and world-to-readable-page transitions; never add a compulsory cinematic wait.
4. Review every article, project, work section and life chapter for composition, image choice/placement, explanatory visuals, spacing and content depth. Preserve the entire documented archive and credibility sources.
5. Reinspect both actual PDFs for alignment, typography, margins and page breaks; page counts alone are insufficient.
6. Record close desktop/mobile browser inspection of every page and relevant interactive state before publication. Automated overflow checks do not prove visual polish.

The interview is complete; do not restart it or ask the user to choose routine implementation details. Ask again only when a material unresolved preference appears.

## Selected palette — Oxocarbon Dark

The user explicitly rejected the custom ink/deep-water/aubergine/copper mixture. Catppuccin and Nord previews were also rejected as overused. After actual-page previews of Vesper, Kanagawa Dragon, Oxocarbon and Ayu Dark, the user selected **Oxocarbon, preview 3**. Do not reopen this decision or reinstate the rejected custom palette.

`src/data/palette.ts` now supplies canonical neutral charcoal layers, bright prose, pink actions, blue navigation/focus and coordinated domain/data accents. Base serializes the CSS roles; SVG/canvas kits import the same source. Important links use `--action`, replacing the misleading old `--brass` name. Shared navigation, notebook surfaces, project annotations, image controls and world panels use these roles. The Oxocarbon MIT notice is preserved in `public/licenses/oxocarbon.txt`.

Primary guidance: [Oxocarbon style guide](https://github.com/nyoom-engineering/oxocarbon/blob/HEAD/docs/style-guide.md), [base16 palette](https://github.com/nyoom-engineering/base16-oxocarbon), [Carbon color roles](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview), and [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Neutral layers dominate; accent colors are purposeful, not alternating unrelated background blocks. Decorative borders are not a claim of accessible essential-control contrast.

The current palette cutover passed `bg_41`: Astro check zero errors/warnings and 22 existing hints, 90-page build and both PDFs generated, all 12 smoke tests passed, and 89 nonredirect routes at 320/390/768 px passed all 267 width checks with zero errors. Fresh close visual inspection of this selected palette is still required; automated checks do not certify aesthetics.

The work hero now uses the landscape team-work photograph rather than a small portrait beside a large empty area. Professional-document actions are a separate prominent group from contact links; phone actions stack consistently. Measurements/certificates and press get distinct contextual surfaces. The secondary section navigation is sticky and horizontally scrollable on phones.

Actual browser inspection at 1440x1000 and 390x844 confirmed the new composition. A real defect was found by clicking Press: the second sticky bar covered the heading (heading top 90.125 px, navigation bottom 136.7734375 px). Fixed the work-page anchor margin, added a permanent phone regression, rebuilt and ran it: one passed. Fresh browser click now yields heading top 146.125 px, visibly below the navigation. Screenshot: `/tmp/omp-sshots-15d32f6d95bd54ce.webp`.

Notebook composition is now tightened: centered text-only covers/statements, no forced 915 px stage or 22vh/20vh reading gaps, bounded native-aspect images, and a no-JavaScript stage fallback. The permanent fallback regression passed in the full suite.

A real browser journey exposed an unusable return from Work to the world: Astro ClientRouter reused scripts while the world expected a fresh document. ClientRouter and all `astro:page-load` consumers were removed in favor of native document initialization and short native view transitions. The permanent enter → Work → return → Water → Mongla journey passed in the full 12-test run. A fresh normal-WebGL close journey remains part of the visual gate.

Selected-palette close browser proof: phone Work and notebook covers inspected; normal-WebGL enter → Work → return → Water → Mongla journey completed. A click attempted during the 180 ms native transition was refused; fresh state showed the Work page with no remaining animations, then the return journey succeeded. The old unusable-return defect did not recur.

Phone inspection found companion captions overlapping the entrance's Voyager link, and opacity-only hidden mission panels exposing controls. Captions/story actions now wait for exploration, the welcome is entry-driven rather than delayed, and inactive panels use visibility as well as opacity. New regression failed against the prior build, then the full suite passed: `bg_45`, 13 tests, plus all 267 width checks with zero errors. The previous companion reload test was migrated to enter the world before requesting another story.

Six attributed Solar System Scope texture derivatives are prepared under `public/media/space/` (Saturn, Earth, Mars, Sun, Milky Way and rings; about 836 KiB total). Sources explicitly license CC BY 4.0 and disclose enhanced saturation/fictional gap filling. They are not yet wired into the engine; credit the adaptations when doing so.

## Media and notebook index pass

Project, notebook cover and life-archive images now retain intrinsic dimensions and open at full resolution with visible inspection hints and source-record links. Technical work-list thumbnails use contain, not crop; entries without images no longer render blank tiles. The notebook index no longer hides images on phones or omits chart covers, and its series headers sit above an editorial two-column list instead of leaving a long empty sidebar. All series accents come from the canonical Oxocarbon source.

Campaign photos now precede participation documents; certificates remain visible and full-resolution links remain available. CAD, simulation, bench output and later replay are explicitly distinguished. Removed the unsupported project tagline claiming three trips to Irvine; archive participation does not prove travel.

Actual desktop measurement found an inactive 560 px image reserving space beside a 229 px active item. Inactive stages now contribute zero height and are hidden from focus/accessibility navigation. Fresh browser measurement: parent/active height 229 px, inactive height zero; scrolling to the next beat displays the controller capture. Phone and no-JavaScript layouts show every stage normally; fresh no-JS values were opacity 1, visibility visible for all three stages.

`bg_47`: check zero errors/warnings, 22 existing hints; build and both PDFs; 13 interaction tests; 267 width checks; full 104-route audit with no errors, failed requests, bad internal links or dead explorables, and all 46 home objects opened. After the final evidence-label refinement, `bg_48` check/build and two targeted archive/document tests passed. Browser reload confirmed “CAD render”, “Recorded footage, replayed” and “Bench experiment” labels.

Full-size inspection was actually clicked: the Four LEDs chart opened in a new image tab at its native 1600x582, then that tab was closed. Close screenshots include phone Duburi cover, phone/desktop notebook index and photo-first campaign media. This is not the final all-page close visual record.

## Whole-site palette/control pass

Remaining domain, mission, lesson, directory, source-code, video and navigation styles now use the selected Oxocarbon roles. Pink actions, blue navigation/focus, bright reading text and neutral layers are consistent; source photographs, planetary imagery and GitHub's own data colors retain their own meaning. Index controls have 44 px-class targets and explicit focus rings. The full-work entrance now leads with the complete archive rather than a last-year contribution count; repository dates and snapshot provenance remain.

Mission context sidebars stay below the fixed header and scroll internally when taller than the usable viewport. Domain-cover and report images also open at full resolution. The phone visual pass caught SVG labels rendered at 6.36 px. The drawings now keep readable scale inside a labelled keyboard-scrollable region; measured labels are 15.3 px while document width remains 390 px. Removed decorative line-drawing delay, retaining the explanatory queue/nozzle/needle/status animations and reduced-motion support.

The new phone-diagram regression failed against the prior build. Its first rebuilt run exposed a genuine grid minimum-size problem: the report expanded to 648 px inside a 349 px track. Fixed grid/item minimums, then `bg_52` passed the build, all 14 interaction tests and all 267 responsive-width checks with no errors. The latest Astro check (`bg_51`, before that CSS-only fix) had zero errors/warnings and 22 existing hints. Actual phone diagram and full-work screenshots were inspected after rebuilding.

Latest user feedback changes the order: finish continuous editorial reading, tighter type/spacing/width, source-backed depth in **every** article/project and visually curated thumbnails before the 3D rebuild. Do not use unfinished Mongla CAD as any cover or preview. Its technical inspection may remain inside the detailed work. The immediate preview is now a crop of later detector replay over Mirpur pool footage, explicitly not a Mongla in-water trial.

LSP references for `Body`, `World`, `start`, `planetMaterial` and `sunMaterial` were attempted: no language server is available. Fallback source search found the material callers only in `space/engine.ts`, engine initialization in `pages/index.astro`, and the World interface consumer in `game/poster.ts`. All existing source originals and Git state remain preserved. Renewed PDF visual review and the final every-page desktop/mobile close-inspection/publication gate remain outstanding. Nothing from this redesign pass is published.

## Continuous reading cutover — current priority

Removed `rehype-scenes.mjs` and its scene/sticky-stage observer. `rehype-reading.mjs` preserves source order and only wraps wide diagrams/tables in accessible horizontal regions. Notes now use continuous prose with full-width evidence, compact headings and canonical footer colors. Shared title scale, section gaps, gutters and page width are tighter; Work, project and life-archive templates received corresponding changes. Old scene-height proof above describes the superseded presentation, not the current architecture.

`bg_53`: Astro check zero errors/warnings and 22 existing hints; 90-page build and both PDFs; all 14 interaction tests; 267 width checks across 89 routes, zero failures/errors. Actual 1440×1000 Four LEDs and 390×844 Mongla project screenshots inspected. The former exposed a title/prose alignment mismatch; aligned text-only covers with the reading column and honored every author's explicit `.wide` figure marker. These final two CSS changes still need rebuilt visual verification. The Mongla phone cover correctly shows labelled perception footage, not CAD. All-page close inspection remains outstanding.

Content depth has not yet been completed. First source review is Four LEDs: public model and v2 Python code read. Its “never settled” is an eight-second simulation criterion, not an experimental claim about people. The requested 15 Hz detector interval is rounded to six 10 ms steps (16.67 Hz). Explain both rather than repeating the old shorthand. `/#delay` needs a real destination. Continue with substantive implementation/theory/limitations/further-reading additions throughout the archive, without inventing personal experiences or treating word counts as completion.

## 20 December · release candidate

The current user-approved release adds `/notes/mongla-water-tests/`, the playable 44.13 s submission film, and public commit-linked evidence from Mongla and Compasless (Hengla, Bondor, power and ESC work). Replace, do not reuse, the earlier zero-dives status: 14 December was hand-driven, 15 December first untethered missions, 18 December five completed film-route runs. Qualification and visual/position control in water are not claimed. Project repos are read-only; only the site and the profile README may be published. Skip profile CI so the snake is not regenerated by the edit.

The domain record on upstream `main` was fast-forwarded. The current preview is `http://127.0.0.1:4324/`. Observed desktop and 390 px video/layout; decoded 1280×720 at 44.13 s, no overflow. Checked 320 px short home link, 390 px Water panel/ledger, desktop work index and NASA Voyager on actual WebGL. All story source URLs returned HTTP 200. Final print inspection showed a tagged one-page résumé and two-page CV, each with published milestone and latency links. Earlier checks failed for the missing résumé latency link, then an overflow onto page two; the third gate is running as `bg_24` on the corrected build. Do not deploy on a third failure. Old OMP PIDs no longer exist; both other OMP processes observed are children of this session, not duplicates.

Released: site `928c9ad7bd90ca27dc51661c8584652fe9e73ef4`, Pages run `50653676141` succeeded. Third local gate passed Astro check/build, all 26 tests, and 285 rendered viewport checks (95 routes × 1440/390/320) with 300 internal paths and no failures. Live navigation, phone decoding, desktop layout and PDF responses verified. Profile commit `7cabf513d50f1ecb4a32f60dc545eab7bee7e30b` is public; `output` remained `e97213be76df362172a59ff2a7b73a78b9565cd7`. The live story is open in `portfolio-release-review`. No duplicate OMP process was terminated. Pause for Fahim’s review; broader archive/model items remain open rather than being silently marked done.

## Site-wide formatting follow-up

User approved a site-only publication after verification. Shared tokens and content layout now own reading alignment, typography, evidence tables, captions and viewport-bounded media; `MediaImage` and `ArchiveFilm` derive geometry from local files/posters. Contemporary portfolio photos and credits remain intact; old CAD is labelled in the historical story, not the Mongla cover. Earlier local run: 440 browser checks across 95 pages and 15 redirect aliases at four widths, followed by a clean 27-test run. Those results precede the final interactive plot/frame caps and responsive native bar comparisons, so they are a baseline, not release authorization. Current preview `127.0.0.1:4339`; final candidate must be built and checked after the final code changes, visually sampled at full size, fast-forward pushed to site `main`, and confirmed live. No project repo or profile update in this formatting pass.

Formatting release `93b6030c0a36eed9bfe1f6da13df85da756dc5a0` pushed fast-forward to site `main`; Pages run `50660267091` started. Final build and typecheck passed; 440 route/redirect checks at four widths with zero findings and five focused tests passed on the exact candidate. Previous full 27-test run passed with the runtime media caps before native bar reflow. Visually inspected screenshots of each page family, the phone native bar chart and gallery with images decoded, short-window 1280×720 video playback, the portrait player, the active observatory photo and all three printed PDF pages. Release remains unverified until CI finishes and the live browser sees the new layout.

Pages run `50660267091` succeeded (including all 27 regressions). Production browser confirmed the new table/reading alignment at 1568 px, the reflowed bar comparisons, and the SAUVC film decoding 1280×720 for 44.13 s at 390 px without page overflow. Left the deployed story open in `portfolio-release-review`. The formatting release is complete; the earlier content, archive and 3D redesign tasks are separate and remain open.

## Whole-site composition follow-up

`f230de3456be9fba735ed4eb5cef272d8c969af7` is live on fh1m.me (Pages run `50663013361`). Editorial frames, sections, splits and media/caption spacing now share rules; the entrance and the observatory panels no longer position adjacent content independently. Final Astro check/build, 28 regressions, and 550 route/viewport checks passed. Browser inspection covered the route families, animated and still observatory, printed documents, and live phone playback and desktop press/article navigation. Live story left open in `portfolio-release-review`. Profile and project repositories were not changed. Pause for Fahim’s review.

Desktop media revision `5f4a49f` is live (Pages run `50665278708`). Restored working archive titlebars; removed the duplicate Mongla article cover and relocated duplicate timeline images to their existing chapters. Reviewed 95 desktop openings and 64 scrolled captures; checked 252 window instances, live film playback and focus restoration. All 29 regressions passed. The live film is open in `portfolio-desktop-preview`. Phone redesign remains on hold per the user's latest direction.

Desktop stability revision `24a0cb5` is live (Pages run `50667605873`). The static Mongla entrance no longer loads Three.js before entry; the streamed layout and both map renderers were checked in Chromium. Shared window controls follow container width. Desktop sweep covered 95 routes and 252 windows; all 29 regressions passed locally and in CI. Live homepage open in `portfolio-stability`; phone redesign remains on hold.

SAUVC media correction committed locally as `4f19062` (not pushed). The cached master is byte-identical to the public Mongla project encode; its stereo AAC was copied unchanged onto the existing portfolio video. Fresh underwater still is from 27.4 s. Astro build plus both film regressions passed; Chromium displayed the new poster and decoded audio at volume 1 with the player unmuted. Remaining: make the solar system visible on the homepage without restoring the flicker, then organize first-visit routes and verify before publication.

Arrival and navigation release `aa8a1dc` is live (Pages run `50749884420`). Restored the labelled map on first paint, grouped the site index and added direct archive and press routes. All 29 regressions passed in CI; 24 first-visit links and anchors resolved, and the live SAUVC player decoded the original soundtrack unmuted. Desktop-led review complete; phone compatibility was checked without starting the deferred phone redesign.
