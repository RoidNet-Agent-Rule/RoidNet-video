# Imagery method: vector UI and real captures

How the reference gets its professional look, and how we build the same way in our stack. This is a note, not a rule file; the rules it produces live in `skills/00-graphic-standard.md` and `skills/11-ui-capture-motion.md`.

## The finding

That piece uses **no photographs and no generated pictures at all**. Its imagery is exactly two kinds:

1. **UI drawn in code, as vector.** Panels, windows, rows, chips, bars, counters, the cursor. Everything that is not a capture is drawn.
2. **Real screenshots and real recordings of real pages.** The GitHub page, the project rows, the site itself.

All motion is laid over those two. Nothing is a flat drawn shape standing in for an object, and nothing is a compressed photograph standing in for evidence. That is the whole method, and it is why the piece reads as software someone uses rather than as a deck about software.

## How we build it

- **Vector UI inside the composition.** Anything that is an interface and is not a real capture is built in JSX and CSS, in the composition, from the palette tokens. Never a PNG of a UI. `components/GridBackdrop.tsx` and `components/SplitWords.tsx` are the pattern: a component, tokens, no hex.
- **Real captures for anything real.** If a beat claims something about roidnet.com or a real product, it is a real recording made with `rec.mjs` against the live site, three passes: normal, scroll, throttled. The clips in `assets/clips/` are exactly that.
- **The image tools are the exception, not the default.** The production agents have an image generator and an image editor (image create, image edit) and they exist for the one case that is neither UI nor capture: a photograph, a texture, an object in the world. When a beat genuinely needs one, generate it, keep it in `assets/images/`, and say in the commit what beat it is for. Never a stock photo, never a generated person, and never a generated picture of an interface we could have drawn.
- **Panel chrome is code.** Radius, hairline edge, layered shadow and the window chrome are CSS on the panel, not a baked image, so a panel can change size, content or state without a redraw.

## Why vector wins here

- **It stays sharp at any camera zoom.** Our camera pushes 1.00 to 1.04 and the reference jumps a word to display size and lets it bleed off the edges. A raster UI softens the moment either happens; vector does not, at any scale.
- **It is deterministic.** The same frame renders the same pixels. A raster scaled by a fractional factor can resample differently between machines and Remotion versions.
- **It can be edited by the next person.** A colour change is a token, a label change is a string. A PNG of a UI is a redraw.
- **It carries real type.** Text in vector UI is text in our own faces, so it matches the rest of the cut instead of approximating it.

## The line not to cross

Vector UI is not a licence to draw a fake product. A panel that shows numbers we do not have, or a screen we never built, is a fabricated interface and it is worse than a capture. If the thing is real, capture it. If it is a mockup, mock up the interface that exists, with the real states.

## Sources

- The finding comes from the owner's frame-by-frame pass of the reference, recorded in `reference-study-2026-12-13.md`.
- The capture method comes from `rec.mjs` and `rec2.mjs`, and from `skills/00-motion-rules.md` "Tools we build with".
