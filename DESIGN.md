# Design

A workbench in a dark room. A remote control, a cable, a turntable, and the machine you picked. Everything on the site comes from that.

## Rules

1. **Blue moves.** `--signal` is a deep blue. It marks what moves, or what makes something move: propellers, wheels, the stick, the cable. Where it has to be read as text use `--signal-ink`, a lighter step. Never decoration, never a heading.
2. **Nothing is written on a picture.** Photographs and film are evidence: whole, captioned, beside the words. The tests fail if one is shown larger than its file or out of proportion.
3. **The art is made here.** Machines are built in code (Arati is the team's own CAD, in its own red and white). Pictograms are drawn on one grid. No stock, no generated robots.
4. **Say what the drawing isn't.** Every machine carries a note on where it differs from the real one.
5. **Motion explains.** A part lifts because you asked about it. No fade-ups, no scroll hijacking, no invented readouts.
6. **Bench is not water, team is not me, submitted is not won.**

## Tokens (`src/styles/system.css`)

- **Room:** `--room` is `#000`, so an OLED screen turns those pixels off. `--panel` and `--key` are blue-black, for things with a surface. `--ink-1/2/3`, `--edge`.
- **Signal blue:** `--signal` `#0a68ff` fills, `--signal-ink` `#6cb0ff` is for words. Under the 3D lamps the paint is `PAINT` `#0077d8` (`src/bench/kit.ts`): tone mapping adds red to a bright blue and makes it violet. Judge it by the rendered pixels (hue 205 to 220), not the hex.
- **Type:** Archivo, one variable file. `--t-s` to `--t-3xl`. Large is heavy and tight, small is medium and open. Width is a material too: names stretch when selected. The big name on the home page only ever moves by transform, because stretching letters that size every frame costs more than the 3D does. Anek Bangla for Bangla (a subset: a new word may need new glyphs). Obel Mono for code only.
- **Space:** `--gut` at the edges, `--gap` between columns, `--air` between sections.
- **Motion:** `--click` for things with detents, `--lift` for things that rise into place, `--slide` for the rest.
- `src/styles/narrow.css` (up to 56rem) is a different arrangement, not a smaller one: the machine gets its own window and the story passes under it.

## The bench (`src/bench/`)

`stage.ts` owns the room, light, camera, turntable, remote and hands. A page tells it where to stand with `aim(shot)`: position and size on screen, camera angle, how far each job is opened, what is dimmed. It times itself once before anything is shown and picks a sharpness it can hold, and hands over to a still when nothing helps. Other machines load and warm up while the page is idle. Never use clipping planes here: one made every frame five times slower on Intel graphics. The floor is solid and hides what waits below it. It never touches the page around it.

**Add a machine.** Write `src/bench/<name>.ts` returning a `Machine`: parts grouped into the four jobs `body`, `eye`, `brain`, `muscle`, each with the direction it leaves in, and `move()` for what the stick does. Register it in `stage.ts` (`LINEUP` and `load`), describe it in `src/data/bench.ts`, draw its pictogram, then run `node scripts/bench-stills.mjs` against a running site for the no-WebGL picture.

**What a machine can react to.** `move()` gets the stick, the time and how far each job is open. `key(name)` answers the buttons under it (`TRY` in `Bench.tsx`). `Dashes` in `kit.ts` draws short blue strokes, for water or sound, in one draw call.

**Update Arati.** `node scripts/pack-arati.mjs /path/to/arati_ws/docs/assets/cad/hull.arti`. Part numbers are mapped to groups at the top; it stops if a part has no group.

**The cable.** `<Cable run="drop|cross|back" />` between sections continues the wire from the remote. Scrolling pulls it through.

**Add a pictogram.** `src/components/Picto.tsx`: 120 units square, solid shapes. `b` is the body, `k` cuts a hole, `y` is the one part that moves. Give it an `m-` class in `styles/picto.css`.

**Give a note a cover.** A photograph if there is one (`hero`, or `FACE` in `NoteCard.tsx`). If there isn’t, draw it in `NoteArt.tsx` from the numbers the note itself states: 640 by 400, big shapes, five words at most, and nothing written on a part that’s only a picture. Never fall back to the eye; `tests/notes-art.spec.ts` checks.

**Add a picture.** `<Media src alt caption max />`. It reads the file's real size and will not exceed it. Credit it in `public/media/CREDITS.md`.

**Add a project.** `src/data/elements.ts` and `project-context.ts`. If its slug is on the bench it opens with the machine, otherwise with its pictogram. Work, the shelf order and the next link follow from the data.

## Pieces added on 23 December 2026
- `Heartbeat` (home): his line about heartbeats as something to try. `Chain` + `src/data/chain.ts` (Arati page): camera to propeller; each step names who did it and links to proof. Add a layer by adding a row.
- Story chapters now show everything in `src/data/story.ts`: Bangla name, one thing to play with (`benches[0]`), who was here before (`heritage`), and films (`film` on a media row). It ends with Ma.
- `public/fonts/anek-bangla.woff2` carries every Bangla letter. Don't subset it to the words in use: new words then fall back to another face, letter by letter.
- The render loop never lets more than two pictures queue on the graphics chip (`busy` in `stage.ts`). Without that, a busy chip froze the page for 300 to 700 ms at a time.

**The wire (getting around).** `Bar.tsx`, `wire.css`. The header is one length of the site's cable: it fills with the scroll position, its joints are the page's own `h2`s (found at run time, so a new section needs no wiring), and it ends in a socket. The socket opens a native popover, the patch panel, where the plug follows the pointer, a finger, Tab or the arrow keys. Every socket is an ordinary link. To add a destination, add a line to `JACKS`.

**How I think.** `/thinking/`, data in `src/data/thinking.ts`. A case needs a drawing under the same id in `Chair.tsx`, a commit, and checks whose findings come from that commit. `lib/held.ts` is a port of a real function and is tested against the inputs in its original tests. `rungs` must list every project once; a test checks.

**Black shell.** Arati's shell is black. Black needs something to reflect, so every place that draws a machine uses `studio()` from `bench/kit.ts`.

**Stand-ins.** A picture shows its own twelve-pixel version until it arrives. After adding pictures run `node scripts/blur.mjs`.

**Colours in diagrams** come from `data/palette.ts`: ice for the truth, blue for the medium and the author's input, coral for failure. No yellow, no violet.

### The turntable (`Pair.tsx`)

For a robot we have CAD of but can't publish, or that a phone shouldn't draw. Pictures from every side, melted into the black of the page, so no frame. One dot, one sentence, and the robot turns to show the part you asked for. See `scripts/turntable/README.md`.

## Colour and material, one per project (24 December 2026)
The ground is always `#000`. Each project owns one accent in `src/data/tone.ts` (`TONES`); `data-tone` on an article, card or bench swaps `--signal` and its family. Text on an accent uses `var(--on-signal)`, never plain white. Machines wear theirs through `src/bench/livery.ts` (colour) and `Grain` in `kit.ts` (printed, brushed, hide). After a livery change, re-render stills with `scripts/bench-stills.mjs`.
Sharpness: `stage.ts` gives up frame rate before pixels and never draws below the screen's own resolution. `Pair.tsx` picks 720, 1200 or 1920 pictures from the pixels it really covers.

## Everything fits the window
`src/styles/fit.css` caps pictures, cards and demos by `--fit`, so one thing never needs scrolling to be seen whole. Do not set a fixed height on media elsewhere.

## The long versions
`src/content/projects/<slug>.mdx`, one for every project; the page picks it up by name. Pieces come from `src/components/deep`: `Flow` (boxes on a wire; `mine` marks Fahim's parts, `legend` says "changed" where someone else leads), `Choices` (visitor picks, then hears the real choice), `Measured` (a number always with its conditions; a bar only when the numbers share a scale), `Broke` (what happened, why, since then), `Aside`, `Unknown`. Vary the order between projects. Run `python3 scripts/curly.py src/content/projects/*.mdx` after writing.
Every fact needs a source: a repository, a commit, a report or a note. Jokes may have opinions. They may not invent a habit, a feeling, a duration or an event.

## Two toys (`src/styles/play.css`)
`Spot`: add a line only if it is quoted from a public repository and really was wrong. `Patrol`: E-Bhapa's constants are the firmware's own; if the firmware changes, change both. It runs only while it can be seen, and parks when less motion is asked for.

## Text size, speed and finding things (24 December 2026)
Reading text is `--t-m` (about 18 px), labels `--t-s` (about 16 px), nothing under 13.5 px. Fahim has said both "too big" and "too small"; this is the size that was right. Change the tokens, not single rules.
Nothing moves off screen, and pictograms take turns (`Fx.tsx`). A new endless animation must sit inside something that gets `data-rest`. Cards use `sized()`; after adding a picture run `node scripts/blur.mjs && node scripts/sizes.mjs`.
`Bar.tsx` keeps the name, five places and Menu in sight. The menu searches `/find.json`, built from every project, note and lesson. A new page type must be added there.
Demos: `helm` follows `arati_batighor/seat.py`, `burn` follows `kutum/README.md`. If those rules change, change both.

## Diagrams on a phone

- A diagram you drag asks `room(root, designWidth)` in `src/explore/kit.ts` how wide it may be and lays itself out at that width. Never rely on a sideways scroll.
- A wide drawing in a note takes `data-fold="x y w h|x y w h"` on its `<svg>`: the parts a phone stacks. Keep each part under about 460 units wide so the lettering stays near 12 px. The whole drawing remains for wide screens and screen readers. `className="fold-only"` marks a label only the stacked version needs.
- Labels have a dark edge (`paint-order: stroke`), so a line can pass behind one.
- A colour that stands for a real colour (red, green or blue light) is that colour, whatever the theme says.

## When a page is shared

- Every page has its own title, line and picture for chats and LinkedIn: `share(path, title, text)` in `src/lib/share.ts`, used by each page's metadata. Lines are cut at a whole sentence.
- The pictures are drawn from the built site, words on the left and the page's own picture on the right, never on top of each other: `npm run build && node scripts/share.mjs [regex]`, then build again. Run it after adding a page or changing its title. A test fails when a page has no picture or shares one.

## Fingers

- A demo's picture must never stop the page from scrolling. Canvases are `touch-action: pan-y pinch-zoom`; sideways drags still reach the demo. The one exception is "Be the bottle", which is small and follows the finger on purpose. A test swipes real demos on a phone.

## Where pictures go
- **More than one picture: a full row.** `Shots`, `Rows` and `Gallery` (all in `Media.tsx`, sums in `lib/rows.ts`) deal pictures into rows that reach both edges at one height. Never lay pictures out by hand.
- **One picture:** `Media`. If it leaves room in its column its words go beside it; if not, underneath. Nothing sits next to an empty half.
- The bezel is the border of `.glass`. Words are never inside it.
- A Story chapter picks its own layout from its pictures (`wayOf` in `app/story/page.tsx`): `beside`, `under` or `side`.
- Notes open with the title on the left and the picture, or the pictogram in a panel, on the right.
- `--air` belongs to the bottom of a section. Don't add it to the top as well, or the gap doubles. The cable fills air that is already there.

## Proof
- `benches/pool.ts` plays the robot's own rows from the public file. The rows are copied, never rounded or tidied. Rebuild with `node scripts/pool-log.mjs FILE.csv`.
- `data/why.ts`: each belief needs the day it cost something and a link that anyone can open. No link, no belief.
- `data/parts.ts`: only parts named in the project's own repository or notes.

## Phones
The page comes before the picture. The 3D draws thirty times a second unless a finger has the remote, the letters lean only for a finger, and pictograms wait until the scroll has stopped.

## Wide windows
His own window is about 2,365 px wide, a laptop zoomed out to 80 %. Rules for that live at the end of `fit.css` (from 104rem). Look there too, not only at 1440: that is where space collects on one side.

## Looking inside (Reel.tsx, data/reel.ts)
- Compasless's own renders, a numbered AVIF set per machine under `public/media/reel/`, with label positions per picture in `labels.json`. Credit and link stay under every reel.
- To give a project a stretch of one: add it to `reels` with `from`, `to` and stops. `at` is the picture that belongs to the words; put the words on the side with nothing in it.
- Never edit the Compasless site from here. New frames are copied from its public files.
- Machines drawn here name their own pieces when pulled apart (`PARTS` in Bench.tsx; positions come from `tags` in stage.ts).
## Being found
`/hire/` is for somebody deciding. It is the one filled button in the bar, and the only place a phone keeps up there. `data/hire.ts`: every line links to where it can be checked.

## Opening fast (24 December 2026)
Measured on Fahim's laptop, whose browser draws on an Intel UHD 630: one picture of the bench took 57 to 93 ms at the sharpness the page asked for, and nothing else on the page moves while that happens. So:
- `src/bench/chip.ts` asks once what the graphics chip is. Small ones and phones are "small".
- On "small", Home opens on a film of the real bench (`Film.tsx`), scrolling shows recorded pictures of it coming apart, and the 3D is built only when somebody reaches for the remote, presses a machine or focuses the keys. Project pages show their still picture and build after four quiet seconds.
- Once built, a small chip draws only while somebody is playing, then rests on the last picture.
- Everywhere, the bench opens at the screen's own sharpness and works up, with a limit on total pixels.
- The film, the pictures and the stills are recorded from the live scene (`scripts/bench-film`). Record them again when the bench changes.
- To try it on a fast computer: `localStorage.chip = "small"` or `"full"`.

## The log (`/log/`)
- The share picture (`public/media/share/log.jpg`) has the count written on it, so draw it again when the data changes.
- `scripts/commit-log.mjs` writes `public/data/commits.json`: every public commit with Fahim's name on it, messages only. Run it again now and then.
- `src/data/trails.ts` tells bugs by their commits. Quotes come out of the log by hash, so they can't drift; the lines under them are written here and have to be true of the commit's own text. A new trail needs at least one wrong turn.
- `said` in the same file picks messages for project pages (`Said.tsx`). Each has a plain line under it: most visitors can’t read the message itself. Don’t quote one that names a co-writer.

## Explaining (24 December 2026)
- `/notes/the-same-gate-in-different-water/` is the pattern for a hard idea: one line for a ten-year-old, the real thing to play with, where it goes wrong, how you would know, and last the version for an expert.
- `teach.ts` plots two of Fahim's own training runs and runs a real classifier in the tab. Say which is which.
- `Awake.tsx` compares the visitor's working day with Fahim's commits by hour. It is a record, so it must not promise an answer.

