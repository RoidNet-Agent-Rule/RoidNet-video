# 14 · Lottie

Lottie is for the small animated things that would cost too long to hand-animate: icons, arrows, ticks, loaders, a small shape that reacts. It is not for the main graphic of a beat. Approved 13 Dec 2026 because it closes the "beautiful shapes" requirement fast.

## What it is not for

- **Never the main graphic of a beat.** That is still a panel with real content (`00-graphic-standard.md`).
- Never a photograph, a person, or a picture standing in for evidence.
- Never a decorative loop that plays under the whole piece for no reason. If it is not saying something on that beat, it is noise.

## The integration

- `@remotion/lottie`, the `<Lottie>` component, with the animation as data (`animationData`), not as a URL fetched at render time.
- Put the file in `assets/lottie/` and import the JSON, so the render never reaches the network.
- `playbackRate` scales the animation against the frame clock; `loop` repeats on the same clock. Nothing else about the animation is ours to control, which is the point.

```tsx
import { Lottie } from '@remotion/lottie';
import arrow from '../assets/lottie/arrow-down.json';

<Lottie animationData={arrow} playbackRate={1.2} loop style={{ width: 160 }} />
```

## Determinism, the same discipline as GSAP

- **Nothing time-based.** No `lottie-web` with its own renderer, no `requestAnimationFrame`, no autoplay, no CSS animation on top.
- **Everything seeks off the frame number.** `<Lottie>` is driven by `useCurrentFrame()`; the same frame always renders the same vector state.
- **No network at render time.** The JSON is in the repo; a URL is a render that can fail on a different day.
- **Fixed duration.** An animation whose length does not divide into the beat leaves a frozen tail; check the length against the beat and set `playbackRate` so it lands.

## Where the animations come from, and the licence rule

This is commercial work, so the licence decides, not the look.

- **LottieFiles**, free library: free animations are covered by the **Lottie Simple License**, which allows commercial use and editing without attribution, but not reselling or redistributing the animation itself as a standalone asset. Premium animations on the same site are a paid licence and are not free just because they are on the same page.
- **IconScout**: per-asset licences. Some are free with attribution, some are premium. Read the asset's own licence line, not the site's summary.
- **Lordicon and similar icon sites**: usually attribution-bound on the free tier. Attribution in a rendered video is awkward, so treat them as not free unless the licence says otherwise.

**The rule:** open the asset's own licence before downloading, and record it in `assets/lottie/README.md` with the source URL, the licence name and whether attribution is required. If the licence says personal use only, or if it cannot be read at all, the animation does not come in. A free Lottie library is not a licence; the individual file is.

## Checkable

1. Is the animation saying something on this beat, or decorating it?
2. Is its licence recorded in `assets/lottie/README.md` with a source URL?
3. Is the JSON in the repo, with no fetch at render time?
4. Does it finish inside its beat, or does it leave a frozen tail?

## Source

- `@remotion/lottie` documentation for the component contract.
- LottieFiles, "Lottie Simple License" (FL 9.13.21) and "Animation Licensing on LottieFiles", read 13 Dec 2026.


## What we proved on the render (13 Dec 2026)

The asset is `assets/lottie/gatin--smoke.json`, a 800x800, 25fps, 3.2s cat, and the proof is a
1080x1920 composition, not a browser preview.

- **Frame-driven, no wall clock.** `@remotion/lottie` seeks lottie-web to `frame / fps` on every
  render, inside a `Freeze`, with no autoplay and no requestAnimationFrame loop of its own. The same
  frame rendered three times (once in the normal pass, twice as separate render calls) came back
  byte-identical: md5 `069d6cda653ceac7d2e2600e32d4d113`.
- **The animation's own duration is respected.** At 30fps, an 18-frame `<Sequence>` is a 0.6s beat.
  Inside it the 3.2s animation shows its first 18.75%, and a still at frame 17 is the same picture as
  the unconstrained copy at frame 17: the beat cuts the animation, it does not stretch it.
- **Recolour without touching the file.** `recolour` in `components/LottieMark.tsx` walks a copy of
  the loaded data, sets every fill and stroke to a colour from `colours.ts` and the solid background
  to paper. The JSON on disk is never edited. Two traps, both hit and fixed: keyframed colours are
  arrays of `{t, s}` objects rather than a flat array, and this asset stores channels as 0-255
  integers, so 0-1 floats render everything black.
- **It does not fight the renderer.** No setState during render, nothing keeps asking for frames.
  Bundle time with Tailwind in place: 117-177s on the build server under load, against 86-95s
  without Tailwind.

`<Sequence>` defaults to an `AbsoluteFill`, so a Lottie inside a card needs `layout="none"` or it
escapes the panel and lands in the corner of the frame. That one cost a render to find.

Known limitation, next thing to build: this asset's background is itself a fill, so one target colour makes subject and background the same colour. A usable panel needs a per-layer map (background to paper, subject to ink or cyan).

