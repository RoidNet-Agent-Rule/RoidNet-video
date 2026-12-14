---
name: roidnet-motion
description: Use this skill whenever the user asks for a short-form motion video, animated promo, reel, TikTok, Shorts, kinetic typography, or creative motion graphic for RoidNet or any RoidNet product, especially with Arabic text. Produces a full shot-by-shot motion plan (hook, beats, transitions, typography, sound) and the implementation (Remotion, HTML/GSAP, or After Effects spec) in the RoidNet navy-and-paper look. Trigger even if the user only says "make a reel", "motion", "promo video", or "فيديو موشن".
---

# RoidNet Motion

Creative short-form motion in a fast, hook-driven, kinetic-typography style. The pacing and energy come from modern viral short videos; the colors and identity are RoidNet's own. Never copy another creator's footage, text, or layout. Copy the principles only.

Read `references/motion-patterns.md` before writing any shot list. The tool list, with what is installed and the exact import for each, is in `references/motion-tools.md`. It holds the transition library, easing values, and Arabic typography rules.

**Editorial scope.** This file is the RoidNet Kinetic motion preset and the technical safeguards that go
with it. It is one available visual style, not a mandatory look for every audience-growth video. Per-story
visual direction comes from `media-os/BRAND/VISUAL-IDENTITY.md` and the approved episode brief, and a story
may call for 2D, 2.5D, motion comics, 3D, charts, screen capture, AI-generated illustration, or a hybrid.
The safeguards here still apply to every video: frame-driven rendering, correct Arabic shaping and
direction, safe margins, licensed assets, accurate data, and the quality checks.

## 1. Style DNA (the five pillars)

1. Fast movement. Something moves every frame. No static hold longer than 0.4s except the final CTA.
2. Hook power. The first 1.5s decides everything. See section 3.
3. Movement variety inside one video. Never use the same transition or entrance twice in a row. Minimum 6 distinct motion types per 15s of video.
4. Big, heavy Arabic type. Text is the hero. Headlines fill 70-90% of frame width.
5. Cohesive sound. Every visual event has a matching sound event, on the beat.

## 2. Ground and colour

The ground is navy. Paper alternates through the film. No two neighbouring shots share a ground for
more than two frames running.

| Role | Value |
|---|---|
| Ground, base | `#0B1020` (RoidNet navy) |
| Ground, alternating | `#EFECE6` (warm paper) |
| Ink on paper | `#0B1020` |
| Paper on navy | `#EFECE6` |
| Accent, the only one | `#19D3FF` (cyan) |
| Guest accent | `#FFD84D` (yellow), one element at a time |

Rules:
- Cyan is the accent of record: the key word, the measurement, the callout line.
- Yellow is a guest. One element, never on type, never two shots in a row.
- **No violet. No purple. No brand gradient.** The only gradient allowed is cyan to paper, on a shape,
  never behind type.
- **No sheen and no light sweep** across a card or a word. Texture is felt, not seen.
- **No camera shake.** Movement is decisive, not nervous.
- Depth: one soft shadow, a dot grid at low opacity, one restrained grade. No heavy glow.
- Logo: in the corner of every frame, larger on the last. Paper colourway on paper, white on navy,
  never the navy tile on paper.

## 3. Hook formula (0 to 1.5s)

Frame 0 must already contain motion and the main promise. No logo intro, no fade-in from black.

Pick one hook pattern per video:
- Bold claim: huge headline slams in word by word with a hit sound.
- Question: short question, answer word swaps in with a glitch or flip.
- Number shock: counter spinning to a big number, then punching to scale.
- Pattern interrupt: a fast zoom-through into the first scene.
- Problem to fix: wrong text appears, gets struck through, correct text replaces it.

Hook text maximum 6 words. Maximum 2 lines. Largest type size in the whole video.

## 4. Structure (default 15-20s, 9:16, 1080x1920, 30fps)

| Time | Block | Purpose |
|---|---|---|
| 0.0-1.5s | Hook | Stop the scroll |
| 1.5-4s | Setup | One-line context, first visual proof |
| 4-14s | Beats | 4 to 6 beats, each 1.5-2.5s, one idea each |
| 14-17s | Payoff | The result or the number |
| 17-20s | CTA + logo | One action, RoidNet mark, handle or URL |

Every beat contains: one headline (2-5 words), one supporting visual element, one transition out. A beat changes something on screen every 0.5-0.8s even inside its duration (secondary motion: shape pops, underline draws, icon bounces, counter ticks).

## 5. Typography

- The face is **Alexandria Black**. One face, no priority list, no fallback chain.
- The renderer loads the TTF itself, waits for `document.fonts.ready`, and gates every render on a
  width check against the reference before it ships. **A silent fallback to a system Arabic face is a
  fail, not a warning.** It already cost us a rejected cut.
