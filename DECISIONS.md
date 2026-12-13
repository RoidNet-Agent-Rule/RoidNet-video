# Decisions

One line per decision, newest last, with the date it was settled and where it lives. This file exists so a new agent can read what is settled without reading the history. When a decision changes, add a new line; do not edit the old one.

| Date | Decision | Lives in |
|---|---|---|
| 13 Dec 2026, 16:41 | Palette locked: paper `#EFECE6`, ink `#0B1020`, violet `#6C3BFF`, cyan `#19D3FF` as the accent, lemon `#FFD84D` demoted to highlight bar or underline, coral `#FF5C39` for shock beats only. Website blue `#0099FF` is not a video colour: ink reads 10.7:1 on cyan against 6.3:1 on it. | `colours.ts`, `skills/07-accent-library.md` |
| 13 Dec 2026 | Ten accent treatments approved as the reference set. One accent element per frame, never two. | `skills/07-accent-library.md` |
| 13 Dec 2026 | Vary always: at least two treatments per video, differing inside the video and from the video before it, and no move twice in a row. | `skills/00-motion-rules.md`, rule three |
| 13 Dec 2026 | Pace targets: beat entrance 260ms, word stagger 110ms, exit 100ms, a visual change at least every 3s, 70% completion as the aim. | `skills/00-motion-rules.md`, `skills/09-pace-and-devices.md` |
| 13 Dec 2026 | Graphic standard: every graphic is a dimensional panel with real depth and a soft shadow holding real content; the camera never parks; every still carries overlay motion. Collage, sticky notes, scribble and flat rectangles are rejected. Overrides the flat-only lines in `00-motion-rules.md` and the style files where they disagree. | `skills/00-graphic-standard.md` |
| 13 Dec 2026 | Hook rule: a counter jumps 1, 2, 3 over a geometric shape that cracks, then an instant cut with no fade, and the last slide is identical to the first so the piece loops. Every piece loops with the last frame equal to the first. | `skills/13-hook-and-loop.md` |
| 13 Dec 2026 | The graphic standard **supersedes** the flat style guidance in `skills/01` to `06`: soft shadows, depth and dimensional panels are required, "solid fields, hard edges" and the ban on fabricated interfaces are withdrawn. Styles 03 (collage) and 06 (doodle) are retired, not rewritten. | `skills/00-graphic-standard.md`, `skills/01`-`06` |
| 13 Dec 2026 | Grade question settled: the ban was on the five-layer mesh-grade-grain-vignette-glow stack, and that stack stays banned. One restrained grade and one real texture for the whole piece are allowed, never over type. | `skills/00-motion-rules.md` |
| 13 Dec 2026 | Skills 09 merged into one file, `09-pace-and-devices.md`: the measured reference pace plus the platform thresholds. There is one 09, and it is not ambiguous. | `skills/09-pace-and-devices.md` |
| 13 Dec 2026 | GSAP is used for easing only (`gsap.parseEase` into frame-driven interpolations). No GSAP timeline is seeked inside a composition; the timeline bridge in `12-gsap-bridge.md` stays documented but unused. | `skills/00-motion-rules.md`, `skills/12-gsap-bridge.md` |
| 13 Dec 2026 | Real captures are made with Playwright driving the local Chrome against the live site, at 390x844 viewport recorded at 780x1688, three passes: normal, scroll, throttled. | `skills/00-motion-rules.md`, `rec.mjs` |
| 13 Dec 2026 | Audio masters live in the repo under `assets/audio/`. The voice cannot be regenerated from anything else, so it is stored, and `.gitignore` keeps that folder while still ignoring rendered media elsewhere. | `assets/audio/`, `.gitignore` |
| 13 Dec 2026 | The reference TikTok is the visual target: 51.7s, zero cuts, 44 phrases at 1.17s mean, a word every 0.25s, nothing still past 0.6s, one accent per frame, real screenshots and generated mockups, no photographs, exact loop. | `notes/reference-study-2026-12-13.md` |
| 13 Dec 2026 | This repo is the single source of truth. Code, skills, notes and every decision are pushed here; nothing is left only on a server or in a chat. | this file |
