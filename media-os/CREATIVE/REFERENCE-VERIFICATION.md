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
4. Save at least four frames from the reference as JPEGs under `assets/reference/frames/<slug>/`, describe
   what changes between consecutive frames, and record the source file with its sha256. A timecode on its own
   is not an inspection. See "Frame evidence" below for the thirty-two frames already saved.
5. Only then prepare the execution prompt.

An entry that says "inspected" without a timecode, a saved frame and a technique note is not an inspection.
---

## Frame evidence, saved next to each reference, 15 Dec 2026

Item 3 of the owner's acceptance checklist is why this section exists: a timecode typed into a Markdown file
is not proof that anything was looked at. Every film measured in this document now has real frames on disk
beside it, and every motion claim below comes from a specific pair of consecutive frames.

**How the frames were made.** One `ffmpeg -ss <t> -i <file> -frames:v 1 -vf scale=560:-2 -q:v 3` call per
timecode, saved as `assets/reference/frames/<slug>/<t>s.jpg`. Eight slugs, thirty-two frames, 604 KB total,
committed on this branch so they travel with the claims. Seeking lands within about one frame, so a frame
labelled `8.50s` is 8.5 s plus or minus roughly 0.1 s. Cut times in the rest of this document were measured
by pixel difference over decoded frames, not from these stills, so a still and a measured cut can differ by a
few hundredths of a second. Where they disagree the measured number stands and the still is described as the
nearest picture to it.

**What the frames prove.** What the picture was at that instant, what changed between two instants, and
whether that change happened inside one shot or across a cut.

**What they do not prove.** Easing, audio, and how the movement felt. Nothing here was watched in real time.
Easing is not observed anywhere in this document and is not claimed anywhere in it.

### an-xuan-agent-crew (browser-fetched)

Source: An Xuan, "Agent crew app launch", `https://media.prompt-motion.com/anxuanng-same-prompt-idea-but/video.2eda2fc0.mp4`,
6,754,379 bytes, 30.058 s, sha256 `2eda2fc0e5ffffae9176a5a2...`. Frames: 13.60, 13.85, 14.10, 14.35 s.

- 13.60 s: headline "Or hand it to the crew." fixed at top centre, crowned yellow character on the left with a
  speech chip "Plan three launch posts" above it, three cards on the right each reading Ready.
- 13.85 s: the chip has collapsed to a small tag beside the character, one thin line has started toward the
  Researcher card, two cards now read Assigned.
- 14.10 s: two curved connectors reach Researcher and Writer, small labels travel along them, Researcher reads
  Working with an Angles tag, Writer reads Drafts.
- 14.35 s: a third connector reaches Editor, all three cards read Working with tags Angles, Drafts, Polish, the
  chip is gone and a small white fragment is in flight near the top edge.

The headline does not move in any of the four frames. What moves is the connectors and the status words. Four
distinct states inside 0.75 s, arriving one after another rather than all at once.

### claude-graphic-film

Source: owner-supplied `video-7747cfde.mp4`, 15.04 s, sha256 `d84ba5d0b1aec4343553e325...`.
Frames: 10.40, 10.65, 10.90, 11.15 s.

- 10.40 s: a row of about fourteen black vertical bars of varying height on paper, one thin red vertical line
  down the centre.
- 10.65 s: roughly twenty-two bars, thinner and taller, packed closer around the line.
- 10.90 s: about twenty-six bars reaching the frame edges, mirrored either side of the line.
- 11.15 s: more than thirty bars covering nearly the whole frame, the red line thicker.

The bars multiply outward from the centre and thin as they go. No type in any frame. This is the one reference
where a single shot builds for over a second with no cut and no camera move, and the red line is the still
point that holds attention while the count grows. It agrees with the measured one cut and 11.6 s longest
continuous passage.

### claude-sample-94824b95

Source: owner-supplied `video-94824b95.mp4`, 4 s page sample, sha256 `dfcecf05a6b6bde36d3815c0...`.
Frames: 0.30, 0.55, 0.80, 1.05 s.

