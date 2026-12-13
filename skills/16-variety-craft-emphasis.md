# 16 · Variety, motion craft and word emphasis

> **Superseded on colour and motion, 13 Dec 2026.** Violet/purple, sheen and light sweeps, and camera shake are banned. `SKILL.md` at the repo root is the doctrine and wins wherever this file disagrees.

Three notes from the owner after he signed off on speed (13 Dec): vary more, make the movement
much more beautiful, and push some words louder than their line. Speed is settled at v9 and is not
the complaint. Everything below is a build rule, not a mood.

## 1. Variety budget

The v9 count was four light backgrounds plus one ink beat, seven entrances, hard cuts and eight
panel shapes. That is the floor, not the target.

- **Backgrounds: at least six treatments in a piece of 25-35s**, and no two consecutive beats share
  one. The set to draw from: dot grid; warm wash with a violet bloom; diagonal hairlines; large
  violet dots; ink field; a single huge ghost numeral or word behind the content; a paper field with
  a moving light sweep. Vary scale as well as pattern: a 26px dot field and a 54px dot field read as
  two different backgrounds.
- **Entrances: at least eight kinds, never twice in a row, and never the same kind twice in the
  same position in the piece.** The library: slam (scale 1.7 to 1), rise (clip reveal from below),
  drop (from above, back.out), side (from the trailing edge), mirror (scaleX flip), pop (back.out
  from 0), flip (rotateX 90 to 0), mask-wipe (a paper panel sliding off the glyphs), track-in (the
  letterspacing closes while the size settles), split (line halves part to reveal the word).
- **Exits: keep hard cuts as the default**, and add a second exit for contrast on maybe one beat in
  four: a fast push-through where the content scales to 1.08 in 0.10s while a paper panel wipes in
  from the leading edge. Still zero holds.
- **Shape treatments: at least six distinct containers per piece**, and a container may not repeat
  in adjacent beats. Windows, split pairs, bars, a ring, dials, a control panel, a strip, a stack of
  cards at slight angles, a single number in a pill, the end card. The same rounded rectangle with
  new text six times is the failure mode he names.

## 2. Motion craft: what makes it beautiful, not just fast

Fast plus careless reads cheap. These are the moves that separate the two, all of them free in time
because they happen inside the same 0.18-0.20s entrance:

- **Overlap, never sequence.** Element B starts before element A finishes, by 40-60% of A's
  duration. A line of three words that arrive one after another looks like a slideshow; three words
  that overlap look alive.
- **Anticipation.** A shape that will move right starts 6-8px left for 3 frames. It costs 0.1s and
  it is the single cheapest way to look professional.
- **Overshoot then settle.** back.out(1.6-1.9) on arrivals, then a 4-frame settle. Never linear,
  never a long sine.
- **Follow-through.** Whatever trails an element (its shadow, a bar under it, a chip beside it)
  arrives 60-90ms late and settles 2 frames after its parent. Nothing arrives in lockstep.
- **Weight.** Heavier or larger elements move slower and settle harder (expo.out, 0.26s); small
  elements snap (0.14s). Equal durations for unequal things is what reads as mechanical.
- **Arcs, not straight lines.** A chip that drops in travels a slight arc, not a vertical line.
- **Camera answers the content.** The camera move and the panel move should not be identical: if
  the panel rises, the camera pushes in slightly, so the frame and the content move against each
  other. That is the difference between a zoom and a shot.
- **Exit craft.** The last 2 frames before a hard cut should be the fastest motion in the beat, so
  the cut lands on momentum rather than after a stop.
- **Shadow and scale together.** As an element arrives, its shadow spreads and softens; a shadow
  that pops on at full size is the tell of a mockup.

## 3. Word emphasis: the device

One word per line can read louder than the rest. The rule set:

- **One per line, maximum.** Two emphasised words cancel each other.
- **Chosen by the voice, not by grammar.** The word carrying the claim or the number: «ثانية»,
  «ربع», «أبطأ», «ثانيتين». When the read stresses a syllable, that word gets it.
- **Never the same word position twice in a row.** Front, middle, end, front again.

**The device: the punch.** The emphasised word is set 22% larger than its line, arrives 60ms before
the rest of the line with back.out(1.9) from 0.86 to 1.0, carries the accent colour, and gets a 4px
accent bar that lands under it 70ms later and settles in 2 frames. Its line box is pre-reserved at
the larger size, so the line never reflows when it lands. Cost in time: zero, it happens inside the
entrance.

Three variants, used in rotation so it does not become its own repetition:

1. **Punch** - scale + accent colour + underline bar. The default for a claim word.
2. **Landing** - the word arrives last instead of first, dropping in from 1.18 scale with back.out,
   while a paper chip slides under it as a ground. Use when the word is the payoff of the line.
3. **Number punch** - only for numbers: the digits count up in 0.24s, the unit stays small, and the
   whole number does a 1.0 to 1.05 to 1.0 pulse in 3 frames on landing. Use once per piece at most.

On the ink beat the accent flips to cyan; on paper it is violet. Lemon stays a bar only, coral stays
for the single shock moment in the piece.

## Checklist additions

Add to the acceptance gate: at least six backgrounds, at least eight entrance kinds, at least six
shape containers, one punched word per line maximum, and no two consecutive beats sharing a
background, an entrance kind or a container.

## 4. Libraries, not hand-drawn shapes

The owner's rule: graphics are built with the libraries installed in the repo, not with hand-drawn
SVG. Inside the Remotion compositions:

- **Recharts** for anything chart-like: bars, a draining bar, a comparison. Animations off; the
  chart is driven by the frame, not by its own timers.
- **Mantine** for panels, stat blocks, switches, chips, badges, textareas and buttons. The theme is
  overridden at the provider with our palette, zero radius and no default shadow, so nothing arrives
  with Mantine's own look.
- **Lottie** for looping motion only, played frame-deterministically. Never on its own clock.
- **Tailwind** for layout, compiled to static CSS at build time. Layout only, never colour.

The palette and surface rules do not bend because a library has defaults. If a library cannot be
made to sit in our surface, it is the wrong library for that beat.
