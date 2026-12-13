# 07 · Accent and element library (approved set)

> **Superseded on colour and motion, 13 Dec 2026.** Violet/purple, sheen and light sweeps, and camera shake are banned. `SKILL.md` at the repo root is the doctrine and wins wherever this file disagrees.

Ten treatments, approved 13 Dec 2026. This is the reference set, not a set of tests: any video draws from these, and the number is how we refer to them.

| # | Element | Colour | Field | Use it when |
|---|---|---|---|---|
| 01 | chip behind the key word | cyan `#19D3FF` | paper `#EFECE6` | default key-word accent |
| 02 | underline bar | lemon `#FFD84D` | warm paper `#F3EDE2` | the word matters but a chip is too loud |
| 03 | arrow and pointer | coral `#FF5C39` | cool paper `#E8EDF2` | pointing at a real thing on screen, shock beats only |
| 04 | corner brackets | violet `#6C3BFF` | near-white `#FAF8F5` | framing a value or a name, not the whole line |
| 05 | circled step badge | cyan `#19D3FF` | ink field `#0B1020` | a numbered step or a sequence |
| 06 | measurement bar with value | lemon bar, ink value | paper | a measured figure, the bar carries the proportion |
| 07 | divider rule with a label | violet `#6C3BFF` | cool paper | separating two claims in one beat |
| 08 | sticker and tag | paper sticker | cyan field `#19D3FF` | a label on a thing, a "new" mark |
| 09 | frame around a real capture | violet `#6C3BFF` | near-white | any real screenshot that needs to be seen as framed evidence |
| 10 | underline scribble | ink `#0B1020` | lemon field `#FFD84D` | a hand-made emphasis on the key word |

## Rules

- **One accent element per frame.** Two competing elements is the same mistake as two accent colours.
- **The element carries the key word or the evidence.** An element under the subtext, or framing nothing, teaches the wrong thing and was rejected twice in review.
- **Lemon is a bar or a scribble, never text.** Lemon text on paper measures about 1.2:1. It cannot be read.
- **Coral stays rare.** It marks a shock or a real failure, nothing else.
- **Fields rotate.** Paper, warm paper, cool paper, near-white, ink, cyan, lemon. A run of videos on the same field is a run of the same look.

Source in the repo: `accents.jsx`, rendered by `accents-render.mjs`.

## The punch treatment: `components/Emphasis.tsx`

The one word the voice stresses gets a hand-drawn mark, not a bar. A marker underline, circle or box
reads as a person emphasising a word; a straight bar reads as a UI label under a label. Approved on
the render 13 Dec 2026, and it replaces the straight accent bar (element 02) as the punch default.
Element 02 stays in the set for the cases where a clean rule is what the frame needs.

- **Variants:** `underline` (default), `circle`, `box`.
- **Colour:** `ink`, `violet` or `cyan` only. Anything else falls back to ink rather than inventing a
  colour that is not in the palette.
- **`progress`** runs 0 to 1 and comes from `useCurrentFrame`. No CSS keyframes, no transitions, and a
  fixed `seed`, so the hand-drawn wobble is identical on every render.
- **Sizing comes from `fontSize`, never from a pixel constant.** The stroke is 7% of the font size,
  and the underline sits below the rendered glyph box by a fifth of the font size. That clearance is
  measured from the box the glyphs actually occupy because Arabic descenders (ي ج ح ع) reach deeper
  than Latin ones: at 96px a fixed offset clipped them, and at 0.2em the line clears the two dots of
  the ي with a visible gap.
- **One per frame**, on the key word, same as every other accent element.

Proof on the render: `ثانية` underlined in ink, `0.23` circled in cyan, `التجربة` boxed in violet, all
three at progress 1.00, and the same frames at half progress show the stroke drawing on.