- 0.30 s: white field, the coral twelve-ray asterisk and serif "Claude" lockup centred.
- 0.55 s: a black question mark cropped by the top edge, a coral disc below it where the dot would be.
- 0.80 s: a black ink circle holding a faceted flower drawing, a coral stroke on the circle's edge.
- 1.05 s: a different ink circle holding a rose, a thin arc, a tiny coral square at its centre.

The whole drawing is replaced every 0.25 s. Paper, black ink and one small coral mark are the only constants,
and the coral mark changes job each time: full stop, then edge stroke, then centre point. Nothing morphs
between frames.

### develop-sample-9c142406

Source: owner-supplied `video-9c142406.mp4`, 4 s page sample, sha256 `575edd8f75715bef88733561...`.
Frames: 1.50, 2.00, 2.50, 3.00 s.

- 1.50 s: light grey field, one empty black rounded pill centred, small cursor arrow at bottom right.
- 2.00 s: the same pill with white "Develop" centred, the cursor now touching its lower edge.
- 2.50 s: the pill has become a black disc cut into segments by thin white lines, cursor over it.
- 3.00 s: the disc is a circular window onto an orange corridor with a small figure walking toward a door,
  cursor back at bottom right.

The shape holds its size and position for the whole four frames. Only its content changes. One mask, four
contents, no move and no cut, and the drawn cursor is the only thing travelling.

### framebyframe-sample-72ae6df7

Source: owner-supplied `video-72ae6df7.mp4`, 4 s page sample, sha256 `0985c59df82849e730b5df45...`.
Frames: 2.20, 2.60, 3.00, 3.40 s.

The file is a side-by-side comparison: the left pane is labelled original, the right pane "Frame by Frame
remake". At 2.20 s both panes show an app screen with a logo and a menu. At 2.60 s and 3.00 s both show a dark
app icon ringed by four coloured rounded squares, and the remake side matches closely but not exactly in glow
and square placement. At 3.40 s both show a tablet screen with a cursor.

This is a capability demo for a reconstruction tool, not a creative film. It is recorded here because it is
evidence that a reference can be rebuilt frame by frame, and it must not be used as a style benchmark for
V2.1. Written down so nobody mistakes it for one later.

### devatlas-launch-film

Source: owner-supplied `video-f6cdae28.mp4`, sha256 `423e287b0d2969da2dbcad7b...`.
Frames: 8.30, 8.50, 8.70, 8.90 s.

- 8.30 s: dark UI grid of twelve category cards, Authentication lifted to paper white, headline "12 regions,
  every entry hand-picked." with the second clause in italic serif, mono HUD labels along the edges.
- 8.50 s: the grid is gone. The frame is a near-full white flash with only the dark border and the HUD text
  surviving.
- 8.70 s: near-black, only the HUD and a small warm glow at bottom centre.
- 8.90 s: a faint panel wireframe fading up out of the black, one button highlighted at its top right.

The single cut measured at 8.67 s is a flash to paper followed by a reset to black, not a match cut. The still
at 8.50 s is already white, so the flash begins before the measured boundary and the measured number is where
the pixel-difference threshold trips. Both facts are stated rather than reconciled into one.

### tanstack-launch-film

Source: owner-supplied `video-3010c07e.mp4`, sha256 `7f822cd7bd3ad261efefcad4...`.
Frames: 14.40, 14.80, 15.20, 15.60 s.

- 14.40 s: dark diagram. Three agent rows stacked on the left (agent-01 plan code task with a blue RUNNING
  chip, agent-02 search read draft, agent-03 fetch diff patch), a dashed line entering from the left, an MCP
  node on the right with three branches labelled search, github, db, the search branch lit. Subtitle
  "Agents - Sandboxes - MCP" below.
- 14.80 s: the github branch is lit and search has gone dim.
- 15.20 s: the db branch is lit.
- 15.60 s: the camera has pushed in. agent-02 alone and larger, its chip purple, the other two rows and the
  subtitle gone.

Three highlight changes in 0.8 s, then a push-in that isolates one row. The information is carried by which
branch is lit, not by anything moving across the screen, and the subtitle is the one piece of type that leaves
with the move.

### gizakdag-overthinking (vertical)

