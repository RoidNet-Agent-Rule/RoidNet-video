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
fonts/                  Almarai and Alexandria, with their OFL licence files
assets/logo/            the wordmark + where it appears
assets/images/          the real capture and its magnified crop used by the reel
assets/clips/           three silent 780x1688 screen recordings of roidnet.com, made by rec2.mjs
                        (normal load, a scroll pass, and one throttled to 400ms / 400KB/s)
rec2.mjs                records roidnet.com through Chrome DevTools Protocol with a real cursor
stills.mjs              pulls any number of stills out of the rendered mp4
rp.mjs                  renders a frame range to a segment, for joining in parts
skills/09-pace-and-devices.md   pace targets, the counter and underline devices, the stills rule
skills/16-variety-craft-emphasis.md  the variety budget, motion craft, the word-emphasis device
skills/17-voice-and-narration.md     the voice: Charon, always, and how the script is written for it
skills/18-sound-design.md            generated cues, levels, the cue vocabulary
DECISIONS.md            settled series decisions, each one a rule (D1: the voice is Charon)
assets/patterns/        background patterns as our own CSS and SVG, offline
assets/audio/           the audio masters for the cut: t03.wav the voice, outro.wav the close, sfx.wav the bed
skills/                 the numbered craft notes, 01-18. Detail library under SKILL.md, not a second set of rules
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

The audio masters are in `assets/audio/`: `t03.wav` is the voice for the cut it belongs to, `outro.wav` the spoken close, and `sfx.wav` the generated bed, which `npm run sound` can rebuild. They are stored because the voice cannot be regenerated from anything else here. Supply them at mux time; nothing renders audio into the composition by itself. Sound design is generated:

```bash
npm run sound            # writes sfx.wav (heartbeat bed, whooshes, thuds, pops)
ffmpeg -i reel-video.mp4 -i voice.wav -i close.wav -i sfx.wav \
  -filter_complex "[1:a]adelay=600|600[v];[2:a]adelay=35300|35300[o];[3:a]volume=0.85[s];[v][o][s]amix=inputs=3:normalize=0,alimiter=limit=0.95[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest out.mp4
```

Then run the loudness pass from `skills/00-motion-rules.md`: two-pass loudnorm to -14 LUFS, true peak at or under -1 dBTP.

## Adding a new video

1. Pick the hook first. Score five candidates, build only the winner. The scoring rules live outside this repo; the short version is: specific beats big, one idea, the title is confirmed in the first sentence, never open with who you are.
2. Write the beats as a table, one row per spoken clause. Duration comes from the voice, not from a template.
3. Choose the registers from `skills/`. Two or more per piece, one palette, one type family, one rhythm.
4. Build it in a new composition file, import `display`, `hero`, `fontFaceCss` and `PALETTE` from `theme.ts`. No hex value and no font name inside the composition.
5. Render, extract frames, look at them, fix, re-render. Then mux the voice, then loudnorm.
6. Deliver a master plus a frame sheet. Nothing is published from this repo.

## Where each style is used

The six styles are vocabulary, not templates. A piece uses two to four of them, and the transition carries the change of treatment.

| Style | Used for | In the current reel |
|---|---|---|
| 01 Kinetic Typography | hooks, the key claim, any beat where one word is the whole point | 0.0-6.2 and the dark beat at 17.0-20.6 |
| 02 Bento Grid UI | measured figures, comparisons, product states | 9.8-17.0, the 0.23s / 1.15s / 2.64s cards |
| 03 Paper Collage and Cutout | the ask, a turn in the argument, anything that wants material weight | 31.6-35.4 |
| 04 Documentary Map and Data | place and quantity, only with real sourced data | not used in the current reel: no geography in that topic |
| 05 Flat Isometric Depth | structure, layers, "how this is put together" | 6.2-9.8, the waiting visitor |
| 06 Doodle and UI Sketch | thinking out loud, what is missing, what is not on screen | 24.4-31.6 |
| real capture (not a style) | proof, always in a light frame labelled real, enlargement cropped from the same frame | 20.6-24.4 |

## Fonts

Two families, two variables in `theme.ts`:

- `DISPLAY_FONT` = Almarai ExtraBold, the video face, used very large.
- `HERO_FONT` = Alexandria Black, for the big words only.

Switching either is one line in `theme.ts` and a re-render. Captions stay on Almarai, which is the readable one at size. Licence files sit beside the binaries in `fonts/`; both are SIL OFL 1.1 from Google Fonts.

## Colours

`colours.ts` holds the six values with the rule that governs each one, and the theme reads from it. No composition writes a hex value.

## Patterns

`assets/patterns/` holds background patterns as our own files: line grid, dot grid, polka, waves, geometric, doodle, noise. The vocabulary comes from the Toolsti generators, the code lives here, and nothing loads from any site at render time, so the project renders offline. Rules are in that folder's README: palette only, alpha at or under 0.22, and every pattern is shown with the same line over it before it is allowed into a beat. If the ink word is not instantly readable at 480px wide, the pattern is out.

## Logo

`assets/logo/` holds the wordmark: a 180x33 raster, the only version that exists in the project. It is used at native size or below and never upscaled, which means about 180px wide on the 1080 master, small in the corner and on the outro beat. A larger mark needs the SVG from the owner; the raster is not stretched and not traced.

## What is deliberately not here

No rendered videos, no `node_modules`, no API keys, no tokens, no analytics exports, no client data. Voice recordings are supplied at mux time, not stored here.
