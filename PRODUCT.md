# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

The user asked for a new stack able to do ambitious work (2026-12-22), not Astro. Chosen: Next.js (App Router, `output: "export"`, served by GitHub Pages at fh1m.me), React Three Fiber and drei over three.js, GSAP and Motion for choreography, and Lenis for smoothing the native scroll. Content is MDX plus typed data files in `content/` and `src/data/`, kept portable between frameworks.

## Users

All of the following, none privileged above the others (user, 2026-12-22):
- Robotics, autonomy and embedded engineers and labs, judging the depth of the work.
- Research groups and graduate admissions, judging research ability.
- Potential collaborators and open-source users of Compasless and Arati.
- Hiring teams for autonomy and robotics roles. The tone is never a recruiting pitch.

## Product Purpose

The personal site of Muhammad Fahim Faisal (fh1m), an independent autonomy and robotics engineer in Dhaka. It is a technical autobiography and engineering archive. It explains what he built, why he made each engineering decision, what he measured and what failed. Success: a skeptical engineer trusts the claims, can tell his contribution from the team's, and can find the source.

## Positioning

Evidence-first: every significant claim links to a commit, a measurement or a document, or is marked unverified. Failures and the limits of validation are published as openly as results. Other people's work is credited precisely.

## Capabilities and Constraints

- Static site, no backend, CMS or database. GitHub Actions builds daily so the GitHub stats stay fresh.
- Reading content must stay complete without JavaScript, and honour reduced motion.
- Old URLs (`/notes/*`, `/projects/*`, `/cv`) keep working or redirect.
- The CV page and its PDF come from the same data as the site.

## Brand Commitments

- Voice: personal, candid, understated. No heroic origin story, no claims of world-class ability.
- Education shown: UIU only (B.Sc. CSE, from Fall 2026). BRAC University appears only through the BRACU Duburi team history. Never mention credit transfer.
- Attribution: SROT board, Hengla firmware and Bondor credit must follow the repositories' commit history. Until that check is done, use the conservative live wording (Rakibul Islam's).
- Mongla has been renamed Arati, a Compasless project. Its pool runs in December 2026 validate the control path only, not perception, localization or position hold.

## Evidence on Hand

- `src/content/notes/*.mdx` (48 notes), `src/data/*` (facts, projects, story, lessons, commit and GitHub snapshots), `public/media/**` (photos with `public/media/CREDITS.md`).
- Raw material: `~/Pictures/relevent` (about 6.9k files; must be triaged, and AI-generated images are excluded as evidence).
- Prior truth ledger and media audit: `~/fh1m-rebuild/docs/rebuild/`.
- Do not fabricate rankings, benchmarks, dates, publications or commit IDs.

## Product Principles

1. Evidence beats adjectives.
2. Precise attribution: individual, team, collaborator and dependency are always distinguished.
3. Show why, not only what.
4. Effects must explain the engineering or step aside.
5. The site should be easy to maintain: a note is one MDX file, a fact is one typed entry with a source.

## Accessibility & Inclusion

WCAG 2.2 AA. Keyboard reachable, visible focus, reduced-motion parity, alt text that states what an image actually shows and whether it is simulation, a render or real.