Source: owner-supplied `gizem-akdag-ref-720-a9029d31.mp4`, vertical, sha256 `97292de3fd7b5c0410935b79...`.
Frames: 10.40, 10.60, 10.80, 11.00 s.

- 10.40 s: a single collage. Orange checkered sofa at the bottom, clouds and a starfield above it, a giant
  concentric-ring disc at the top, caption chip "at 3:07 a.m.", corner counters reading THOUGHTS: 139, REC and
  a running timecode.
- 10.60 s: the frame has split into a grid of four different collage panels, faded and double exposed, with
  strong red and cyan fringing.
- 10.80 s: giant type "THINKING" across the top with the same red and cyan split, the four panels still there.
- 11.00 s: the type has scaled past the frame edge, reading as cropped fragments, and the panels have reduced
  to flat peach blocks.

Everything changes in 0.2 s. This film works by replacement, not by build: single scene, then four-panel grid,
then type over the grid, then type past the edge. It is the counter-example to the Claude film's long build
and the closest reference in format to a vertical episode. It is consistent with the seven strict cuts
measured in it.

### The one sentence that keeps this honest

Thirty-two stills at thirty-two known timecodes, described against each other, with the source file, its
sha256 and its provenance named for every set. That is what the evidence is. No frame in this repository was
produced from memory, and nothing in this document claims a film was watched.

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
---

## Owner-supplied reference files, 15 Dec 2026

Four files were downloaded by the owner and handed over, so these were measured locally with ffprobe and
ffmpeg. No browser was involved and nothing here depends on the fetch route recorded above.

Which is which, stated plainly: one is a film (15.04 s). The other three are four-second page samples, not a
page's featured film, and none of them is allowed to stand in for one.

---

### video-7747cfde.mp4 — film, 15.04 s

1920x1080 · 60 fps · 900 frames · AAC 48 kHz stereo · 2,942,791 bytes

Hard cuts:

| Threshold | Cut timecodes (s) |
|---|---|
| > 0.50 | 11.55 |
| > 0.30 | 11.55 |
| > 0.20 | 11.55 |
| > 0.10 | 3.52, 4.53, 5.03, 5.57, 10.30, 10.55, 10.80, 11.05, 11.53, 11.55, 11.57, 12.07, 13.57, 13.58, 13.63 |

Shot structure: one continuous 11.55 s opening passage, then a single cut, then 3.49 s. This film is not cut
together at all in its first three quarters. The activity at 10.30 - 11.05 and 13.57 - 13.63 is fast in-frame
change, not cuts: it clears the 0.10 threshold but stays well below 0.20, which is where a hard cut measures.

Sound, RMS at 0.25 s: a steady pulse. Levels alternate roughly -10 / -11 dBFS on the beat with -20 to -22
dBFS between, for the first two seconds, then settle to an alternation between -10 and -13 for the body of the
track. Rises over 8 dB (accents): 0.5, 1.0, 1.5, 2.0, 10.5, 11.0, 11.5, 12.0. That is a half-second pulse,
120 quarter-note beats per minute.

Cut against sound: the one cut at 11.55 s lands 0.05 s after the accent at 11.50 s. On the beat, inside a
frame and a half. The track also dips to -20, -21 and -21 dBFS at 10.25, 10.75 and 11.25 before that accent,
and to -28 dBFS at 11.75 after it.

Picture, observed at five timecodes:

- 1.5 s: full-bleed orange field cut by horizontal orange and paper bands. No type. Pure graphic primitive.
- 4.0 s: the same orange, with the word BEAT set enormous in white, filling the frame edge to edge.
- 5.3 s: orange field with four circles in a row, white, blue, black, white. No type.
- 8.0 s: paper field with concentric orange and blue rings, a target or ripple. No type.
- 11.8 s, just after the cut: paper field with a single vertical orange bar down the centre. No type.

Type behaviour: type appears once in fifteen seconds, at 4.0 s, and it is the subject of its shot, not a label
on one. Everything else in the film is carried by flat colour fields and geometric primitives. A single word,
given a whole shot, is the entire typographic budget of the film.

The owner believes this is the Claude editorial ad he keeps pointing at. The file itself does not confirm that
attribution; what is measured above is what the file contains.

