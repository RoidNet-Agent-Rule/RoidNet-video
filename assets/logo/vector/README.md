# RoidNet logotype, vector reconstruction

**Status: work in progress, NOT approved, do not use in a cut yet.** The logo of record is still
`../roidnet-wordmark.webp` (180x33) and the 512 square master in this folder. The producer has been
told to use the 512 tile at 200px; that stands until the owner approves a vector.

## Why this exists

The only logo in the project was a 180x33 raster, which caps the mark at 180px on a 1080 master, and
the owner wants a master that can be used at any size and recoloured. No vector exists: the site serves
the same raster, its media API is closed, and there is no `.ai` anywhere reachable.

## What this is

A **geometric reconstruction fitted to the 512 master**, not a trace and not a redesign. Every path
coordinate sits on a stroke centreline measured from the master's ink bands; the letterforms are
rebuilt from primitives (rings, arcs, straight strokes, rounded bowls). It carries paths only, no font
dependency and no embedded raster, and the viewBox is tight to the artwork: `0 0 450 82`.

## The five variants

| File | What it is for |
|---|---|
| `roidnet-logo-colour-transparent.svg` | the default: blue "Roid" + white "Net" on nothing, for navy or dark fields |
| `roidnet-logo-colour-navy.svg` | the official lockup look: the same art on the navy field, `#052C4A` |
| `roidnet-logo-currentcolor.svg` | one colour from `currentColor`, so any tint can be applied at render time |
| `roidnet-logo-mono-black.svg` | single colour black, for a light field |
| `roidnet-logo-mono-white.svg` | single colour white, for a dark field |

`roidnet-icon-512.webp` is the master the vector was fitted against, kept beside it as the reference.

## How far the fit got (13 Dec 2026, first pass)

Pixel overlap (IoU) against the 512 master, per glyph, at the logotype's native 450x82:

| Glyph | IoU |
|---|---|
| `<` | 0.77 |
| `R` | 0.64 |
| `o` + `i` | 0.52 |
| `d` | 0.81 |
| `N` | 0.78 |
| `e` | 0.71 |
| `t` | 0.82 |
| `/>` | 0.70 |
| **whole lockup** | **0.69** |

Known differences, from the overlay: the `N`'s diagonal starts further left than the master's, the `e`
is about 2px short of the master's right edge, the `o`'s slash leaves at a slightly different angle and
its wedge gaps are approximated, and the `R`'s bowl junction is softer than the original's. None of
these are settled; the next pass is a per-glyph coordinate fit.

## The measurement the reconstruction was built from

The master is 512x512 with the logotype occupying x31-480, y209-290 (450x82). Glyph boundaries and the
structure that makes each one custom:

- `<` x0-32, y12-69, stroke ~9 perpendicular, ends cut vertically.
- `R` x42-100, y6-74: top bar y6-17, right shoulder x85-99 down to the bar at y30-41, bowl bar from
  x44 to x95, lower stem x42-53 from y38 to y74, leg from (76,41) to (98,74). The counter is **open on
  the left** between y17 and y38, which no stock R does.
- `o` ring x105-160, y18-64: outer r 27.5, stroke 12, mid r 21.5, centre about (133,41); solid dot
  r 7 at (133,45); a slash from the dot out to (160,17); wedge gaps in the ring at the lower-left and
  where the slash leaves.
- `i` stem x168-179 from y25 to y74, dot is a **ring** centred (173.5,10), outer r 10, stroke 5.
- `d` x186-239, y5-74: bowl left x186, top y22-28, bottom y70-74, right side is the stem x228-239
  rising to y5.
- `N` x248-313, y5-75: stems x248-258 and x303-313, diagonal between them.
- `e` x322-371, y22-74: centre about (346.5,48), outer r 24.5, stroke 10, crossbar y45-50, open at the
  lower right.
- `t` x375-407, y11-73: stem x381-391, crossbar y30, foot to x407.
- `/>` x410-449, y3-81: slash from (431,3) to (413,81) stroke 8, chevron apex (449,41) with vertical
  end cuts at x417.
