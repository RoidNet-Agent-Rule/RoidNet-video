# 11 · Capture motion

Our real-capture beats put a genuine capture inside a dimensional panel. The capture is **fixed inside its panel**: it never drifts, tilts or scales relative to the frame it sits in, because a capture that swims inside its own frame implies a camera we did not have. What moves is the stage: the whole composition pushes, pulls or drifts, and the panel travels with it. Inside the panel, what moves is what a person does with the phone: scroll, tap, point.

## The panel and the stage
- A dimensional panel: hairline edge, layered soft shadow, rim light (`00-graphic-standard.md`). The old hard-offset frame is retired.
- The capture is locked to the panel. The stage moves and the panel moves with it; the capture never moves relative to the panel.
- Never scale the panel to fake depth. If it should be smaller, it is smaller, and the camera push is what gives the stage its depth.

## C1 scroll reveal
- The image is taller than its window. Translate the image inside an `overflow:hidden` window from 0 to -N px over the beat, ease-in-out, clamped. This is the site's own scroll being reproduced, not a drift: it reads as a page moving under a finger, and it is the one movement allowed inside the panel.
- 90 to 140px of travel per beat. More reads as a different page, not a scroll.

## C2 cursor or finger
- A 16px ink dot with a 2px paper ring, straight path, 10 frames, then a 3-frame press: scale 1 to 0.85 and back.
- Straight, not curved. A curved cursor reads as somebody else's screen recording.
- One cursor per video, and it exists to point at one thing.

## C3 tap ripple
- A 24px ring, scale 1 to 2.2, opacity 0.5 to 0 over 12 frames, on the pressed element only.

## C4 magnify inset
- A cyan-framed crop of the same capture, joined to its source point by a thin ink line.
- A real crop of the real capture, never a redraw. One inset per beat, and never over the words.

## C5 spotlight
- The capture at full strength, a paper veil at 0.85 over everything except an ink-edged window on the element being discussed.
- The window moves between two positions at most. A wandering spotlight is a screensaver.

## C6 before and after wipe
- Two captures of the same screen. A hard vertical edge travels across in 12 frames, no feather, no blend.
- The edge is 4px ink. It is the only transition allowed to cross the type.

## Rules
- One interaction per beat: scroll or tap or point, never two.
- The capture is evidence. Never animate a value that is not in the screenshot.
- If the capture needs a crop to be readable, crop it once and show the crop. Do not zoom the whole frame.

## Source
- Vincentwei1021/video-shotcraft, `gallery/source` (UI and beat-cut demo moves)
- LottieFiles/motion-design-skill, `skills/motion-design/director/choreography.md`