---

### video-94824b95.mp4 — 4 s page sample, not a featured film

406x720 · 30 fps · 120 frames · no audio track · 337,534 bytes

Hard cuts: 1.17 (> 0.50, > 0.30); 0.77, 1.17, 3.20 (> 0.20); 0.50, 0.77, 0.87, 1.07, 1.17, 2.10, 2.50, 2.80,
3.17, 3.20, 3.27, 3.30, 3.33, 3.47, 3.50, 3.67 (> 0.10).

Shot lengths on the > 0.20 set: 0.00 - 0.77 (0.8 s), 0.77 - 1.17 (0.4 s), 1.17 - 3.20 (2.0 s), 3.20 - 4.00
(0.8 s).

Picture: at 0.4 s a wordmark lockup sits small and centred on white with a motion trail behind the lettering.
At 2.9 s an engraved hand holds a pen over a circle of ink and ornate calligraphic script fills the lower half.

Type behaviour: type is the subject in both shots. In the first the wordmark is the only thing on screen and
the trail is its motion. In the second the calligraphy is the picture and the hand is what moves it. No label
type anywhere in four seconds.

---

### video-9c142406.mp4 — 4 s page sample, not a featured film

720x720 · 30 fps · 120 frames · no audio track · 64,397 bytes

Hard cuts: none above 0.20. Only 3.07, 3.10 and 3.63 rise above 0.10. One continuous shot with a late change
inside it.

Picture: at 0.4 s the word "develop." is set huge in black on warm off-white with a small line beneath it,
"from screen to wall." At 2.9 s a circular vignette holds a dark interior with an orange doorway and a
silhouetted figure standing in it, the rest of the frame still off-white.

Type behaviour: type is the subject at the open, and it is gone by 2.9 s. The change from a type-led shot to an
image-led shot happens with no cut at all, so the type is replaced inside one continuous move rather than being
cut away.

---

### video-72ae6df7.mp4 — 4 s page sample, not a featured film

720x406 · 30 fps · 120 frames · no audio track · 86,721 bytes

Hard cuts: 3.37 (> 0.20); 2.40 (> 0.10).

Picture: a permanent split screen. Fixed small labels at the top of each panel read "original" and "Frame by
Frame remake". At 0.4 s each panel holds a product UI with its own wordmark and a pill of text. At 2.9 s each
panel holds an app icon with four coloured chips arranged around it, and the chips differ between the panels.

Type behaviour: this is the label case, and it is the cleanest example of it in the four files. The type at the
top never moves and never draws attention; all motion is inside the panels, in the icon and the chips. The
labels exist to tell you which panel is which.

---

### Type behaviour across the four files

| File | Where type appears | Label or subject | Enters relative to the shot | Holds or moves |
|---|---|---|---|---|
| video-7747cfde | once, at 4.0 s | subject | at the start of its own shot | holds, filling the frame |
| video-94824b95 | both observed shots | subject | present at the shot's open | moves: the wordmark trails, the pen moves |
| video-9c142406 | the first half | subject, then gone | present at the open | holds, then is replaced without a cut |
| video-72ae6df7 | throughout | label | present from frame one | holds; motion is inside the panels |

What this adds to the principle recorded above: in every file the motion in a shot belongs to one element.
Where type is the subject it either fills the frame and holds, or it moves as the single moving thing. Where
type is a label it is pinned and does not move at all. No file has type and picture both carrying the motion in
the same beat.

### What was not observed in these four

Nothing here was watched in real time. Frames were extracted at the stated timecodes and inspected as stills,
and cut points and audio levels were measured from the decoded files. Easing, and how a transition feels, are
not observed and are not claimed. The three four-second files are page samples; no featured film from their
pages has been measured.
---

## Two more main films, 15 Dec 2026

Both supplied by the owner and measured locally. Each is named for what the file actually shows, not for what
was expected of it.

### video-f6cdae28.mp4 — the DevAtlas launch film

Not a showreel. The file is a dark, HUD-framed walkthrough of a site called DevAtlas (devatlas.site), titled in
its own corner as "DEVATLAS — LAUNCH FILM", with a running timecode top right, a plate name bottom left and
camera telemetry bottom right.

