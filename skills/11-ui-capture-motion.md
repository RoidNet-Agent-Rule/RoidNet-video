# 11 · Capture motion

Our real-capture beats put a genuine screenshot inside a hard frame. The capture never drifts, tilts or blurs: `00` forbids Ken Burns on stills, because a drifting capture implies a camera we did not have. What moves is what a person does with the phone: scroll, tap, point.

## The frame comes first
- A light frame, 4px ink border, 12px hard offset shadow, no blur.
- The frame is static for the whole beat. Only the content inside it moves.
- Never scale the frame to fake depth. If it should be smaller, it is smaller.

## C1 scroll reveal
- The image is taller than its window. Translate the image inside an `overflow:hidden` window from 0 to -N px over the beat, ease-in-out, clamped.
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
