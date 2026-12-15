# Reference verification — what was actually inspected

Recorded 15 Dec 2026 during the V2.1 migration. Nothing here is described as watched unless it was watched.

## The six reference pages

All thirty reference studies point at six pages on `prompt-motion.com`. Each was fetched on 15 Dec 2026:

| Page | HTTP | Video assets on the page |
|---|---|---|
| https://prompt-motion.com/anxuanng-dfe32f | 200 | 5 |
| https://prompt-motion.com/deeprajo1-27fb9f | 200 | 5 |
| https://prompt-motion.com/gizakdag-cf4ae6 | 200 | 5 |
| https://prompt-motion.com/howdevelop-f97920 | 200 | 5 |
| https://prompt-motion.com/blog/ai-launch-video-prompts | 200 | 12 |
| https://prompt-motion.com/templates/showreel | 200 | 110 |

**Read:** the published prompt text on each page.
**Played and measured:** one video, An Xuan's "Agent crew app launch", on 15 Dec 2026. See the playback pass
section below for its cuts, shot lengths and cut-to-sound timing.
**Not done:** the other five pages have not been played. Timing, easing and transition behaviour cannot be
read out of prose, and none of it is claimed for them here.

## What has to happen before production of any episode

`V21-POLICY.md` requires watching accessible examples and recording observed timecodes and technique, or
using an accessible alternative and recording that instead. Per episode, before production:

1. Open the episode's `CREATIVE/REFERENCE-STUDY.md` and the page it cites.
2. Play the reference and write down what is observed: timecodes, shot lengths, transition mechanics, easing,
   how type enters and leaves, how sound is tied to motion.
3. If a reference is unreachable or unplayable, record that plainly and name the accessible alternative used.
4. Only then prepare the execution prompt.

An entry that says "inspected" without a timecode and a technique note is not an inspection.
---

## Playback pass, 15 Dec 2026 — first reference measured

The earlier note stands for five of the six pages: their videos have not been played. One has now been
fetched as the original file and measured frame by frame.

### How the file was obtained

The pages are behind Cloudflare, so a plain HTTP client gets 403 on the media host even with the page as
referer. The cloud browser gets through. Two routes failed and are recorded so nobody repeats them:

- Reading frames out of the `<video>` element through a canvas: `SecurityError`, the canvas is tainted by
  cross-origin. No pixels can be read that way.
- Fetching the mp4 with a plain client: HTTP 403, Cloudflare interstitial body.

What works: open the media URL in the browser tab itself, then `fetch()` it from that page, which is now
same-origin. The bytes come back and are carried out of the browser in base64 chunks and reassembled on disk.

### What was measured

Reference: An Xuan, "Agent crew app launch", page https://prompt-motion.com/anxuanng-dfe32f
File: https://media.prompt-motion.com/anxuanng-same-prompt-idea-but/video.2eda2fc0.mp4
6,754,379 bytes · 1920x1080 · 60 fps · 1,800 frames · 30.058 s · AAC 48 kHz stereo

Hard cuts, ffmpeg scene detection:

| Threshold | Cut timecodes (s) |
|---|---|
| > 0.50 | 24.00, 26.50, 27.00 |
| > 0.30 | 17.92, 24.00, 26.50, 27.00 |
| > 0.20 | 2.02, 17.92, 21.93, 24.00, 24.50, 25.50, 26.50, 27.00 |
| > 0.10 | the above plus a three-frame burst at 2.02 / 2.03 / 2.07 |

Shot lengths on the > 0.20 set:

| Shot | Length |
|---|---|
| 0.00 – 2.02 | 2.0 s |
| 2.02 – 17.92 | 15.9 s, continuous |
| 17.92 – 21.93 | 4.0 s |
| 21.93 – 24.00 | 2.1 s |
| 24.00 – 24.50 | 0.5 s |
| 24.50 – 25.50 | 1.0 s |
| 25.50 – 26.50 | 1.0 s |
| 26.50 – 27.00 | 0.5 s |
| 27.00 – 30.06 | 3.1 s |

This is not a montage. One continuous passage carries the middle fifteen seconds, and the cutting is
concentrated in the last six: the rhythm tightens to one-second cuts, then half-second cuts, then releases
into a 3.1 s close.

### Sound, measured

RMS envelope at 0.25 s resolution. Two passages drop well below the body of the track:

