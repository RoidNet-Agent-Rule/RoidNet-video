# 12 · GSAP inside Remotion

> **Status, 13 Dec 2026:** in the current build GSAP is used for easing only, through `gsap.parseEase`, and no timeline is seeked inside a composition. The bridge below is kept because it is the correct way to do it if a beat ever needs a real timeline, and because getting it wrong is silent. `00-motion-rules.md` holds the decision.

GSAP is allowed for orchestration we cannot express cleanly with `interpolate`: long nested timelines, per-character text reveals, SVG draw-on. Everything else stays native. Remotion owns time; GSAP only computes state.

## The bridge
- Build the timeline once, paused, in a ref. Seek it every frame: `tl.seek(frame / fps)`.
- Never `tl.play()`, never a ticker, never `requestAnimationFrame`.

```tsx
const frame = useCurrentFrame();
const { fps } = useVideoConfig();
useEffect(() => { tlRef.current?.seek(frame / fps); }, [frame, fps]);
```

## Bans, each one breaks determinism
- `Date.now()`, `setTimeout`, `Math.random()`, `gsap.utils.random()`. Use a seeded value: `const r = (i) => { const x = Math.sin(i * 7919) * 10000; return x - Math.floor(x); }`.
- `onUpdate` callbacks that accumulate state, Draggable, Observer, ScrollTrigger, Inertia.
- Measuring the DOM per frame. Measure once at build time.
- Text measurement before fonts load: wrap in `delayRender()` and release with `continueRender()` after `document.fonts.ready`.

## When not to use it
- One property over a known range: `interpolate()` with an easing.
- Springs: Remotion's `spring()`.
- Counters and progress bars: pure maths.
- Anything `10-kinetic-recipes.md` already says how to build.

## Licensing
- GSAP and every plugin are free to use since 2024. SplitText, DrawSVG and MorphSVG need no paid tier.

## Source
- notedit/happy-skills, `skills/video/gsap-animation/SKILL.md` and `rules/remotion-integration.md`
