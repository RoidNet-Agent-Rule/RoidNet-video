# RoidNet logotype, vector reconstruction

**Status: fitted to 0.882 against the 512 master, NOT yet approved by the owner. Do not use in a cut until he signs it off.** The logo of record is still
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

## The variants, and the job each one does

Four colourways. Pick by the field the mark lands on, not by taste.

| File | Field | Job |
|---|---|---|
| `roidnet-logo-colour-navy.svg` | dark | The official lockup: blue "Roid" + white "Net" on the navy field. The tile, the end card, the avatar. |
| `roidnet-logo-colour-transparent.svg` | dark | The same blue + white with no field of its own, for anywhere the dark ground is already there. Not for paper: white on cream is 1.18:1 and the "Net" disappears. |
| `roidnet-logo-colour-paper.svg` | light | Blue "Roid" + ink "Net" on nothing. **The film's asset.** Chosen under his instruction of 13 Dec to rebuild the mark so it works in whatever colour the situation needs; blue + ink keeps the two-tone reading that makes the mark and every letter is legible on paper (2.49:1 and 16.06:1). |
| `roidnet-logo-mono-black.svg` | any | One colour, black. Print, single-colour surfaces, stamps, faxes, anything that cannot hold two inks. |
| `roidnet-logo-mono-white.svg` | dark | One colour, white. Single-colour on a dark ground. |
| `roidnet-logo-currentcolor.svg` | any | Inherits `currentColor`, so a render or a page can tint it at the point of use. For anything not covered by the four colourways. |

Rules that go with them:

- **On paper, never the blue + white file.** That is the mistake the old wordmark made and it is why the paper colourway exists.
- **The two-tone reading is the mark.** Do not collapse "Roid" and "Net" to one colour unless the surface forces it; if it does, mono black, not a tint of blue.
- **No recolouring by tint.** The colourways above are the allowed states. `currentColor` is for a surface we do not own, not a licence to invent a fifth.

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

## Stroke weight, measured (pass 2)

Measured on the master at three places per glyph, as ink band widths, against the same probes on the
vector:

| Probe | Master | Vector (pass 1) | Correction |
|---|---|---|---|
| `<` at y41 | 11 | 13 | bracket 2px too heavy |
| `R` stem at y55 | 12 | 11 | 1px light |
| `R` bar at y12 | 52 | 51 | agrees |
| `o` ring at y41 | 12 / 15 / 12 | 17 / 13 | ring reads heavy, slash band narrow |
| `i` stem at y41 | 12 | 11 | 1px light |
| `d` stem at y8 | 12 | 11 | 1px light |
| `d` bowl at y41 | 12 | 11 | 1px light |
| `N` left at y20 | 11 | 15 | diagonal merging into the stem |
| `e` left at y41 | 11 | 11 | agrees |
| `t` stem at y20 | 11 | 10 | 1px light |
| `t` bar at y30 | 32 | 31 | agrees |
| `/>` slash at y80 | 8 | 9 | 1px heavy |

So the weight error was **not uniform**: the letter strokes were 1px light, the brackets and the slash
1-2px heavy. Correcting the letters to 12 took the lockup from 0.692 to 0.697, which is the honest
measure of what weight was worth. **The remaining error is shape, not weight**: the `R` bowl's radius,
the `e` aperture, the `o`'s slash angle and gaps, and the `N` diagonal are each a separate coordinate
fit, and no global weight change moves them.

The brackets were left at their pass-1 weight, because thinning them to match the master measured
worse overall (0.709 against 0.771 for the `<`), which means their error is in the geometry of the
chevron, not its thickness.

## Pass 3: the four coordinate fits, and where the lockup now sits

Each glyph was fitted separately by coordinate descent against the master's ink mask, at the logotype's
native 450x82, and the whole lockup was re-measured after each one.