1920x1080 · 60 fps · 1800 frames · 30.08 s · AAC 48 kHz stereo · 17,111,295 bytes

Hard cuts: **one**, at 8.67 s. Above 0.50 and above 0.30 both give only 8.67. Above 0.20 adds 8.45 and 8.68,
which is the same transition seen across three frames. Above 0.10 adds 2.17 only.

**Longest continuous passage: 21.4 s**, from 8.70 to the end at 30.08. The first passage runs 0 to 8.45.

Sound: quiet and even, around -19 dBFS for the opening two seconds, then a step up to about -10 at 1.75 s and a
body that alternates roughly -11 and -14 dBFS for the rest. One rise over 8 dB, at 1.75 s, which is the music
entering rather than an accent. Dips to -21 at 16.5 s, and a long fade from 28.25 to -39 dBFS at the end. No
accent anywhere near the single cut at 8.67 s: this film does not cut on the music.

Camera movement: **the file states it in its own overlay.** The bottom-right telemetry reads CAM X +0000 Y +0000
Z 1.00 at 1.0 s, CAM X -0083 Y +0062 Z 1.03 at 12.0 s and CAM X -0211 Y +0000 Z 1.00 at 20.0 s. That is a
leftward dolly of 211 units across the film with a small rise in Y in the middle and a slight push from Z 1.00
to 1.03, all inside a single continuous passage. Plate 03 at 4.0 s shows a plane tilted in perspective, so the
camera also rotates around its subject rather than only sliding.

Picture: at 1.0 s a compass rose on a coordinate grid, with "SHEET 01 · A FIELD GUIDE TO" and "PLATE 01 —
ORIGIN". At 4.0 s "PLATE 03 — THE SURVEY", a dashed plane in perspective with radar rings. At 12.0 s "PLATE 06
— FILTERS", a browser window showing a real page in perspective with a cursor. At 20.0 s "PLATE 10 — THE WALK",
a route line with numbered stops and cards for PostgreSQL and Valkey. At 28.0 s back to a small compass rose on
the grid.

Type behaviour: mostly **label**. The HUD chrome, plate names, coordinates and telemetry are pinned and do not
move, and they are the film's voice. The words inside the browser window belong to the page being shown, so they
are content rather than design. Motion belongs to the camera and the drawn elements, never to the type.

### video-3010c07e.mp4 — the TanStack AI launch film

Not HowDevelop by anything visible in the file. The end card reads "TanStack AI", "Build what's next.", a
RELEASE CANDIDATE pill, tanstack.com/ai and "A STUDIO1 FILM".

1920x1080 · 30 fps · 901 frames · 30.12 s · AAC stereo · 4,736,680 bytes

Hard cuts: **none at any threshold.** Not above 0.10, 0.20, 0.30 or 0.50. The whole film is one continuous
shot, so the longest continuous passage is the entire 30.12 s.

Sound: a pulse that alternates about -12 and -17 dBFS, three rises over 8 dB at 3.0, 7.0 and 21.5 s, a quiet
passage from 3.5 to 6.75 s at -26 to -28 dBFS, and a long fade from 26.0 s down to -45 dBFS at the end. With no
cuts, the accents land on events inside the shot, not on edits.

Camera movement: no frame-wide translation is detected by correlation between frames, and the frames show why.
The camera holds still and the world travels past it along a single horizontal rail: a glowing vertical bar at
1.0 s, a dashed horizontal rail with a red tick at 7.0 s, agent cards entering from the right and joining a
rail at 15.0 s, and a green rail with a travelling dot at 22.0 s. Motion is lateral, left to right, inside one
fixed viewpoint. Recorded as measured: the automated shift check cannot separate "world moves past a fixed
camera" from "nothing moves", so the rail reading comes from the frames, not from the number.

Picture: 1.0 s dark starfield, a single vertical light bar and the line "What can one AI API become?". 7.0 s an
orange nebula glow with the rail and no type. 15.0 s three agent cards marked DONE, joined by curves to an MCP
node and to search, github and db, with the caption "Agents · Sandboxes · MCP". 22.0 s a stream card reading
"Summarising 3 agent runs →" with a token counter, the rail carrying a dot, and the caption "Persistent.
Durable.". 29.0 s the end card inside a dashed ellipse orbit of small coloured dots.

