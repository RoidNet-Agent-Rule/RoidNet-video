# 09 · Pace, devices and stills (measured from the @mutqintech reference)

> **Superseded on colour and motion, 13 Dec 2026.** Violet/purple, sheen and light sweeps, and camera shake are banned. `SKILL.md` at the repo root is the doctrine and wins wherever this file disagrees.

Studied frame by frame from the file itself: Arabic, 51.70s, 1080x1920, 30fps, five free GitHub
projects that make reels with code. This file carries what we take from it. We take the pace, the
devices and the discipline, never the look: one dark canvas with orange is theirs; ours is paper,
ink, cyan and violet.

## Pace targets, checkable

- **A new phrase every ~1.2s.** Their 44 on-screen phrases in 51.7s: mean 1.17s, median 1.03s,
  shortest 0.50s.
- **A new word inside a phrase every ~0.25s.** Median gap 0.17s. Our word stagger of 70-110ms is
  inside that band; do not slow it down.
- **Never a static picture longer than 0.6s.** Their longest completely still stretch is 0.6s.
- **One accent element per frame.** One keyword in accent, one underline bar, nothing competing.
- **There are no cuts at all in that piece.** The largest single-frame change moves 41% of the
  picture, and that is a zoom jump, not a cut. So variation does not have to come from
  transitions: it can come from camera, field and still. Rule three in `00-motion-rules.md` is
  satisfied by camera moves as much as by cuts.

## Layout of type

One line at the top, glyph block about 6% of frame height, top edge about 15% from the top,
median width 48% of the frame. A headline, not a caption: two to four words, a shortened version
of the spoken line, landing 0.1-0.4s after it. Never word-for-word karaoke.

Off-white type, one keyword in accent with a short underline bar under it. Occasionally a single
word jumps to display size and bleeds off both edges; that is the emphasis device, not a second
layout.

## Two devices we did not have

1. **Racing counter in a pill.** Theirs runs 00:39:25 to 04:00:23 in 1.4s. Ours runs to the
   measured number and settles: 0.23s, 1.15s, 2.64s. Ease out hard, land, hold one beat.
2. **Accent underline bar** under exactly one keyword, drawn left to right in about 0.22s.

## Stills

Where a screenshot or mockup is used, it is the plate and the motion is the overlay, and it is
never held static. Their stills are held 1-2.5s and moved by the camera, for example 17% of frame
width to 69% in 0.25s. What makes them work is what happens on top: a cursor moving, an export
bar filling, a waveform, a prompt bar sliding in.

Their stills are real screenshots pulled from the web with real numbers, plus generated UI
mockups. Not one photograph, no stock imagery, no generated people.

## Loops

That piece loops exactly: last frame equals first frame, mean pixel difference 0.6/255. A piece
that opens and closes on the same frame loops without a seam. Build the first and last frame from
the same composition.

## The 3-second hook (owner's script, 13 Dec)

A counter jumping 1, 2, 3 fast over a geometric shape that cracks apart, then an instant cut with
no fade and nothing that dissolves. That is the hook standard for the series: the counter and the
crack, three seconds at most, cut hard on the third count.

## Motion vocabulary they use, and what they avoid

Present: zoom in, zoom out, scale up, slide, pop. Absent: cut on impact, wipe, flip, drop, burst,
break apart, enter from the middle, rise. We are not bound by their absences (the owner asked for
exactly those moves), but it explains why their piece reads calm-fast rather than busy-fast.

## Platform thresholds (added 13 Dec, from the platform playbooks)

The numbers above are measured from the reference. These are what the platforms themselves reward, and they constrain the cut rather than the look.

### The one signal
- **Completion and rewatch decide distribution.** Aim for 70%+ average viewed. If the first seconds are swiped away more than half the time, the hook is broken and nothing later fixes it.
- **There is no thumbnail in the feed.** The first frame is the thumbnail, so the first frame carries the strongest word or number.
- Likes weigh least; comments and shares weigh more. A cut that earns a comment beats one that earns likes.

## Cadence
- **A visual change at least every 3 seconds.** This is a ceiling, not a target: our beats are shorter than that already.
- **Something moves at full speed inside the first 400ms.**
- **13s and 60s are the two lengths people finish.** For a single-claim cut, 26 to 40s is the safe middle.

## Safe areas, 1080x1920
- Every word stays inside the middle 75% vertically. Platform UI covers roughly the top 12% and the bottom 20%.
- The bottom 320px carries the caption and the CTA: nothing we need read goes there.
- The right edge, about 120px, is the action rail on TikTok and Reels.

## Text on screen
- Captions always. Assume the first viewing is silent.
- One line per caption, six to nine words, never a caption over the key-word chip: the chip is the read.
- **The on-screen hook text and the spoken hook are different words.** The text carries the claim, the voice carries the reason.

## The loop
- The last line sets up the first line, so a rewatch lands as an answer. If the final frame could be cut and not missed, there is no loop.

### Source
- AgriciDaniel/claude-youtube, `skills/claude-youtube/references/shorts-playbook.md`
- Jakeschincariol/youtube-agent-skill, `skills/yt-shorts/SKILL.md`
- boring-marketing-com/ai-short-form-video-skill, `SKILL.md`