| Glyph | Pass 2 | Pass 3 | What moved |
|---|---|---|---|
| `R` | 0.64 | **0.92** | bowl radius and the height it closes at, shoulder x, leg start and end |
| `N` | 0.80 | **0.92** | diagonal start moved right off the stem, end pulled in, stems re-seated |
| `t` | 0.82 | **0.97** | stem x, crossbar height, foot |
| `i` | 0.85 | **0.95** | stem x, dot centre and radius |
| `d` | 0.82 | **0.90** | bowl left, top and bottom, stem |
| `o` | 0.85 | **0.85** | ring centre and radius, dot, slash start and end, both gap angles |
| `e` | 0.80 | **0.82** | centre, radius, bar height |
| `<` | 0.77 | **0.77** | chevron thickness only; the geometry is still a plain polygon |
| `/>` | 0.77 | **0.77** | chevron and slash, same limit |
| **lockup** | 0.70 | **0.876** | |

The two brackets are now the weakest elements at 0.77 each. Their error is not weight and not position:
it is the chevron's inner geometry, which is drawn as a simple polygon where the master's arms have a
slightly different inner cut. That is the next thing to fit.

Measured at 900px with both images resampled the same way, whole-lockup agreement is 0.848, which is
the number the side-by-side image reflects.

## Pass 4: the bracket inner cut

The two brackets were the last weak elements, and their error was where you said it would be: the inner
cut, not the weight and not the position. Both were plain polygons whose inner arm met the outer arm at
a single vertex; the master's arms are cut so the inner edge runs at a different angle from the outer.

Fitted by adding four parameters (inner apex x, inner arm y, arm end x, and the outer tip height) and
running coordinate descent on each bracket alone:

| Element | Pass 3 | Pass 4 |
|---|---|---|
| `<` | 0.772 | **0.874** |
| `/>` | 0.769 | **0.778** |
| **lockup** | 0.876 | **0.882** |

The `<` moved a long way: the outer tip is taller than I had it (31 against 29.25) and the arm ends at
x32.75 rather than 30, which is what closes the wedge at the top and bottom of the bracket.

The `/>` did not move, and it is the honest limit of the construction. Its error is not the chevron's
inner cut but the way the slash and the chevron overlap in the master: at y20 the two merge into one
run, so the master's chevron is *behind* the slash and the two shapes are drawn as one mass. A stroked
chevron drawn as two segments measured 0.779 against the polygon's 0.778, so it is not the shape of the
stroke either. The next thing to try is drawing the chevron and the slash as a single union path.

Final state of the fit: lockup **0.882**, `<` 0.874, `/>` 0.778, `R` 0.92, `N` 0.92, `t` 0.97, `i` 0.95,
`d` 0.90, `o` 0.85, `e` 0.82.

## Why the paper colourway exists (added 13 Dec 2026)

Checked on the field the film actually uses, warm paper `#EFECE6`, at 900px:

| Variant | What happens on cream |
|---|---|
| `roidnet-logo-colour-transparent.svg` | **the white "Net" disappears.** White on cream measures 1.18:1, so the mark reads as "Roid" plus brackets. This is the same failure the 180x33 wordmark has. |
| `roidnet-logo-mono-black.svg` | legible (16.06:1) but it loses the two-tone reading that makes the mark |
| `roidnet-logo-colour-paper.svg` | blue "Roid" at 2.49:1 and ink "Net" at 16.06:1, so the two-tone reading survives and every letter is legible |

So the transparent full-colour variant is the **dark-field** asset, not the film's asset. On paper the
film should use `roidnet-logo-colour-paper.svg`, which is the same geometry with the white group
replaced by ink `#0B1020`.

This is a colourway, not a redraw: no coordinate changed. It is **decided, not open**: his instruction
of 13 Dec was to rebuild the mark so it can be used in whatever colour the situation needs, with a
background and without one, which delegates the colourway. On paper the film uses this file; blue +
white stays the dark-field asset.
