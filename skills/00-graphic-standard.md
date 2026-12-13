# 00 · Graphic standard

Set 13 Dec 2026, after the owner rejected our cut as flat and hand-made. This file carries the same weight as `00-motion-rules.md`. Where it disagrees with an older line in `00-motion-rules.md` or in a style file, **this file wins and the older line is due a rewrite**.

## What he rejected, by name

- Collage, sticky notes, scribble, torn paper, doodle arrows.
- Flat rectangles: one fill, no edge, no shadow, standing in for an object.
- A beat that is only type on a solid field.

## The standard

- **Every graphic is a dimensional panel.** It has a surface, an edge, a cast shadow and one light direction. It is an object on a field, not a rectangle with a colour.
- **Depth comes from a soft shadow**, sized by the object and falling under it. A hard ink offset is still legal for type, never as the only depth on a panel.
- **A panel holds real content.** A real screenshot, a number, a chart, a list, a map, a generated UI mockup. A panel with nothing in it is decoration and comes out.
- **The camera never parks.** Every beat carries a slow push, pull or drift. Nothing sits at 1.0 for a whole beat.
- **Every still carries overlay motion.** On any held image: a highlight travelling, a marker line drawing, a label landing, a mask edge crossing. A held image with nothing moving over it is a still, and stills are rejected.
- **One light direction for the whole video.** Every shadow falls the same way.
- **Panels sit on something.** A field with its own surface, or the shadow they cast onto it. Nothing floats on nothing.

## Numbers

- Panel corner radius 18 to 28px, edge 1 to 2px.
- Shadow: y-offset 18 to 40px, blur 40 to 80px, ink at 0.12 to 0.22 opacity. No coloured glow.
- Camera: 1.00 to 1.04 across a beat, continuous. Never a jump.
- Overlay motion on a held still: something moving at least every 0.6s.

## The four checks, every beat

1. Does every graphic have a shadow a real light source would produce?
2. Is any frame only type on a flat field? If yes, it is the rejected look.
3. Does anything hold for longer than 0.6s with nothing moving over it?
4. Does the camera sit at exactly 1.0 for a whole beat?

A beat that fails one of these is not shipped, whatever else it gets right.

## Collisions this file creates, still to be settled by the owner

- `00-motion-rules.md` "Not applied" bans colour grade, grain, vignette and glow; the reference study uses a graded, textured surface. Grading is not the same as the banned five-layer stack, but the wording needs to change.
- `01`, `02`, `04` and `05` were rewritten to this file on 13 Dec 2026: the surface rule now requires a dimensional panel, the footage rule allows mockups of the real interface, and the camera rule replaced "camera locked". `03` and `06` were retired instead, because collage and hand-drawn scribble are the look that was rejected.
- `colours.ts` `SURFACE_RULES` carried the old flat wording and is read by a build, so it was brought in line on 13 Dec 2026. It is the copy that wins in practice, which is why it is now the same text as this file rather than a summary of it.
