# Patterns

Background patterns as our own files. The vocabulary comes from the Toolsti generators (grid, polka dot, waves, geometric, doodle, noise); the code is written here, in this repository, and nothing loads from their site at render time. The project renders offline.

## Rules

- **Palette only.** Paper `#EFECE6` field, ink, violet or cyan lines. No new colours, no gradient blends. A pattern is a tint of a palette colour, nothing more.
- **Opacity ceiling.** Lines and dots stay at or under 0.22 alpha. Above that the pattern starts competing with the type, which is the one thing that cannot lose.
- **Type wins the test.** Every pattern is shown with the same line over it before it is allowed into a beat. If the ink word is not instantly readable at 480px wide, the pattern is out.
- **A surface, not lighting.** These are CSS gradients and flat SVG strokes with no shadow of their own. A panel placed on one still casts its own shadow; the pattern never does.

## Files

| File | What it is | How to use |
|---|---|---|
| `grid-line.css` | two perpendicular linear gradients, 44px pitch | `.rn-grid-line`, or `--violet` |
| `grid-dot.css` | radial-gradient dots, 34px pitch | `.rn-grid-dot`, or `--violet` |
| `polka.css` | two offset dot layers, 96px tile | `.rn-polka` |
| `waves.svg` | six flat wave strokes | as a full-bleed image layer |
| `geometric.svg` | triangle rows | as a full-bleed image layer |
| `doodle.svg` | hand-drawn marks | as a full-bleed image layer |
| `noise.svg` | fractal noise at 16% | as a full-bleed image layer |

In a composition, a CSS pattern is one div with the class; an SVG is an `<Img src={staticFile('assets/patterns/waves.svg')} />` in the background layer, under the type.