- Headline size: 140-220px on a 1080 wide canvas. Line height 1.1 to 1.2. Safe margins 80px left and right, 240px top, 380px bottom (platform UI).
- Direction is RTL. Set `direction: rtl` and `text-align: center` or right.
- Arabic letters connect. NEVER split a word into letters for animation, and never add letter-spacing. Animate per word or per line only.
- Mixed Arabic and Latin (brand names, numbers): isolate the Latin run with `unicode-bidi: isolate` and check the order visually.
- Use Modern Standard Arabic for all copy. Keep sentences short, no tashkeel unless required.
- No English fallback face. If a Latin line is needed it is set in Alexandria too.

## Type in motion (hard gate)

Every word that appears has to visibly change while it is on screen: grow, shrink, change colour, flip,
get underlined, get framed. A word that lands and then sits is a fail, not a style choice.

Run these three checks on your own render before it leaves:

| Check | Pass | Fail |
|---|---|---|
| A word held still | every word changes at least once while it is on screen | any word lands and holds unchanged |
| Change-event rate, counted on the rendered frames | above **1.6 per second** (the reference cut measures 1.84) | 1.6 or below |
| Longest static hold anywhere in the piece | under 0.4s | 0.4s or more |

- The floor is 1.6 change events per second. Count them on the rendered frames, not on the shot list:
  each entrance, scale, colour change, flip, underline, frame, cut, camera move and panel change counts
  once.
- **Nothing is allowed to sit still on screen at any point in the piece.** Not the background, not a
  panel, not the logo.
- Speed is the point. The doorway piece was rejected for slowing down: too slow, and he asked for much
  faster. When in doubt, take the faster read. That film is closed and is not a reference for pacing.

## Data in motion (required ingredient)

A video is not words only. Every video carries data motion: numbers that appear and animate, charts
and graphs that rise and fall, lines and arrows that draw and keep moving. Word play alone is not
enough. His words: "ليس فقط اللعب بالكلمات بشكل دائم، بل اللعب ايضا بالمخططات والرسوم البيانية والارقام
والتنازلية والتصاعدية. كل الفيديوهات يجب ان تحتوي على هذه".

**Pass/fail:** a piece with no animated data element fails. Every piece has at least one of these, and it
moves:

| Element | What it does on screen | Reach for |
|---|---|---|
| Counter | counts up or down to the figure, ticks while it runs | Recharts label, `@remotion/layout-utils` `fitText` so it never overflows, gsap easing |
| Chart or graph | a series rises or falls, bars grow, a line draws across | Recharts |
| Line or arrow | draws along its own length and keeps drifting, points at the thing | `@remotion/paths` |
| Marked figure | a hand-drawn circle, underline or box lands on the number | `@remotion/rough-notation` |
| Shape | badge, blob, ring or bracket builds and pulses | `@remotion/shapes` |
| Looping mark | a small animated icon that loops while the beat holds | `@remotion/lottie` |
| Panel | the data sits in a real dimensional panel, not on bare ground | `@mantine/core`, `components/` |

- Use the libraries already installed. Do not hand-roll a chart, a path draw or a counter when a library
  in this repo does it, and do not add a dependency to avoid one that is already here.
- The data element obeys the same pace gate as the type: it moves on the change-event floor, and it never
  sits still.
- Numbers are real or clearly framed as a simulation. Never invent a statistic and present it as fact.

## 6. Motion language

Use the pattern library in `references/motion-patterns.md`. Summary of rules:
- Prefer overshoot and snap easings over linear or plain ease-in-out.
- Entrances are fast (0.15-0.3s), exits are faster (0.1-0.2s).
- Stagger multiple elements by 40-80ms.
- Add anticipation (small pull-back) before big moves and settle after.
- Camera feel: slow constant push-in (100% to 106%) on holds, whip pans and punch zooms on transitions.
- Match cuts: end a shot on a shape or position that the next shot starts from.
- Do not use the same transition type more than twice in one video.
- **Banned in this house:** light sweeps and sheens, camera shake, oscillation. If a pattern list
  offers them, it is older than this file.

## Narration voice

The voice identity is **Sadachbia**, the approved RoidNet voice. Not a per-video choice, and never a new
voice for each video.

- **The delivery**, approved on 13 December: high energy, punchy, driving rhythm, hard stress on the key
  words, an audible smile, rising into the questions, zero monotone, quick between beats. Warm, expressive
  and conversational, with varied pacing, emphasis on the key words and natural pauses.
- **The script register for new episodes** is simple Arabic white with a light Levantine touch: short
  sentences, familiar words, the way a person explains something to a friend. No heavy classical Arabic,
  no slang only one city understands, no marketing language. This supersedes the older strong-Levantine
  direction for new episodes only; the earlier episodes keep the register they were written in.
