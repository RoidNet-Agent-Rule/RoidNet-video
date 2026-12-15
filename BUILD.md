# RoidNet RN-002 — motion build

Remotion 4, TypeScript, rendered headless, one job per frame range.

## Run it locally

```
npm ci
npx remotion browser ensure
npm run studio                       # preview at 1080x1920
EPISODE=RN002 FROM_FRAME=0 TO_FRAME=124 OUT_DIR=out/frames node scripts/render-frames.mjs
```

`scripts/render-frames.mjs` is the only thing the CI contract touches. It reads
`EPISODE`, `FROM_FRAME`, `TO_FRAME`, `OUT_DIR` and `CONCURRENCY` from the environment,
bundles `src/index.ts`, finds the composition, and renders that frame range as PNGs.

## CI

`.github/workflows/rn002.yml` fans eight frame ranges out through the existing reusable
`render.yml` with `workflow_call`, then one `encode` job assembles the ranges into a
single sequence (`scripts/assemble.mjs`), muxes the voice, and measures the delivered
file.

Two things to check against the real `render.yml` before the first run:

1. the input names (`episode`, `from_frame`, `to_frame`) and that it accepts
   `workflow_call`;
2. what its artifact is called. `scripts/assemble.mjs` does not care about the name: it
   walks every downloaded artifact directory, sorts frames by the number in the filename,
   orders the directories by their first frame, and rebuilds `f00000.png … f00996.png`.
   It throws if the total is not 997, so a lost range fails the job instead of producing
   a film with a hole.

Node is pinned to 20 in the workflow and the browser is fetched by Remotion itself
(`npx remotion browser ensure`), not assumed to exist on the runner.

## Layout

```
src/timing.json        generated from the voice: beats, frames, phrase boundaries
src/Film.tsx           places the six beats from timing.json, adds the voice
src/kit/               primitives: palette, font gate, ticks, brackets, counter, grain
src/shots/             one component per beat, no shared layout
public/fonts/          Alexandria variable
public/rn002/voice.mp3 the approved narration
BEATMAP.md             timecodes, what each beat does, and the rules
```

## Fonts

Alexandria is a variable font, so the weight has to be set on the axis as well as on
`font-weight`. `alex()` in `src/kit/palette.ts` does both, and `FontGate` holds the first
frame with `delayRender` until the face is loaded. Latin monospace (JetBrains Mono) is
imported from `@fontsource` so it does not depend on what the runner has installed.