Type behaviour: **label**, with one exception. The captions under the diagrams are pinned and do not move while
the diagram animates above them. The exception is the opening line, which is the only type that carries a
moment on its own. The end card is the only place type is the subject, and there it holds.

---

## Cut count and longest continuous passage across the reference set

| File | Length | fps | Hard cuts (> 0.20) | Longest continuous passage |
|---|---|---|---|---|
| An Xuan, agent crew film | 30.06 s | 60 | 8 | 15.9 s |
| video-7747cfde (Claude-style graphic film) | 15.04 s | 60 | 1 | 11.6 s |
| video-f6cdae28 (DevAtlas launch film) | 30.08 s | 60 | 1 | 21.4 s |
| video-3010c07e (TanStack AI launch film) | 30.12 s | 30 | 0 | 30.1 s |
| video-94824b95 (4 s sample) | 4.00 s | 30 | 3 | 2.0 s |
| video-9c142406 (4 s sample) | 4.00 s | 30 | 0 | 4.0 s |
| video-72ae6df7 (4 s sample) | 4.00 s | 30 | 1 | 3.4 s |
| Gizem Akdag, OVERTHINKING (vertical, re-encoded) | 15.08 s | 30 | 7 (strict), 17 at 0.20 | 6.6 s strict, 3.0 s at 0.20 |

What the set shows: across the four films of fifteen seconds or more, the count of hard cuts is 8, 1, 1 and 0,
and the longest continuous passage is never shorter than 11.5 s. Two of the four are effectively one take. Fast
cutting appears only in the four-second page samples, which are not films.

This is evidence of what these references do, not a house cut rate. Nothing here sets a rate for RoidNet, and no
episode is required to hold a take or match any of these numbers. The per-episode direction in
`media-os/CREATIVE/OWNER-DECISIONS-V21.md` decides that, and the vertical film measured further down cuts seven
times in fifteen seconds, which is the opposite answer from the same set.

So "fast" in these references does not mean fast cutting. It means fast motion inside a long take: a camera
travelling through a drawn world, a rail carrying elements past a fixed viewpoint, graphic primitives changing
state inside one shot. That is the answer to the dead-stretch problem: the stretch is filled by camera travel
and by elements entering and leaving a single continuous space, not by cutting more often.

### What was not observed in these two

As before, frames were inspected as stills at the stated timecodes and the numbers come from the decoded files.
Nothing was watched in real time and no claim is made about easing or about how a transition feels. For
video-3010c07e the direction of travel is read from the frames, not from the correlation measure, which is not
sensitive enough to tell a moving world from a still one.
---

## The vertical film, 15 Dec 2026

### Re-encode caveat, read this before using any number below

The original is video-433f96c6.mp4, 1080x1920, 30 fps, 15.08 s with audio, 33 MB, too large to send. What was
measured is gizem-akdag-ref-720.mp4: the same film re-encoded to 720x1280, CRF 28, 96k audio, 15.08 s,
7,467,099 bytes.

- **Valid from this file:** every timing measurement. Duration, frame rate, cut timecodes, shot lengths, audio
  level and accent times are preserved by a re-encode.
- **Not valid from this file:** anything about picture quality, grain, compression, bitrate or sharpness. Those
  are artefacts of the owner's encoder, not of the film. No such observation is made anywhere below.
- Cut detection thresholds also read slightly differently on a re-encode, because compression noise changes
  per-frame difference scores. That affects which events clear a threshold, never when they happen.

### What the file is

"OVERTHINKING — A MOTION STUDY · ART BY GIZAKDAG", vertical, with its own HUD chrome: "OVERTHINKING / REEL 26"
top left, a running timecode top right, a thought counter bottom left ("THOUGHTS 0008"), "REC" bottom right.

720x1280 · 30 fps · 449 frames · 15.082 s · AAC 48 kHz stereo

### Cuts

Strict list, threshold above 0.30, adjacent frames merged where one transition spans two frames:
1.63, 4.03, 10.63, 10.83, 11.03, 11.10, 12.23. Seven cuts.

