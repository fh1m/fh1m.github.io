# Handoff

2026-12-23: V2 ("What's between the button and the wheel?"). V1 ("let go") and everything before it are superseded; do not continue them.
Read README.md, DESIGN.md, then `src/components/Bench.tsx` and `src/bench/stage.ts`. Brief, decisions, evidence and screenshots live outside git in `../docs/v2/` (evidence rules: `../docs/v1/EVIDENCE.md`).
Open: Arati README wording, tracked in Compasless/arati_ws#847, owned by Fahim. Durbin has no photograph yet; its machine is an illustration. Safari is untested.
Same day, second pass: blue on black, smaller type, the 22 December CAD, project fader and try keys, cable between sections. Frame time was fixed by removing clipping planes; see DESIGN.md before adding any.
Third pass, live as 38a81d6: true blue, Arati_final.step hull, heartbeat rig, camera-to-propeller chain, fuller Story. The frame queue limit in `stage.ts` is what keeps busy machines from freezing; keep it.
Fourth pass (rounds 5, 5b, 6): live. Wire navigation and patch panel (Bar.tsx), /thinking/, 31 projects, chapters, lessons and notes in plain first person, black Arati shell, picture stand-ins. Private ledger: ../docs/v2/COVERAGE.md. Progress: ../docs/v2/PROGRESS.md.
Notes: write like someone talking, say each limit once, never invent an event. Sharpness tuning in stage.ts must stay asynchronous; the old version froze the page for a third of a second.
