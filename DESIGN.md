# DESIGN.md: what this site is, and what it must never do

Read before touching any page. Every rule below comes from research (sources at the end),
and most of the "never" list is a mistake this site has already made once.

## The brief

An engineer from Dhaka telling his story to a mixed room: robotics people, serious people,
friends. The subject is machines that have to work alone in water, on land, in the air and
on small silicon, and the record of getting them wrong and fixing them. The proof is real:
photos of real vehicles, real commits, real measurements. The voice is Sagan's perspective,
Hotz's bluntness, Karpathy's "here is how it actually works", Rick's wit. Structure is
Donda/Rubin reduction: one thing at a time, nothing extra.

## Arrival redesign in progress

The research run at `personal-observatory-design-cf152e` passed its finish gate. Its
recommendation is a personally authored observatory with direct routes to work and the
résumé, rather than making the spatial experience the only navigation.

The local entrance selects a stable per-tab subject from Duburi, AERD, E-Bhapa,
the Den and a personal timeline, avoiding an immediate repeat where storage is
available. Each links to its own story; the non-WebGL fallback uses its corresponding
archive image. The personal entry uses the real portrait instead of enlarging a
schematic tea-house model. This is not release approval: desktop inspection shows the existing E-Bhapa,
rocket and Den models remain simplified and need material, geometry and composition work.
The Bourdain illustration and the broader navigation, page and mobile passes are not done.
The companion is visible when enabled; its caption reserves a measured gap above the
world controls and moves clear of an open world/object panel. When the index is open,
the companion and caption temporarily recede and return when it closes. Desktop and
390 px checks covered the water-panel state, rail clearance and companion controls;
full route and viewport review remains outstanding.
The world rail pairs Air, Water, Land, Silicon and the overview with distinct labelled
line glyphs and centred text.
Shared prose uses IBM Plex Sans while interface labels retain Zed Sans and headings
retain Manrope. Desktop checks covered the work and experience introductions; the
remaining routes and states still require visual review.
Technical articles now use a centred 48rem reading measure and IBM Plex Sans for
body copy, while evidence can still use the wider column. Shared image figures use
an archive-style title bar with a working link to the original and bounded height.
The frame-age article and one archival figure were inspected on desktop; the latter
was also checked at 390 px. This is not an audit of all page types or media.
The E-Bhapa photo comparison uses the same archive-frame language while retaining
individual original-image links. It was inspected at desktop and 390 px; other
galleries and nested states still need the whole-site pass.
The shared menu groups its existing destinations into exploration, work by
environment, and other pages, with larger proportional link text. Its desktop
appearance and Escape-to-close behaviour were checked; this does not complete
the navigation or discovery redesign.
The Voyager destination now loads NASA/Michael D. Carbajal's attributed spacecraft
model on demand, retaining the original symbol if loading fails. Its closer desktop
camera framing, source link and return to Earth were inspected. A blocked model
request left the panel usable, and a subsequent visit loaded the model. The other
models remain schematic.
The team's [Duburi 4.5 page](https://bracuduburi.com/auv/4.5) embeds an
[Adnan5haikh model](https://sketchfab.com/3d-models/duburi-45-61f4f58dea8f48aba13a58517ff780aa).
Sketchfab lists 2.2 million triangles and does not expose a download or reuse
license on the model page. It is a useful reference, not an asset cleared for
import into this site; realistic integration still needs rights and a suitable
performance strategy.

## Earlier research gate: rejected visual directions

The user rejected the static A/B/C compositions and both generated cinematic environment images as AI-slop, generic, text-heavy and lacking human touch. None is approved art direction, evidence of real equipment, or a release asset. Do not reuse them as backgrounds, posters, texture sources or rendering targets. The subsequent research and the local implementation in progress are recorded above.

The earlier seven-reference survey below is an initial survey, not an in-depth audit. A successful build, an animation firing, more texture pixels or a polished generated image does not settle visual quality. The next proposal needs observed reference details and recognisable material from Fahim's own archive. Do not ask the user to choose between more superficially different template layouts.

### Anti-slop research: evidence and limits

- [HumanSignal, “Measuring AI house style across 10 frontier and open models,” 6 October 2026](https://humansignal.com/blog/ai-has-a-house-style-we-measured-it-across-10-labs/): reports 100 generated sites from ten briefs and ten models, with 4,500 pairwise votes by 29 annotators. Its observed convergence includes Inter in 47% of type systems, gradients in 91% of sites and shadowed cards in 88%. This is a vendor-run study of a particular reference-free task setup, not a universal design detector. The frequency of a treatment among generated sites does not establish that a site using that treatment is generated or bad.
- [Ralabs, “How to Tell if an Interface was Actually Designed,” 1 October 2026](https://ralabs.org/blog/ai-design-slop-how-to-review-ai-generated-interfaces/): practitioner review guidance, not a controlled study. Its useful questions concern the primary task, product-specific decisions, non-demo states and accountable review. Apply the substitution test: would the composition and copy still work unchanged after replacing Fahim's name with another person's? If yes, it has not established his identity.
- [Anthropic's frontend-aesthetics cookbook, 21 October 2025](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics): a primary source describing a model's tendency toward generic output and a prompt-based intervention. Its font exclusions and suggestions for gradients, geometric backgrounds and staggered reveals are not evidence that those choices suit this site. Replacing Inter with another fashionable face, or adding atmosphere and motion by instruction, can simply create another house style.

Working consequence: do not solve interchangeability by banning a CSS primitive or adding more effects. Require a subject-specific reason, a visible hierarchy and an inspected interaction. The user's references may deliberately use cards, uppercase labels, gradients or repetition; context and execution decide whether they work.

### Initial diagnosis, before the detailed audit

Teenage Engineering's [EP/BC–1 store page](https://teenage.engineering/store/bc-1), inspected at 1440 × 960, uses a real front-on product image as its main left-hand object and an unusually matter-of-fact right column: the exact product name, availability, a concrete explanation and a dense feature list. The typography is restrained; the product itself provides the character. “Explore” and the user guide continue into different levels of detail. Below, accessories are presented as recognisable objects at consistent scale, rather than as decorative icons. The public store is an appropriate place for that repeated grid; it is not a reason to turn every personal story into the same tile.

Current-site failures visible in the browser: the wide, distant planetary overview resembles a generic astronomy demo; story labels are hidden on arrival; much of the directory is visually uniform; the new problem-led section still consists of three equal text columns without characteristic artefacts. The underlying source links and honest evidence boundaries are useful, but do not constitute an authored visual system. Generated workshop/probe scenes made this worse by substituting invented equipment and generic space imagery for the supplied life archive.

### Preservation constraint

The user requires the inspection/taste-gathering to finish before new design work, and explicitly rejects throwing everything away. Retain the source-backed stories, original photographs and films, complete work/archive routes, press and achievements, professional PDFs, functioning explainers, missions, world/project deep links, reduced-motion fallback and keyboard access. Preserve the useful search/navigation work as functionality; its current presentation is not an approved visual direction. The review must distinguish an existing strength from a surface that needs refinement. This section records research, not approval of a replacement design.

### Detailed reference observations

Browser captures are kept privately in `../research/reference-audit-2026-11-26/`, outside the publication repository. They include loading and intermediate states as well as settled views; a filename alone is not proof that an interaction succeeded. The verified GPS drag and time-slider captures, for example, are distinct from an earlier unsuccessful pointer attempt. Do not present captured videos or animated thumbnails as live widgets.

#### Teenage Engineering: specificity comes from the object

- Inspected the BC–1 campaign, its store detail, the progression into physical feature views and accessories, and the campaign at 390px. The campaign uses large, oblique, tightly cropped views of the same device, then hands operating it, then its controls and connections. Those views explain one object instead of decorating separate feature cards.
- Red seven-segment displays and small technical labels belong to that object's operating language. Numbered track/index/time displays are not arbitrary numbered marketing sections. The imagery carries the craft; restrained text can remain restrained because the subject is concrete.
- The white store detail is denser and more conventional than the black campaign. It gives the exact product, availability, actual capabilities and separate routes to exploration and the user guide. One brand can support different task-specific compositions without making every section look identical.
- Phone composition preserves the device silhouette and changes the image arrangement. It does not merely shrink the desktop's full strip of lifestyle photographs.
- Do not copy its proprietary device, Japanese labels or product identity. Do not assume its graphic text is an accessibility model: the campaign has substantial text inside SVG/image artwork rather than ordinary heading elements. Our actual hardware, source screenshots and semantic text must do the corresponding work.

#### Basement: the environment belongs to the author

- The desktop entrance is an authored basement: stairs, a person, a dog, an arcade machine, screens and physical signage. Its relevance starts with the studio's own name. A generic spaceship or workroom does not acquire that relevance by being expensive-looking.
- Inspected the Vercel Ship case beyond the homepage. Client, year, scope and outgoing project link form persistent context beside a large, varied media surface. Event photography, posters, screen work and motion graphics repeat the project's actual identity across different formats.
- At 390px the case reorders into metadata, a main media item and readable narrative. The narrow desktop context rail is not a suitable template for our much longer technical explanations.
- Exercised HUMAN/MACHINE: it navigates to an explicit text mirror at `/ai/home`, with plain routes and a return to the human site. This is a real alternative representation, not a novelty toggle that merely changes decoration.
- Inspected the lab mirror and the public Bunker implementation. Its source uses an authored GLB, deliberate camera position, material treatment, fog, particles and post-processing. The live Bunker capture did not render successfully in this inspection environment; source inspection is not a claim to have visually verified that scene.
- Initial phone/large-scene captures were blank while the reading/navigation chrome was present. Do not copy a loading dependency that withholds meaningful content. Also do not copy agency client logos, promotional language or the basement itself as substitutes for Fahim's identity.

#### United Carriers: the scene explains the service

- Inspected the loaded globe entrance, the transition into evidence, the services interior, real port footage and the 390px menu. The globe is cropped large enough to feel spatial; route arcs and named locations correspond to an actual logistics business rather than generic space decoration.
- The opening makes one comprehensible promise, then supplies explicit service/contact actions. The services page names the operational tools and explains their practical functions before listing the service range. Non-specialists do not have to infer the value from a technology list.
- Heavy geometric headings, quiet supporting copy, small operational labels and photographic/graphic media have distinct jobs. Strong light/dark section contrast creates hierarchy; a pile of unrelated dark background hues is not the same effect.
- The source combines real footage and rendered graphics. “Real” does not mean everything must be a fully interactive model. Conversely, a frame from a film is not evidence of a working 3D interaction.
- Do not borrow its vertical scroll choreography: the user explicitly rejected that homepage pattern. Animated proof counters were observed mid-count, so their intermediate numerals must not be quoted as finished statistics. Engineering measurements on our site should remain stable, dated and sourced.
- The phone cookie overlay covers significant hero content, and the open menu competes with it. That is an observed usability cost, not a pattern to adopt. Keep important actions available rather than stacking overlays over them.

#### Ciechanowski: depth is built through understanding

- Inspected the GPS article from its introduction through simple positioning, time of flight and the annotated further-reading/final sections. Successfully dragged the yellow figure and moved the time slider; the model, clock, distance/time bar and explanatory prose visibly describe the same changing quantity.
- The small coloured words in the prose name the same objects and variables in the diagrams. Colour is an explanatory reference, not a cosmetic label applied to every section.
- The article develops an argument progressively. A wristwatch and a time bar make an abstract quantity tangible; one controlled change makes the implication visible before more theory is introduced. A screenshot of a chart without this reasoning is not equivalent depth.
- The figures are deliberately illustrated rather than photorealistic. Their geometry, shadows, consistent view and causal response give them credibility. The personal authorial commentary and explanations of why a book/interview is worth reading matter as much as the bibliography.
- At 390px the prose remains readable and the paired views retain their relationship. Do not copy implementation limitations: the inspected slider is made of non-native divs without slider semantics, and article subsections use repeated H1s. Retain our native keyboard-operable inputs and proper document hierarchy.

#### Httpster and linked work: a catalogue is a research route

- Inspected the desktop/phone gallery, the expanded phone navigation and the explicit Unusual Navigation filter route. A named active filter and a clear removal control explain the current collection; the catalogue itself is not a ready-made visual system for a personal archive.
- Followed Making Software into its public screen chapter. The exploded drawings identify real layers and mechanisms; book-like figure labels, marginal navigation and technical illustration form a coherent publication. The subject explains the visual language. Fake paper wear, arbitrary blueprint lines or a typeface swap would not reproduce that relationship.
- Followed the current Nate Gagnon homepage: a specific role/place/personal introduction, an authored monogram object and a small actual-project list establish identity before any extensive explanation. Its current page should not be assumed to reproduce the historical navigation shown in a catalogue thumbnail.
- Do not infer quality from an “unusual navigation” tag. A visitor still needs clear routes, context and a way back. Do not copy another author's drawings or confuse a visual reference with an authority for our technical claims.

#### Design Spells: inspect the trigger and the consequence

- Inspected the Notion Calendar detail and the Transition collection on desktop/phone. Preserved the public 15.9-second silent recording for frame review. It is a recording, not a live calendar embedded in the gallery.
- The sequence keeps a recognisable interface while moving from Reveal through feature-specific views to Get started. The small illustrated character is secondary to a useful release explanation; it does not replace the product or interrupt an unrelated task.
- Tags are meaningful discovery routes with shareable URLs. The gallery's repeated previews suit a catalogue; importing every treatment into the portfolio would destroy coherence.
- Apply the review question to future details: what triggers this, what changes, how does someone leave, and what remains usable without it? Do not copy the calendar's character, release-announcement context or its floating navigation shell.

#### Stack Sorted and linked work: selection is not a design system

- Exercised its phone category picker, selected Interactive Elements and inspected the resulting desktop/phone views. The active category is visually unmistakable, reflected in the route and exposed through selected state. The desktop category rail becomes a touch-oriented bottom control.
- Inspected preview implementation: the sampled items are WebP imagery, with links out to actual sites/source examples. They are not drop-in, licensed, functioning components merely because a catalogue displays them.
- Followed Dogstudio to its rendered entrance and project list. One large, authored dog remains the visual anchor as its scale/position changes through the work. Its relationship to the studio's identity explains the choice; fine materials, lighting and composition are not interchangeable with a stock cinematic animal image.
- Do not borrow the dog, colour treatment or provocative agency slogan. Its loading screen and cookie overlay also expose costs. A personal world can have character without making a visitor wait or hiding the engineering archive.

### Additional research on detection and motion

- [Adrian Krebs, “Scoring Show HN submissions for AI design patterns,” 20 April 2026](https://www.adriankrebs.ch/blog/design-slop/): original account of deterministic CSS/DOM checks over 1,590 submissions. The patterns were assembled from practitioner observations; the author acknowledges false positives. This is not a labelled authorship study or a validated visual-quality score. Our own user rejected designs that could evade several of its checks. Passing a detector is not an acceptance criterion.
- [Nielsen Norman Group, “The Role of Animation and Motion in UX,” 12 January 2020](https://www.nngroup.com/articles/animation-purpose-ux/): distinguishes feedback, state change, spatial metaphors and signifiers from attention hijacking. Zoom can communicate movement through a hierarchy, but cannot replace visible, unbranded navigation. For this brief, atmosphere and personal delight are legitimate goals too; they must not obscure the reading task, block immediate actions or become a compulsory tour.

The common failure is substituting a surface treatment for a decision: a generic space render for a personal world, a typeface change for hierarchy, three equal columns for an explanation of value, or motion for a navigable relationship. The next design must be grounded in the existing archive and its working structure, with a documented reason for each retained or changed part. A new design proposal has not yet been approved.

### Current-site and archive visual baseline

The private evidence lives in `../research/archive-audit-2026-11-26/`. This is a design baseline, not a completed release audit. The browser review covered 19 reading/directory/document routes spanning the template families, 13 phone entrances including the homepage, middle/end views of seven long pages, all four world views, all 18 project-model views, the four stations, Earth, Voyager, the personal star and the lesson belt. The time machine was exercised with native keyboard input from 2021 back to Now.

- **Resolution is genuinely being discarded.** In the inspected 1440 × 960 browser viewport at device pixel ratio 1, the scene's CSS bounds were x=0, y=0, width=1440, height=960, but its drawing buffer was 864 × 576: an effective pixel ratio of 0.6. `src/space/engine.ts` permits that adaptive floor. Higher-resolution texture files alone cannot repair an image subsequently rendered this small.
- **Modelling is a separate weakness.** The close views reveal primitive silhouettes, broad uniform materials, empty coloured screen faces and little characteristic hardware detail. The real E-Bhapa photograph is substantially more identifiable than its schematic. A disclaimer correctly separates symbols from actual hardware, but does not make those symbols visually accomplished.
- **The first view hides the reason to explore.** Story labels are absent on arrival and the distant map occupies much of the composition without showing actual work. After entry, tiny labels, a long index and uniform right-hand panels do most of the navigation. A visitor has to learn the metaphor before encountering much of the evidence.
- **Useful personal interactions already exist.** The year slider changes dated first-person history and filters the world. The lesson belt connects wrong assumptions to corrections. The Bangla names, early editor captures, team-film excerpts and candid photographs are distinctive. Preserve these relationships; the bare portal disc and repeated text panels are presentation weaknesses, not reasons to delete the history.
- **Companion state is inconsistent.** The scene still renders Bunnu's ship when the control says “Bunnu · cat: off”; source inspection confirms the toggle changes narration without controlling the ship's visibility. The ship also intrudes into several close model views. Its visual and narrative state must agree.
- **Discovery works better than its presentation.** Notebook search, direct résumé links and complete archive routes are useful and remain. The new Work introduction, however, stacks three text explanations before the projects on a phone. The directory, Notebook and lesson index still depend heavily on repeated rules, small headings and similar text blocks.
- **Not everything needs replacement.** The contributions page begins with a recognisable team work-area photograph. The timeline preserves ordinary life alongside the work. The frame-age and Dhrubotara articles already distinguish observation boundaries, controlled experiments and original recordings; tables, source rails and keyboard-operable explainers are sound foundations. The white professional-document treatment is deliberately different from the dark site.
- **The Mongla typography reference is already the same family pairing.** The inspected live reference uses Manrope headings and Zed Sans body text. Therefore a family-name swap is not an explanation for the portfolio's weak hierarchy. Composition, weight, readable size, link emphasis, line measure and the balance of prose with actual artefacts require attention.
- **One credibility defect remains in a mission caption.** `src/pages/missions/[zone].astro` describes the archived latency screenshot as “Measured on live hardware, both cameras: the verdict is the one you want.” The long-form articles qualify that report and cite later benchmark/timestamp cautions. The mission's unqualified endorsement must be corrected before publication; do not copy the old photon-latency headline from the live Mongla reference.

The visual inventory includes 54 root-level supplied images and 97 additional media files across the nested archive, including the 12 perception previews. Contact sheets preserve filenames and proportions; originals are untouched. The remaining mapping dashboard was also inspected at full size. The six supplied film/test recordings were viewed as frame sequences: the early team introduction, two dataset/workbench extracts, the engine test, the pool heading clip and the reference-camera recording.

Selection consequences:

- The team around a laptop, poolside deployment, early vision work and static engine-test footage carry identifiable people, equipment and circumstances. These are stronger personal material than invented machinery or generic cinematic environments.
- A detector overlay, a rendered hull, a simulation, a participation certificate and a physical test are different evidence types. Keep their captions and contexts distinct. A board showing navigation numbers is not independent proof of metric navigation.
- The two supplied files named as ChatGPT images are design studies, not photographs of completed equipment. Do not promote them into documentary evidence or use them to override the rejected generated direction.
- Bundled upstream demo frames, research papers and dependencies are not Fahim's authored work. A supplied report explicitly marked confidential stays private unless its publication is separately authorised. No confidential report pages or specifications are proposed as public imagery.
- The archived RocketPy entry point is useful source context, but its exported simulation CSV alone does not verify a comparison with a measured flight. Do not turn the existence of a plot into a new validation claim.

### Reusable model feasibility

The official [NASA Voyager Probe (B)](https://science.nasa.gov/3d-resources/voyager-probe-b/) viewer was loaded, rotated and zoomed, rather than judged from a thumbnail. NASA credits NASA/Michael D. Carbajal and lists a 1.64 MB GLB. Its dish supports, instruments and long truss provide substantially more characteristic geometry than the current rod-and-cone symbol. The default fit makes the spacecraft small because of the long boom; importing it without choosing a useful inspection camera would repeat a composition problem.

NASA's [3D resource hub](https://science.nasa.gov/3d-resources/) permits downloading and use subject to its [media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/): acknowledge the source, respect separately identified third-party rights and do not imply endorsement. This is a feasible candidate for the existing Voyager story, not a claim that it has been integrated or that NASA hardware belongs in Fahim's proof of work.

### Agreed coherent evolution — work-led universe

This is an evolution of the existing observatory and fieldbook, not a replacement room, invented spacecraft scene or reset of the archive.

1. **Retain the structure and useful behaviour.** Keep the four worlds, project and lesson identities, time machine, personal references, existing URLs, complete archives, press/papers, professional PDFs and working explainers. Keep Work primary and the résumé immediately available. Preserve the chosen palette and deliberate type roles; improve their execution rather than starting another unrelated theme.
2. **Rebuild visual quality where the baseline is weak.** Correct the low-resolution rendering policy; improve lighting, material response, characteristic silhouettes and inspection cameras. Use properly attributed detailed assets for subjects they actually depict, such as Voyager—not as substitutes for Fahim's machines. Make representative navigation models explicit where no faithful model exists. Ordinary navigation must not depend on a large asset loading.
3. **Make the stories visible before teaching the metaphor.** Keep a full-viewport, non-scrolling entrance and understandable inward navigation. The user selected the work-led opening: a close, recognisable work artefact and actual archival media within the universe, with the full solar map one action away. The four worlds remain. No compulsory tour, hidden-only discovery, text-heavy hero or generic space illustration presented as personal work.
4. **Carry actual material into the reading system.** Use characteristic photographs, recordings, mechanisms and evidence at useful scale. Vary case composition without changing navigation conventions. Shorten the path from the Work page to an inspectable result; retain the complete directory. Keep Notebook search and reading guides, but give important investigations more identity than another uniform text row. Preserve the timeline's personal history and make its dated media useful in the time machine.
5. **Deepen substance without manufacturing a life.** Explain the problem and practical benefit, the contribution, mechanism, decisions and evidence boundary in plain first-person language, with technical detail and motivated further reading available. Continue the remaining source/code inspection and research-repository curation separately; the visual baseline does not certify every archived algorithm or author a missing anecdote. Do not narrow the archive to a few recent cases.
6. **Make the humour belong to interactions.** Keep grumpy Rick clear of the name with an attributed short show quote. Keep Bunnu recognisably feline and genuinely optional, with matching visual/narrative state. Use existing personal history and useful discoveries for commentary rather than building a quote wall or an intrusive automated tour.
7. **Require a working browser review, then a complete release gate.** Review the actual revised entrance, a project and a long-form article together before propagating the visual system. No generated moodboards as proof. Then inspect the resulting whole site on desktop/phone, exercise native history, keyboard, reduced-motion and no-JS paths, check both PDFs, resolve the known viewport/walkthrough regressions and stale mission caption, and verify the published release. Current research captures and partial test passes do not satisfy that final gate.

### November 2026 refinement

The entrance is evidence-first: “See engineering work” is the primary action and opens the complete work archive; the observatory is secondary, with direct links to the timeline and one-page résumé. The hero keeps only a two-line engineering statement. Rick's brief, dismissible arrival bubble carries the attributed show quote, competition context and a linked bench result; it closes on observatory entry. Rick sits clear of the name. The observatory is a navigational exhibit, not a qualification; actual hardware, CAD and recorded output belong in the project/story pages. The Notebook offers a short camera-latency and visual-navigation reading guide before the unchanged long-form archive.

The entrance universe stays edge-to-edge behind the introduction. Keep the canvas and reduced-motion poster at viewport bounds; use a continuous dark scrim for readability, not a translated scene that exposes a flat background strip. Object hover tips remain hidden until entering the observatory.

Oxocarbon Dark is the selected palette: neutral charcoal layers, bright neutral prose, pink primary actions and blue navigation/focus. Domain and data colors come from the same established family, not unrelated background hues. Photographs should be large enough to inspect; diagrams must say whether they are measured, simulated or illustrative. Press is a dated source list, never a wall of endorsement logos.

The shared type roles take the Mongla site's separation of display, prose and data without copying its vehicle-specific palette: Manrope headings, Zed Sans reading and interface text, IBM Plex Mono measurements/code and Tiro Bangla. Professional documents use conventional Plex Sans. Zed Sans must not be replaced by Zed Mono for body text. Important links remain visibly actionable. Wide technical material has labelled, focusable horizontal regions on phones; the document itself must not widen. Gallery images preserve native proportions and open at full resolution.

## Reference-led fieldbook revision

The reopened brief calls for an engineer's observatory and fieldbook: a personal world with a direct route into useful, verifiable work. The visual research includes desktop views of all seven supplied references, phone views of Teenage Engineering and Basement, and comparison with the live home, directory, Notebook, contributions and Mongla pages.

- [Teenage Engineering](https://teenage.engineering/): let real artefacts carry the composition; use exact functional labels and restrained instrument details. Do not imitate its product identity or borrow its product photography.
- [Basement](https://basement.studio/): make the interactive world feel inhabited, then clearly explain the work. Its room is inspiration for personal detail, not a reason to force a heavy scene on every reader.
- [United Carriers](https://unitedcarriers.com/): connect a visual journey to a comprehensible service. Explain the human problem before the machinery; do not borrow its outcomes or animate engineering measurements as promotional counters.
- [Ciechanowski](https://ciechanow.ski/gps/): build understanding one variable at a time, with the illustration, controls and prose referring to the same objects. Keep native keyboard-operable controls and explicit model boundaries.
- [Httpster](https://httpster.net/): compare whole compositions and image hierarchy, not isolated fashionable elements.
- [Design Spells](https://designspells.com/): personal details should reward a useful action or discovery. Avoid compulsory interruptions.
- [Stack Sorted](https://stacksorted.com/): expose understandable categories and selected state. Do not turn the site into a collection of unrelated glowing widgets.

The first discovery changes give non-specialists problem-led routes into actual investigations, retain the complete work and writing archives, keep Work and Notebook visible on phones, and make the résumé a shared-header action. Notebook search is explicitly limited to titles, descriptions, series and repository names; it does not pretend to search article bodies. Search state is shareable in the URL, and the complete archive remains readable without JavaScript.

The user rejected a downward-scrolling homepage after the reference study. Keep the entrance spatial and destination-led: an obvious click or tap moves into a place, rather than a scroll-jacked reveal or an obligatory tour. Native cross-document view transitions provide a short forward/back depth cue between the universe and reading pages. Ordinary anchors, browser history, keyboard use and reduced-motion navigation remain native. This is a first transition layer, not a claim that the visual-world redesign is complete.

## Review checks informed by the earlier audit

These are contextual checks, not a detector of AI authorship or categorical bans on CSS techniques. The detailed observations above take precedence. A product catalogue can legitimately repeat a grid; an actual instrument can use capitals and mono labels; emitted light can glow. The question is whether the choice belongs to this subject and helps the visitor.

### Type and labels

- Give display, reading, navigation and technical data distinct optical roles. IBM Plex Mono is for code, hashes and genuinely tabular data, not every sentence or small label.
- Judge hierarchy at actual reading size, not from token names. Avoid both a flat type scale and a giant heading separated from its explanation by empty space.
- Use tracked capitals, eyebrows, arrows and metadata separators only when they carry a clear functional meaning. Do not repeat them mechanically on every section.
- Keep important links unmistakable at rest; colour alone or a faint hairline is insufficient.

### Colour and surfaces

- Keep the selected semantic palette coherent. Real photographs and legitimate material colours need not be recoloured to fit it.
- Use surfaces to separate controls, evidence and prose when separation is useful. Do not make every paragraph a nearly identical dark card.
- Reserve glow, translucency, grids and lighting for a justified visual or explanatory role. They cannot supply missing identity, hierarchy or content.
- Preserve accessible contrast, focus and control boundaries; aesthetic restraint is not permission for washed-out text.

### Layout and motion

- Let a case's own photographs, mechanisms and evidence determine its composition. Shared navigation and reading conventions need not mean identical heroes and repeated card grids.
- A repeated structure must help comparison or discovery. Source-backed measurements can be prominent without becoming an animated promotional counter strip.
- The spatial world needs visible destinations and an immediate route to the work; a visitor should not have to guess that a planet contains a story.
- Use motion for response, causal explanation, spatial continuity or deliberate personal atmosphere. Keep reading and primary actions available, honour reduced motion and provide control over distracting persistent effects.
- Delight is part of this user's brief. Removing all character is not a remedy for generic design.

### Words and evidence

- Explain a concrete problem, Fahim's contribution and who or what benefited before asking a non-specialist to interpret a technology list.
- Avoid interchangeable significance claims, repeated rhetorical formulas and artificial personal anecdotes. Witty copy must still say something true or be clearly fictional companion commentary.
- Name whether an image or result is recorded, measured, simulated, illustrative or a design. Keep the source and the relevant limit close to the claim without turning every opening into a wall of caveats.

## Always

- Ground each page in the most characteristic real thing: a photo of the vehicle, the hull
  CAD, the bench you can drag, the commit. That one thing is big; everything else is quiet.
- Spend boldness in one place per page (Chanel: remove one accessory before leaving).
- Real photographs only, candid over posed, never AI-generated imagery.
- Captions say a specific true thing ("Walking in with the flag of Bangladesh."), not a label.
- Copy is first person, plain verbs, sentence case, short; numbers carry their source.
- Contrast: body text ≥ 4.5:1 on black; no grey-on-grey small text.
- Works without JS, respects reduced motion, keyboard focus visible.

## Images: size, scale, placement

- Never display an image larger than its native pixels (check width before placing; a 512 px
  CFD render cannot be a 1400 px hero).
- Respect orientation: portrait photos go in portrait slots; never crop a portrait into a
  wide strip or rotate by accident (`e-bhapa.webp` is stored sideways; use `e-bhapa-upright.webp`).
- Scale by job: the evidence image is large; supporting images are smaller and grouped by
  orientation; a sequence of images reads left to right in story order.
- Before using any image, look at it. Filenames lie (`robosub25-1.webp` is a CFD render).
- Images of the university programme's vehicles belong to Duburi, not Mongla.
- Held media (see MEDIA_AUDIT) is never used.

## Canonical tokens

`src/data/palette.ts` supplies the selected Oxocarbon roles; `src/styles/global.css` supplies their CSS and typography roles. Do not reintroduce the superseded black-only palette or a second hard-coded nation-color system. Source photographs and planetary textures retain their actual colors.

Manrope is the heading face, Zed Sans the reading/interface face, IBM Plex Mono the code/data face and Tiro Bangla the Bangla face. Professional documents deliberately use Plex Sans. Heading contrast comes from hierarchy and composition, not oversized gaps or a different color on one word.

## Source status

The linked, inspected references and research findings above are the working bibliography. Earlier unverified checklist counts, article dates and writing-style lists are not evidence for this revision. Neither a checklist score nor a model's explanation of its own taste substitutes for actual browser review and the user's judgment.

## Approved whole-site revision, November 2026

The user approved an openly themed personal world, credible 3D rendering, stronger editorial composition across every route, a researched dark palette and close desktop/mobile browser inspection. Black, navy and bottle green were examples, not a closed list. Earlier black-only and subtle-reference rules yield to this explicit direction.

The initial custom ink/deep-water/aubergine/copper mix was explicitly rejected. Do not reinstate it. After actual-page previews of several established palettes, the user selected Oxocarbon. `src/data/palette.ts` is the canonical source for CSS, SVG and canvas roles. Attribution: [Oxocarbon](https://github.com/nyoom-engineering/oxocarbon), [base16 colors](https://github.com/nyoom-engineering/base16-oxocarbon); MIT notice is retained in `public/licenses/oxocarbon.txt`. Follow [Carbon color roles](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview): neutral layers dominate, accents have a purpose, decorative borders are not substitutes for accessible control boundaries. Build and responsive checks do not certify visual quality or all contrast combinations.

Controls now have a 4 px radius, source/document actions a deliberate 2 px edge, and instruments at most 10 px. There is no rule to put every section in a card. Composition, contextual media and reading rhythm must carry the hierarchy; alternating colored rectangles alone are not a finished design.

### Applied reading and control system

Neutral layers and semantic accents now carry the domain pages, reports, notebook, project records, archive and directory. Source photographs/planetary textures are not recolored to match UI tokens; GitHub language/activity colors remain source data. Important actions and evidence links use pink; navigation/progress/focus use blue. Missing project images are not represented by blank tiles.

Notebook discovery uses full-width series headers and editorial columns, with contextual images retained on phones. Technical figures preserve proportions and open at full resolution. Wide engineering drawings keep readable labels in a focusable horizontal region rather than shrinking type below legibility. Only explanatory motion remains in those drawings; no decorative wait before their outlines appear.