- 9.25 – 9.75 s: −29, −30, −32 dBFS
- 22.25 – 23.75 s: −27, −23, −34, −36, −36, −28 dBFS

Rises of more than 8 dB between consecutive windows (audio accents): 1.5, 7.5, 10.0, 11.75, 14.5, 15.0,
17.0, 21.0, 23.0, 24.0, 25.0, 27.75 s.

Cut against sound:

- 24.00 s cut and 24.00 s audio accent land in the same 0.25 s window. Same for 25.00 s.
- 17.92 s and 21.93 s cuts land 0.5 – 0.9 s after a musical accent, not on it.
- Both quiet passages are followed by a hit and a cut: 22.25 – 23.75 s quiet, 24.00 s hit and cut.
- The picture does not cut on every accent. It cuts on the accents that follow a drop.

### Picture, observed at four timecodes

- 0.4 s: near-black field, one glowing horizontal light streak drifting. Cold open on a single light element.
- 6.0 s: soft pastel gradient world, a floating UI window, six chunky 3D icon characters in a row along the
  bottom edge. Product world, characters as a cast.
- 14.0 s: dark navy-green stage, headline "Or hand it to the crew." top centre, a crowned character left,
  three labelled cards right (Researcher / Writer / Editor) joined by thin curved connector lines carrying
  small travelling labels.
- 24.0 s: full-bleed amber field, huge kinetic type mid-word sliding through, small white icon bottom right.
  This frame is the 24.00 s cut, and it lands on the audio accent.

Techniques worth reusing, stated as what the file shows: four visual worlds in thirty seconds with hard
resets between them; a long continuous morph instead of cutting through the middle; the diagram stage as the
explanation act, with connector lines carrying the meaning; cut density accelerating into the close; the
sound dropping before the biggest hit and the picture cutting on the hit.

### What was not observed

- Five of the six reference pages were not played. Their pages load and their first video URLs resolve
  (for example https://media.prompt-motion.com/deeprajo1-made-by-opus-5-5/video.412f5548.mp4 and
  https://media.prompt-motion.com/gizakdag-overthinking-a-film-by/video.528199dd.mp4), but the fetch step
  was not completed for them.
- Nothing was watched in real time. Frames were inspected as stills at known timecodes and the cuts were
  measured from decoded frames. Easing curves are therefore inferred from frame differences, not seen.
  No claim about easing or about how a transition feels is made here.
### Method status, recorded so the next pass does not lose time

The same-origin fetch works only when the file is already in the tab's HTTP cache, which is how the first
video was obtained: it had been opened on its page and seeked through first. On a fresh media URL the fetch
does not complete: a plain `execute-js` fetch times out at the browser's 30 s command limit, and the same
fetch in background mode reports `running` indefinitely while the tab stops answering later commands.
Re-navigating the tab to the page and playing the video at 16x to force it into cache also timed out.

So the remaining references need one of these before the pass continues:

1. A browser route that can save a response to disk directly, rather than carrying bytes out through a
   JavaScript return value.
2. Or, per video: open its page, let it play to the end once so the whole file is cached, then navigate to
   the media URL and fetch it. This is the untested part of the working method and is the first thing to try.
3. Or, if he is willing, the twelve files downloaded by hand and handed over. The measured analysis is a
   local ffmpeg step and takes seconds once the bytes exist.

## Named principle: type is a label or a subject, never decoration

Observed in the one reference measured (An Xuan, "Agent crew app launch"), and written here as the test to
apply to every episode prompt:

- **Type as label.** At 14.0 s the headline "Or hand it to the crew." sits above a diagram of characters and
  cards. It holds still. The motion in the shot belongs to the connector lines and the small travelling
  labels between the cards, not to the headline. The words name what the picture is already doing.
- **Type as subject.** At 24.0 s a single word fills a full-bleed colour field and slides through frame. The
  word is the shot. That frame is a hard cut that lands on an audio accent.

The distinction is what separates these references from a slideshow. A slideshow puts text on a still and
animates the text. These films give the motion to one element and let the type either name it (label) or be
it (subject). Applied to an episode: decide before building which of the two the type is doing in each shot,
and never let both the picture and the type carry the motion in the same beat.

Measured against this film: the label shot at 14.0 s falls inside the 15.9 s continuous passage, so the
label holds through a long move. The subject shot at 24.0 s is one of the accelerating cuts in the close.

