# 00 · Motion rules (apply to all six styles)

How motion is built in this house, in one place so the six style files stay about their own look. Read this, then the style file.

Why it is separate: this house ships flat, hard-edged surfaces. The Remotion craft rules below are what we kept from that skill. Its five-layer stack (background mesh, colour grade, grain, vignette, glow), its palettes and its font suggestions are rejected on purpose and must not creep back in.

## Rule one: fast

Every video, all of them, fast. This is about time, not colour, so it sits above everything and it does not bend the flat palette or the hard edges: fast motion, still surfaces.

- Short holds, quick entrances, exits faster still.
- No beat lingers past the moment the eye has read it.
- Cuts land on the voice, not after it.
- The stillness below is one or two frames of contrast, not a pause.
- If a beat feels comfortable, it is too slow.

## Rule two: the first two seconds

The first two seconds decide whether anyone watches. Checkable, not a mood:

- The hook is chosen from scored candidates, never drafted once.
- The strongest word or number is on screen in the first frame, not the second.
- Something moves at full speed inside the first 400 milliseconds.
- No logo, no intro, no title card before the hook.
- If the first two seconds could be removed without losing the viewer, they are the wrong two seconds.

## Rule three: vary, always

- **Every video uses at least two treatments from `07-accent-library.md`.** One treatment for a whole video is a rejected look.
- **The treatments must differ inside the video**, and differ from the video before it. Never the same treatment twice in a row across a run.
- **Vary the motion too**, from `08-motion-vocabulary.md`. A video that varies accents but repeats one move is still one note.
- **No move twice in a row inside a video**, and do not open two consecutive videos with the same move.
- Identity does not change with the variation: one palette, Almarai and Alexandria, flat fields, hard edges.

## Rules we actually apply

1. **Springs and eased curves, always clamped.** No linear interpolation anywhere. Every interpolate has an easing and clamps at both ends.
2. **Entrances move two or three properties together** (opacity with translate and scale, or mask with scale), staggered three to six frames between elements. Nothing enters simultaneously. **Every beat has an exit, and the exit is faster than the entrance** (about 10 frames against 20).
3. **Idle breathing** on anything that sits on screen longer than two seconds: a slow sine on scale or position, small enough that it reads as alive, not as movement.
4. **Rhythm is HIT, hold, build, HIT**, and the hold is one or two frames of contrast, not a pause. Contrast reads expensive; lingering reads amateur.
5. **Sound sits two to three frames before the visual lands.** Risers into cuts, bass on the cut. Early feels synced, late feels broken.
6. **Loudness:** two-pass loudnorm to -14 LUFS integrated, true peak at or under -1 dBTP. Measure with ebur128, do not assume.
7. **One theme object** holds colours, easings and spring presets. No hex value, easing or font name is written inside a composition; they come from `colours.ts` and `theme.ts`.
8. **Render, extract frames, look at them, fix, re-render.** Every time, before anything is delivered. A render nobody looked at is not a render.

## Numbers we use

- Frames, not seconds, and derived from `fps` from `useVideoConfig()`.
- Word stagger inside a line: 110ms. Beat entrance: 260ms. Transition: 300ms, hard in-out curve.
- Idle breathing period: 2 to 4 seconds, amplitude 0.5 to 1.5%.

## Not applied

- **The five-layer stack stays banned:** background mesh, grade overlay, film grain, vignette and glow all at once, on every beat. What the graphic standard allows instead, settled 13 Dec 2026: one restrained grade for the whole piece, one real texture layer, neither of them over type, no glow on the hero element. That is a surface, not a stack.
- Any palette other than the locked five, and any face other than Almarai and Alexandria.
- Ken Burns on stills: our stills are real captures inside panels, and a drifting capture implies a camera we did not have. The camera push happens on the panel, not as a drift across the capture inside it.
