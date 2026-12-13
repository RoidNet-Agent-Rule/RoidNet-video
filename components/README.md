# Components

Small, usable pieces taken from the reference skills. Every one reads its colours and faces from `colours.ts` and `theme.ts`; none of them writes a hex value.

| File | What it is | Beat it is for | Source |
|---|---|---|---|
| `GridBackdrop.tsx` | line or dot grid field, two-gradient technique, optional slow drift | a light beat that needs texture behind a framed value | toolsti.com/grid-patterns |
| `SplitWords.tsx` | mask rise with 110ms word stagger and an optional cyan chip on one word | any claim line in the kinetic register | video-shotcraft + LottieFiles, written to our rules |
| `MetricPanel.tsx` | measurement panel: Mantine card, progress bar, Recharts area chart, draw-on driven by the frame | the speed and measurement beats, where a figure has to read as measured | `15-libraries.md` |

## Using them on a dark beat

`GridBackdrop` takes `onDark` and flips the field to ink with paper lines. `SplitWords` takes `color` and defaults to ink, so on a dark field pass `color={PALETTE.paper}` or the words vanish into the field. The chip stays cyan with ink text either way.

## Rules for anything added here

- Import colours from `theme.ts` (`PALETTE`, `ACCENT`, `HIGHLIGHT`). No literal hex in a component.
- Everything is a pure function of `useCurrentFrame()`. No `Date.now()`, no `Math.random()`, no timers.
- Durations come from `fps`, never from a magic frame number.
- One component does one thing. If it needs a second accent, it is two components.
