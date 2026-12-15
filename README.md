# RoidNet video

The Remotion project that renders RoidNet's vertical videos, plus the style rule sets, the fonts, the colours and the logo.

## Tools

Playwright drives a local Chrome to capture real screenshots and recordings of real sites, so the
compositions hold real software instead of drawn mockups. GSAP supplies the easings (expo, power4,
back, sine) that the frame-driven interpolations use. Both are in package.json. Nothing is paid and
nothing renders off this machine.

Everything here is deterministic: the same source renders the same frames. Nothing calls an external service, and there are no keys, tokens or client data in this repository.

## What is in it

```
media-os/CREATIVE/V21-POLICY.md   the active creative instruction. Read this first
media-os/CREATIVE/PRODUCTION-STANDARD.md   the production standard V21-POLICY points at
.roo/skills/creative-director/    the creative director skill, the Roo discovery path
colours.ts              the locked palette, single source of truth
theme.ts                the two font variables + the palette
fonts/                  Alexandria, with its OFL licence file
assets/logo/            the wordmark + where it appears
assets/images/          the real capture and its magnified crop
assets/clips/           three silent 780x1688 screen recordings of roidnet.com
assets/patterns/        background patterns as our own CSS and SVG, offline
assets/audio/           audio: t03.wav the voice take, outro.wav the close, sfx.wav the generated bed
assets/reference/       the owner-approved reference ad
DECISIONS.md            settled series decisions, each one a rule (D1: the voice is Sadachbia)
scripts/verify-brand.mjs  fails loudly if the palette, the font or the voice identity drift
docs/history/           the old engine and the pre-V21 doctrine, kept as history. Not instruction, not discovered
```

## How to run it

```bash
npm install
npm run verify:brand                       # palette, font and voice identity must pass
npm run render:reel                        # FAILS ON PURPOSE: no engine exists yet
```

There is no render path in this repository today. The old engine was removed as production logic on 2026-12-15
and its files are kept under `docs/history/engine/` as history. The `render:*` scripts and `npm run sound` are
wired to fail loudly rather than fall back to the old compositions, so a missing engine stops the work instead
of silently producing the old look.

Each runner writes an mp4 next to the project. Frames are rendered at 720x1280 and scaled 1.5x on output, so the master is 1080x1920.

The final narration masters are **not** in this repository. It is public, and those tracks are unpublished narration, so committing them would publish the audio before the video. They live in the producer's Drive snapshot and are restored on demand: after a wipe the cost is a download, not a leak. Two narration takes are in the repo and always have been: `assets/audio/t03.wav` (the voice) and `assets/audio/outro.wav` (the close), kept as the record of the cuts they belong to. An earlier version of this paragraph said the narration was not here at all, which was untrue. Everything the repo can rebuild stays in `assets/audio/`: `sfx.wav` is the generated bed (`npm run sound`). The voice is Sadachbia in an energetic Levantine read, per `SKILL.md` and D1. Supply the narration at mux time; nothing renders audio into the composition by itself. Sound design is generated:

```bash
npm run sound            # writes sfx.wav (heartbeat bed, whooshes, thuds, pops)
ffmpeg -i reel-video.mp4 -i voice.wav -i close.wav -i sfx.wav \
  -filter_complex "[1:a]adelay=600|600[v];[2:a]adelay=35300|35300[o];[3:a]volume=0.85[s];[v][o][s]amix=inputs=3:normalize=0,alimiter=limit=0.95[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest out.mp4
```

Then run the loudness pass recorded in `docs/history/SKILL-pre-v21.md` (history): two-pass loudnorm to -14 LUFS, true peak at or under -1 dBTP.

## Adding a new video

1. Pick the hook first. Score five candidates, build only the winner. The scoring rules live outside this repo; the short version is: specific beats big, one idea, the title is confirmed in the first sentence, never open with who you are.
2. Write the beats as a table, one row per spoken clause. Duration comes from the voice, not from a template.
3. Choose the registers per episode from `media-os/CREATIVE/V21-POLICY.md` and that episode's reference study. One palette, one type family, and no rhythm imposed across episodes.
4. Build it in a new composition file, import `display`, `hero`, `fontFaceCss` and `PALETTE` from `theme.ts`. No hex value and no font name inside the composition.
5. Render, extract frames, look at them, fix, re-render. Then mux the voice, then loudnorm.
6. Deliver a master plus a frame sheet. Nothing is published from this repo.

## Fonts

One face, one variable in `theme.ts`: `DISPLAY_FONT` = Alexandria Black, used at every size. `HERO_FONT`
is the same face. There is no second family and no fallback chain. Note that the font gate this file used
to describe does not exist: no `components/FontGate.tsx` was ever committed, so nothing fails the render
when a composition uses the wrong face. Until a gate is written, checking the face is a manual step. The
licence file sits beside the binary in `fonts/`, SIL OFL 1.1 from Google Fonts.

## Colours

`colours.ts` holds the six values with the rule that governs each one, and the theme reads from it. No composition writes a hex value.

## Patterns

`assets/patterns/` holds background patterns as our own files: line grid, dot grid, polka, waves, geometric, doodle, noise. The vocabulary comes from the Toolsti generators, the code lives here, and nothing loads from any site at render time, so the project renders offline. Rules are in that folder's README: palette only, alpha at or under 0.22, and every pattern is shown with the same line over it before it is allowed into a beat. If the ink word is not instantly readable at 480px wide, the pattern is out.

## Logo

`assets/logo/` holds the wordmark: a 180x33 raster, the only version that exists in the project. It is used at native size or below and never upscaled, which means about 180px wide on the 1080 master, small in the corner and on the outro beat. A larger mark needs the SVG from the owner; the raster is not stretched and not traced.

## Rendering on Actions

Two workflows render on a runner, so nobody needs a local Chrome or a local Blender.

`reel-render` splits a composition into equal frame ranges, renders the segments in parallel, and joins
them into one mp4.

Both workflows, `reel-render.yml` and `blender-render.yml`, are deleted. They were the automatic render path: the
first defaulted to `entry: reel.jsx`, `composition: Reel`, and fired on pushes to `reel.jsx`, `components/`,
`theme.ts`, `colours.ts`, `scripts/` and `rp.mjs`. Nothing renders on push any more, and nothing falls back to an
old composition. When the replacement engine exists, its workflow is written then, with no default entry.

## What is deliberately not here

No rendered videos, no `node_modules`, no API keys, no tokens, no analytics exports, no client data. Voice recordings are supplied at mux time from the producer's Drive snapshot, never stored here.
