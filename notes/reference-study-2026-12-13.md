# Reference study, 13 Dec 2026

The TikTok the owner set as the standard, measured frame by frame. This is the evidence behind the frame rules and the measured gates in `SKILL.md`; the numbers are the target, not an opinion.

## The measurements

| Measure | Value |
|---|---|
| Length | 51.7s |
| Cuts | zero |
| Phrases | 44, mean 1.17s each |
| Word rate | about one word every 0.25s |
| Longest a frame is still | under 0.6s |
| Accent elements per frame | one |
| Photographs | none |
| Content | real screenshots plus generated UI mockups |
| Loop | exact: last frame equals the first |

## What each number means for us

- **Zero cuts over 51.7s.** The piece is carried by motion inside the frame, not by edits. That is why the camera never parks and why every still has overlay motion. Our beat sheet is built on cuts; this reference shows a second way, and the graphic standard now requires the motion to survive without a cut.
- **44 phrases at 1.17s mean.** One idea per phrase, and the phrase is the unit the type follows. Not one beat per sentence, one beat per phrase.
- **A word every 0.25s.** The type has to be readable at that rate: short words, big sizes, no long clauses on screen at once.
- **Never still for 0.6s.** This is the hardest one and it is checkable: scrub the timeline, find any 18-frame window with nothing moving.
- **One accent per frame.** Matches `07` and `00` rule three. Two accents in one frame is the same error as two accent colours.
- **Real screenshots plus generated mockups, no photographs.** Evidence beats stock imagery; where a real capture does not exist, a generated mockup of the real interface is allowed, and a photograph never is.
- **Exact loop.** The last frame is the first frame. A rewatch is a seam, not a restart.

## Why it looks professional: the imagery method

The thing that separates that piece from ours is not the palette or the easing, it is the imagery. It uses **no photographs and no generated pictures at all**. Its imagery is exactly two kinds:

1. **UI drawn in code, as vector.** Panels, windows, rows, chips, bars, the counter, the cursor.
2. **Real screenshots and real recordings of real pages.**

All motion is laid over those two. Nothing is a flat drawn shape pretending to be an object, and nothing is a compressed photograph pretending to be evidence. That is the method, and `imagery-method.md` says how we build the same way in our stack.

## The frames

The nine stills are in `reference-frames/`, in the order the owner sent them, with a manifest that carries their sha256 and what to look at in each. They are labelled by beat and **carry no timecodes**: the numbers above describe the piece as a whole. If timecodes arrive, they are added to the manifest and this file is corrected in place.

## Provenance

- Every measurement above is the owner's own frame-by-frame pass, sent 13 Dec 2026. We did not re-measure.
- If a later measurement disagrees, the newer measurement wins and this file is corrected here, not in a new file.
