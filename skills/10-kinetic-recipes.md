# 10 · Kinetic type recipes

The moves are named in `08-motion-vocabulary.md`. This is how each one is built, with the frame maths, so two people build the same move the same way. Colours and faces come from `colours.ts` and `theme.ts`; nothing here writes a hex or a font name.

## Frame maths, shared
- `const { fps } = useVideoConfig()`. Every duration below is frames, derived from ms.
- Entrance 260ms, exit 100ms, word stagger 110ms. The gap between beats is the cut, not a fade.
- Every interpolate clamps both ends, every spring uses the theme preset, no linear easing.

## R1 mask rise, the default line entrance
- Each word sits in a wrapper with `overflow:hidden` and one line-height of headroom, plus `padding-bottom` of about 0.12em so descenders are not clipped.
- Inner span: translateY 115% to 0, ease-out-expo, 8 to 10 frames.
- Words stagger 110ms; the last word of a line starts no later than 400ms after the first.
- This is the workhorse for every claim line. It is not the showpiece.

## R2 chip pop, the accent
- Chip scale 0.6 to 1 on an overshoot spring, 8 frames, starting 2 frames after its word lands.
- Padding and radius 0.14em, ink text on cyan. One chip per frame, on the key word only.

## R3 tracking shift
- Letter-spacing 0.06em to 0 while scale 1.06 to 1, over 12 frames. Reads as the word settling.
- Once per video, on the hero word only.

## R4 weight swap
- The same word twice, stacked: hero face fading in over 4 frames while the display face fades out.
- Use when the accent budget is spent and the word still needs weight. Cheaper than a chip.

## R5 line stack
- Two or three short lines enter from alternating sides, 60px, 8 frames, 2-frame stagger between lines.
- The block then holds. The next beat cuts; nothing animates out.

## R6 number punch
- The figure counts up over 12 frames, tabular digits so the width does not jitter, then a 2-frame scale to 1.04 and back.
- Never count longer than 300ms. The viewer reads the number, not the animation.

## R7 strike and correct
- The wrong word lands, a hard ink rule draws across it left to right in 6 frames, the right word lands 4 frames later in the accent.
- The rule is 6px, square ends. It is the only line we draw through type.

## Rules
- Two treatments per video minimum (`00`, rule three), and no move twice in a row.
- If two elements move on the same frame, one of them is decoration: stagger them.
- Every entrance has an exit, and the exit is 100ms.

## Source
- Vincentwei1021/video-shotcraft, `gallery/source` (typography and beat-cut moves)
- LottieFiles/motion-design-skill, `skills/motion-design/patterns/entrance-exit.md`, `multi-element.md`
- haidrrrry/claude-remotion-skill, `remotion-motion-graphics/SKILL.md` (craft mechanics only; its five-layer look is rejected in `00`)