Above 0.20, ten more events appear: 7.07, 8.33, 9.17, 9.93, 10.73, 10.87, 11.07, 11.13, 11.23, 11.60. In a
re-encode these may be flashes rather than cuts, and the file cannot tell us which.

**Longest continuous passage: 6.6 s** on the strict list, from 4.03 to 10.63. On the 0.20 list that same
stretch is split into 3.04 s, 1.26 s, 0.84 s and 0.76 s. The difference between 6.6 s and 3.0 s matters for the
house-style question and cannot be settled from a re-encoded file. The original would settle it.

Whatever the answer, the shape is clear and it is the opposite of the landscape films: an opening, a long middle
that holds, then a burst of rapid cutting between 10.6 and 12.2 s where events come less than a quarter-second
apart, and a 2.85 s held close from 12.23 s to the end.

### Sound

RMS at 0.25 s alternates around -12 to -17 dBFS. Rises over 8 dB at 4.0, 7.0 and 10.5 s. Drops over 8 dB at
2.0 (-27), 4.25, 4.75, 7.25, 10.25 (-21) and 12.25 (-30), after which the track fades steadily to -41 dBFS at
14.75. A quiet stretch runs from 2.0 to 3.75 s at -20 to -27 dBFS.

Cut against sound: the 4.03 s cut lands on the 4.0 s accent and the 7.07 s event lands on the 7.0 s accent.
Both within one 0.25 s window. The rapid burst from 10.6 s starts on the 10.5 s accent, and the last cut at
12.23 s lands on the -30 dBFS drop, so the film cuts into silence and then holds its close.

### Camera movement

Read from the frames, since a re-encode and the fixed HUD chrome both defeat a frame-correlation measure:

- 0.5 s: near-black starfield, one small yellow dot centred with a soft glow, the word "one" beneath it. The
  frame is almost empty and the camera is still.
- 3.0 s: concentric rings and a wireframe lattice filling the frame with dozens of words set at angles, all
  rotating and tumbling together around the centre. Rotation around the centre of frame, not a slide.
- 6.0 s: a full collage, huge words above and below, a psychedelic face and grid behind them, colour fringing
  across the whole frame. The layers move against each other rather than the camera travelling.
- 9.0 s: diagonal rainbow streaks and a starburst over a field of seats, the caption "replay. replay.
  replay." pinned in a yellow box. Motion is diagonal, down and to the left.
- 14.5 s: black starfield, "breathe." above a circular framed image, "OVERTHINKING" set large below. Still.

So the movement in this film is rotation, layer parallax and diagonal travel inside the frame. There is no
camera dolly of the kind the two landscape launch films use, and no lateral rail of the kind the TanStack film
uses.

### Type behaviour

| Time | What the type is doing | Label or subject | Holds or moves |
|---|---|---|---|
| 0.5 s | "one", small, under a dot | subject, as the only thing on screen | holds |
| 3.0 s | dozens of words at angles on rotating rings | subject | moves, tumbling with the rings |
| 6.0 s | "OVER", "THINKING", "again." stacked and huge | subject | holds while the layers behind it move |
| 9.0 s | "replay. replay. replay." in a yellow box | label | pinned |
| 14.5 s | "breathe." then "OVERTHINKING" and the credit line | subject, then label | holds |

This is the one film in the set where type is the subject for most of its running time. Two of five observed
shots move the type itself, which no other file does. The HUD chrome stays pinned throughout, as in the DevAtlas
film, and it is the only fixed element.

### What this adds to the cut-rate question

The vertical film is the fastest-cutting film measured, and the only one where type carries the motion. That is
a real difference between the landscape references and the vertical one, and it matters because the vertical one
is the closest to what we are building in format. It is also the only film whose longest continuous passage is in
doubt, because of the re-encode. Both facts belong in a per-episode prompt as options, not as rules: portrait
references in this set cut faster than landscape ones, and in portrait the type itself can be the moving thing.

### What was not observed

Frames were inspected as stills at the stated timecodes. Nothing was watched in real time, easing is not
observed, and no picture-quality judgement is made from a re-encoded file.
