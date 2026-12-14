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
SKILL.md                THE doctrine for motion work. Read this first; where it and a numbered file disagree, this wins
references/motion-patterns.md   the transition library, easings and Arabic type rules SKILL.md reads before any shot list
colours.ts              the locked palette, single source of truth
theme.ts                the two font variables + the palette the compositions read
variants.jsx            the ten background variants, one composition, prop v = 1..10
reel.jsx                the full 40s topic piece, eleven beats, five registers
variants-render.mjs     renders any subset of the ten variants
reel-render.mjs         renders the reel, in frame ranges
hookB-render.mjs        renders the reel with the alternate opening
scripts/sfx.py          synthesizes the whole sound bed to WAV, no assets needed
fonts/                  Alexandria, with its OFL licence file
assets/logo/            the wordmark + where it appears
assets/images/          the real capture and its magnified crop used by the reel
assets/clips/           three silent 780x1688 screen recordings of roidnet.com, made by rec2.mjs
                        (normal load, a scroll pass, and one throttled to 400ms / 400KB/s)
rec2.mjs                records roidnet.com through Chrome DevTools Protocol with a real cursor
stills.mjs              pulls any number of stills out of the rendered mp4
rp.mjs                  renders a frame range to a segment, for joining in parts
DECISIONS.md            settled series decisions, each one a rule (D1: the voice is Sadachbia)
assets/patterns/        background patterns as our own CSS and SVG, offline
assets/audio/           the audio masters for the cut: t03.wav the voice, outro.wav the close, sfx.wav the bed
```

## How to run it

```bash
npm install
export CHROME_BIN=$(which google-chrome)   # or chromium / headless_shell
npm run render:variants                    # all ten background variants
npm run render:variant -- 7                # just one
npm run render:reel -- 1 video 40 0 599    # frames 0-599 of the reel
```

Each runner writes an mp4 next to the project. Frames are rendered at 720x1280 and scaled 1.5x on output, so the master is 1080x1920.

The narration masters are **not** in this repository. It is public, and those tracks are unpublished narration, so committing them would publish the audio before the video. They live in the producer's Drive snapshot and are restored on demand: after a wipe the cost is a download, not a leak. Everything the repo can rebuild stays in `assets/audio/`: `sfx.wav` is the generated bed (`npm run sound`), and `t03.wav` and `outro.wav` are the pre-decision takes kept as the record of the cuts they belong to. The voice is Sadachbia in an energetic Levantine read, per `SKILL.md` and D1. Supply the narration at mux time; nothing renders audio into the composition by itself. Sound design is generated:

```bash
npm run sound            # writes sfx.wav (heartbeat bed, whooshes, thuds, pops)
ffmpeg -i reel-video.mp4 -i voice.wav -i close.wav -i sfx.wav \
  -filter_complex "[1:a]adelay=600|600[v];[2:a]adelay=35300|35300[o];[3:a]volume=0.85[s];[v][o][s]amix=inputs=3:normalize=0,alimiter=limit=0.95[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest out.mp4
```

Then run the loudness pass from the sound section of `SKILL.md`: two-pass loudnorm to -14 LUFS, true peak at or under -1 dBTP.

## Adding a new video

1. Pick the hook first. Score five candidates, build only the winner. The scoring rules live outside this repo; the short version is: specific beats big, one idea, the title is confirmed in the first sentence, never open with who you are.
2. Write the beats as a table, one row per spoken clause. Duration comes from the voice, not from a template.
3. Choose the registers from `SKILL.md`. Two or more per piece, one palette, one type family, one rhythm.
4. Build it in a new composition file, import `display`, `hero`, `fontFaceCss` and `PALETTE` from `theme.ts`. No hex value and no font name inside the composition.
5. Render, extract frames, look at them, fix, re-render. Then mux the voice, then loudnorm.
6. Deliver a master plus a frame sheet. Nothing is published from this repo.

## Fonts

One face, one variable in `theme.ts`: `DISPLAY_FONT` = Alexandria Black, used at every size. `HERO_FONT`
is the same face. There is no second family and no fallback chain: `components/FontGate.tsx` fails the
render when the face the composition actually uses does not measure as Alexandria. The licence file
sits beside the binary in `fonts/`, SIL OFL 1.1 from Google Fonts.

## Colours

`colours.ts` holds the six values with the rule that governs each one, and the theme reads from it. No composition writes a hex value.

## Patterns

`assets/patterns/` holds background patterns as our own files: line grid, dot grid, polka, waves, geometric, doodle, noise. The vocabulary comes from the Toolsti generators, the code lives here, and nothing loads from any site at render time, so the project renders offline. Rules are in that folder's README: palette only, alpha at or under 0.22, and every pattern is shown with the same line over it before it is allowed into a beat. If the ink word is not instantly readable at 480px wide, the pattern is out.

## Logo

`assets/logo/` holds the wordmark: a 180x33 raster, the only version that exists in the project. It is used at native size or below and never upscaled, which means about 180px wide on the 1080 master, small in the corner and on the outro beat. A larger mark needs the SVG from the owner; the raster is not stretched and not traced.

## Rendering on Actions

Two workflows render on a runner, so nobody needs a local Chrome or a local Blender.

`reel-render` splits a composition into equal frame ranges, renders the segments in parallel, and joins
them into one mp4. A new scene needs no workflow edit: drop the scene file in the repo and dispatch with
its name.

    gh workflow run reel-render.yml -f entry=reel-v2.jsx -f composition=ReelV2
    gh workflow run reel-render.yml -f segments=6

`entry` defaults to `reel.jsx` and `composition` to `Reel`, so a plain push to `reel.jsx`, `components/`,
`theme.ts`, `colours.ts`, `scripts/` or `rp.mjs` renders the current reel with no arguments. The mp4 lands
in the run's artifacts as `reel-mp4`, and each segment as `reel-segment-<i>`.

`blender-render` runs headless Blender 4.4.3 with ffmpeg installed in the job and uploads `blender-test`.
Measured on a 2-core runner at 720x1280: 17.8 s per frame at 16 samples, 29.0 s at 24. The defaults are
24 frames at 16 samples, about 7 minutes; a 25-minute job holds about 80 frames at 16 samples or 49 at 24.

## What is deliberately not here

No rendered videos, no `node_modules`, no API keys, no tokens, no analytics exports, no client data. Voice recordings are supplied at mux time from the producer's Drive snapshot, never stored here.

## Editorial operating system

Content strategy, brand voice, episode workflow, approvals and agent memory live in `media-os/`, and the
rules every agent reads before a RoidNet content task are in `AGENTS.md`. Start at
`media-os/START-HERE.md`. This README stays the technical guide to the Remotion project.
