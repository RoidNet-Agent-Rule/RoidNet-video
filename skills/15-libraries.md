# 15 · Libraries: components, charts, animation

What we surveyed, judged on three things only: does it render as plain HTML/CSS or SVG inside a React tree so it can sit in a Remotion composition, is the licence clean for commercial video, and does the output hold up at 1080x1920 on a phone. Ease of use was not a criterion.

## What we installed

**Recharts 3.11.3, MIT.** Charts as plain SVG, no CSS framework, no animation unless you ask for it. This is the pick that matters most, because the speed and measurement beats need real data graphics. `isAnimationActive={false}` plus a frame-driven clip is deterministic.

**Mantine 9.9, MIT.** Components as plain HTML/CSS: cards, tables, badges, progress, dialogs, tabs. It ships its own stylesheet and needs no Tailwind. Use `withinPortal={false}` on anything modal-like, because a portal renders outside the composition and never appears in the frame.

**@remotion/lottie, MIT.** Vector animations seeked by the frame. See `14-lottie.md`.

## What we judged and did not install

| Library | Licence | Why not |
|---|---|---|
| shadcn/ui and its blocks | MIT | Needs Tailwind and a CLI that writes source into the tree. The components are fine, but they are a build decision, not a drop-in, and our compositions are inline-styled today |
| Aceternity UI | Paid Pro licence, free tier per component | Tailwind, and the good half is behind a purchase. Commercial terms are per purchase, so it is a budget question before it is a design question |
| Magic UI | MIT | Tailwind. Beautiful marketing components, but they are hero sections and buttons, not the panels and charts our beats need |
| Motion Primitives | MIT | Built on Motion plus Tailwind, and its whole point is interaction. Interaction is invisible in a rendered video |
| Kokonut UI | Free plus Pro | Tailwind, AI-chat components. Narrow for us |
| Origin UI, HextaUI, HyperUI, 21st.dev | MIT or per-author | All Tailwind-first component galleries. Good source of ideas, wrong transport for a Remotion tree without adding Tailwind |
| Tremor | Apache 2.0 | Tailwind, and its charts are Recharts underneath, so it adds a wrapper and a framework for no new drawing power |
| DaisyUI, Flowbite, Preline | MIT (Preline adds a Fair Use licence) | Tailwind or its own plugin pipeline. Flowbite and Preline are also built for interactive page behaviour |
| HeroUI | Apache 2.0 | Tailwind, and it wants a provider and theme layer for behaviour we do not render |
| Radix primitives | MIT | Unstyled and portal-based. The value is accessibility behaviour, which a video cannot show, and the portals are actively wrong in a composition |
| Framer Motion / Motion | MIT | Time-based. Fine in a browser, not deterministic in a frame renderer unless every value is driven from `useCurrentFrame`, at which point it is just maths we already write |
| anime.js | MIT | Time-based, imperative, no React tree. Same verdict as Motion, with more wiring |
| Rive | MIT runtime, free editor tier | The most capable of the lot: state machines, real vector rigging, small files. But the runtime advances on its own clock, and frame-accurate output needs the low-level `canvas-advanced` API with manual `advance()` per frame. Worth a spike, not a silent adoption: the determinism claim has to be proven on a still before it goes into a cut |
| LottieLab | Paid editor tiers | An editor, not a runtime. The export is a Lottie file, which `@remotion/lottie` already plays |

## The verdict on the animation routes

- **Lottie** is the safe vector animation: it is data, it seeks by frame, and the licence question is per file rather than per tool.
- **Rive** is the leap, if the determinism holds. It is the only one on this list that can make an interface look expensive with real motion design behind it. Spike it on one beat before promising it.
- **SVG by hand plus GSAP easing** is what we already do, and it is not a compromise: it is the only route where every value is ours.

## Rules, so this does not become bloat

- These libraries are for looking like real software. They are not a licence to build a fake product: every panel still holds real content, real numbers, real states (`00-graphic-standard.md`).
- A library that needs Tailwind is a build decision. Adding Tailwind to this project is allowed, but it is a separate, deliberate commit, not a side effect of pulling in a component.
- Nothing time-based goes into a composition. If a library animates on its own clock, either it is disabled or it does not come in.
- Portals are banned inside compositions: if it renders outside the frame, it is not in the video.

## Working example

`components/MetricPanel.tsx`: a measurement panel with a Mantine card, a Mantine progress bar and a Recharts area chart, the draw-on driven by `useCurrentFrame`. That is the pattern for every data beat.

## Tailwind: installed and proven (13 Dec 2026)

The Tailwind-first galleries above are unblocked. The earlier attempt failed for one reason, and it
was not Tailwind: Remotion does not read `postcss.config.js`. The PostCSS path has to be injected
through the bundler's webpack override, which is what `@remotion/tailwind-v4` does.

**How it is wired.** `tailwindcss 4.3.5` with `@remotion/tailwind-v4 4.0.549`, both devDependencies.
In the bundle call:

    import { enableTailwind } from '@remotion/tailwind-v4';
    await bundle({ entryPoint: './reel.jsx', publicDir: '.', webpackOverride: enableTailwind });

`enableTailwind` is a webpack config transformer, not a factory: it is passed by reference and never
called. Calling it throws `Cannot read properties of undefined (reading 'watchOptions')`, because it
expects the current configuration as its argument.

**Preflight off, without a config file.** v4 configures through CSS, so there is no
`tailwind.config.js`. `components/tailwind.css` imports the theme and the utilities only:

    @layer theme, base, components, utilities;
    @import 'tailwindcss/theme.css' layer(theme);
    @import 'tailwindcss/utilities.css' layer(utilities);

Never `@import 'tailwindcss'`: that is the line that pulls preflight in. The palette and the panel
radius and shadow are declared once in `@theme`, so a component writes `bg-paper`, `text-ink/70`,
`rounded-panel`, `shadow-panel` and no hex value.

**Scoped to components.** That CSS file is imported by the components that use utilities and by
nothing else, so no utility and no reset reaches the rest of the composition.

**Proven, in this order:** a two-class probe (`bg-ink text-paper` renders as an ink field with paper
type), then the two components below, each rendered at 1080x1920 and looked at. Bundle time with
Tailwind is about 95s against 86s without it.

**Installed on the back of it:** `components/BentoGrid.tsx` (Magic UI's bento idiom) and
`components/RingStat.tsx` (Kokonut's metric-card idiom). Both frame-driven, no portals, no client
state.

**Panel fix in the same commit.** `MetricPanel`'s axis takes a 44px margin on both sides, so the
first and last x-axis labels sit inside the card instead of being cut by its edge. The draw-on
completes by frame 20, so frame 45 and the last frame render identically; the last frame is the one
that used to clip.

## Sources

Licences read from the npm registry on 13 Dec 2026; Aceternity, Magic UI, Kokonut, Motion Primitives and 21st.dev read from their own sites the same day.