- **The script is read as written.** It is never auto-translated into heavy MSA or a strong local dialect.
- **Instinct generates the narration itself** with a voice tool it can actually reach, in that one approved
  voice identity. The owner is never asked to supply an audio file or to pick a voice per video.
- **One take for the whole script.** Lines are cut out of it by silence, never generated one by one. Split
  only when a tool limit or the timing forces it, and keep the same voice.
- **Check pronunciation** of names, numbers, acronyms and borrowed technical terms before the final render.
- **Gate:** a film with a different voice, or with a flat read, does not ship.

The full language, delivery and script-quality rules are in `media-os/BRAND/BRAND-VOICE-AR.md`.

Charon is out. He rejected it twice on 13 December as not the RoidNet voice, and rejected a calm MSA read
of it as not energetic.

## 7. Sound design

Sound is half the quality. Plan it as a track list, not an afterthought.

- Music: 110-128 BPM, upbeat electronic, clean, minimal vocals. Royalty-free only. Lock the cut points to beats (every beat, every 2 beats, or every bar).
- Cut on the beat. Convert beat to frames: frames per beat = 30 * 60 / BPM. At 120 BPM that is 15 frames.
- SFX map (one per visual event):
  - Text slam: short low hit or thump
  - Word pop: soft click or pop
  - Whip / swipe transition: whoosh, 0.2-0.4s, pitch matches direction
  - Counter ticking: rapid tick loop, ending in a ding
  - Underline / draw: pen or scratch swish
  - Glitch: short digital stutter
  - Final logo: rising sweep into a clean hit
- Mix targets: music at -18 to -14 LUFS under SFX, SFX peaks at -6 dB, duck music 4 dB for 0.3s under each hit. Master at -14 LUFS integrated.
- Provide silence gaps of 2-3 frames before the biggest hit (hook slam, payoff) to make it land.

## 8. Workflow

1. Ask only for what is missing: topic, one-sentence promise, CTA, duration. If given, proceed without questions.
2. Write the hook first, three alternatives, pick the strongest.
3. Produce the shot list table (see output format).
4. Produce the sound sheet aligned to the same timecodes.
5. Implement. Default stack: Remotion (React) for programmatic video, or HTML + GSAP for previewable motion. If the user names After Effects or CapCut, output a manual build spec instead of code.
6. Self-check against the checklist in section 10 before delivering.

## 9. Output format

Shot list, one row per shot:

| # | Time | On-screen text (AR) | Visual | Motion in | Motion out | Sound | Notes |
|---|---|---|---|---|---|---|---|

Then: color tokens used, font and sizes, music direction with BPM, SFX list, and the code or build spec.

## 10. Quality checklist

- Frame 0 has motion and text.
- Hook is 6 words or fewer.
- No pure white background anywhere.
- Only brand colors used; highlight limited to one word per headline.
- No Arabic word split into letters, no letter-spacing on Arabic.
- Something changes on screen at least every 0.8s.
- No transition repeated back to back; 6+ distinct motion types per 15s.
- Every cut lands on a beat; every visual hit has an SFX.
- Text stays inside safe margins.
- Ends with one clear CTA and the RoidNet mark.
- No grey placeholder bars; every small line is real Arabic.
- Above 1.6 change events per second, counted on the rendered frames.
- No word lands and holds: every word visibly changes while it is on screen.
- No static hold anywhere in the piece reaches 0.4s.
- At least one animated data element: a counter, a chart, a drawn line or arrow, a marked figure.
- Nothing cropped; the frame was frozen and looked at.

## Measured gates

Numbers, measured on this machine. A cut that misses one does not ship. They are not taste, they are
what a rejected cut cost us.

| Gate | Reference | Pass |
|---|---|---|
| Change events per second | 1.84 on the reference cut, 0.42 on the flat version | above 1.6 |
| Headline width against the reference width | ratio 1.00 | at or above 0.99 |
| Worst word offset against the line onsets | 100ms window | inside 100ms |

- Change events are counted on the rendered frames, not on the shot list.
- The width ratio runs against the face the composition actually uses, measured in the renderer. A font
  that loaded somewhere in the page proves nothing.
- The offset is the worst word in the piece against the onset of its line.
- Violet and sheen are history, not rules: both were tried and rejected on sight.

## 11. Frame rules that are not negotiable

- **Layer stack, every frame:** dot grid, soft glow, card for screens and panels, pill for micro-copy.
  Texture must be felt, not seen.
- **No grey placeholder bars anywhere.** If a frame needs small type, it is real Arabic.
- **Motion floor:** above 1.6 change events per second, and every shot has one thing moving the eye.
- **The door is a motif, not a scene.** It opens the piece and closes it. No single visual carries the
  whole film.
- **Nothing is cropped.** Not the door, not the type, nothing.
- **Freeze the frame and look at it before anything goes to him.** If it would not survive his
  five-second read, it does not leave.
