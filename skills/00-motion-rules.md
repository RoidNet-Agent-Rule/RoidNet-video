# 00 · Motion rules (apply to all six styles)

How motion is built in this house, in one place so the six style files stay about their own look. Read this, then the style file.

Why it is separate: this house ships flat, hard-edged surfaces. The Remotion craft rules below are what we kept from that skill. Its five-layer stack (background mesh, colour grade, grain, vignette, glow), its palettes and its font suggestions are rejected on purpose and must not creep back in.

## Rule one: fast

Every video, all of them, fast. This is about time, not colour, so it sits above everything and it does not bend the flat palette or the hard edges: fast motion, still surfaces.

- Short holds, quick entrances, exits faster still.
- No beat lingers past the moment the eye has read it.
- Cuts land on the voice, not after it.
- The stillness below is one or two frames of contrast, not a pause.
- If a beat feels comfortable, it is too slow.

## Rule two: the first two seconds

The first two seconds decide whether anyone watches. Checkable, not a mood:

- The hook is chosen from scored candidates, never drafted once.
- The strongest word or number is on screen in the first frame, not the second.
- Something moves at full speed inside the first 400 milliseconds.
- No logo, no intro, no title card before the hook.
- If the first two seconds could be removed without losing the viewer, they are the wrong two seconds.

## Rule three: vary, always

- **Every video uses at least two treatments from `07-accent-library.md`.** One treatment for a whole video is a rejected look.
- **The treatments must differ inside the video**, and differ from the video before it. Never the same treatment twice in a row across a run.
- **Vary the motion too**, from `08-motion-vocabulary.md`. A video that varies accents but repeats one move is still one note.
- **No move twice in a row inside a video**, and do not open two consecutive videos with the same move.
- Identity does not change with the variation: one palette, Almarai and Alexandria, dimensional panels, one light direction.

## Rules we actually apply

1. **Springs and eased curves, always clamped.** No linear interpolation anywhere. Every interpolate has an easing and clamps at both ends.
2. **Entrances move two or three properties together** (opacity with translate and scale, or mask with scale), staggered three to six frames between elements. Nothing enters simultaneously. **Every beat has an exit, and the exit is faster than the entrance** (about 10 frames against 20).
3. **Idle breathing** on anything that sits on screen longer than two seconds: a slow sine on scale or position, small enough that it reads as alive, not as movement.
4. **Rhythm is HIT, hold, build, HIT**, and the hold is one or two frames of contrast, not a pause. Contrast reads expensive; lingering reads amateur.
5. **Sound sits two to three frames before the visual lands.** Risers into cuts, bass on the cut. Early feels synced, late feels broken.
6. **Loudness:** two-pass loudnorm to -14 LUFS integrated, true peak at or under -1 dBTP. Measure with ebur128, do not assume.
7. **One theme object** holds colours, easings and spring presets. No hex value, easing or font name is written inside a composition; they come from `colours.ts` and `theme.ts`.
8. **Render, extract frames, look at them, fix, re-render.** Every time, before anything is delivered. A render nobody looked at is not a render.

## Tools we build with (installed in the repo, 13 Dec)

- **Playwright** (`playwright-core`, driving the local Chrome). The big one. Do not draw a mockup
  of a site: open the real site headless, inject a real cursor, move it, hover, click, scroll, and
  record the real UI through CDP `Page.startScreencast` at 780x1688 for a 390x844 viewport. The
  panels then hold real software, and the overlay motion (cursor travel, hover state, scroll,
  paint) comes free and honest. Capture three passes: normal, scroll, and throttled
  (`Network.emulateNetworkConditions`, 400ms latency and 400KB/s) for any slow-load claim.
- **GSAP** (free for this use). Used for easing, not for timelines: `gsap.parseEase` feeds
  expo.out, power4.out, back.out and sine.inOut into the frame-driven interpolations, so entrances
  and camera moves carry weight and settle instead of reading linear. No GSAP timeline is seeked
  inside a composition; Remotion still owns time.
- **Not installed, deliberately:** shadcn/Radix and react-three-fiber. Real captures replace most
  mockups, and the one control panel built by hand reads correctly at this size. Revisit only if a
  beat needs authentic focus states or real 3D.

## Stills and panels: the software standard

The rule itself is `00-graphic-standard.md`. What follows is the concrete specification for a panel that holds software, and it does not repeat the rule:

- 32px corner radius, a layered soft shadow, a hairline edge, window chrome carrying the real domain.
- An inner shadow where the content is cropped, so the crop reads as a viewport rather than a cut-out.
- Real software inside, not a diagram of software: a real capture, or a mockup of the real interface.
- No collage, no sticky notes, no scribble, no hand-drawn frame, and never a flat rectangle as the main graphic.

## Speed budget (measured from the cut he accepted as the speed reference, 13 Dec)

Slow is the failure he keeps naming. These are the numbers the reference cut uses; start here, do
not drift back.

- **Entrance 0.18-0.20s.** Not 0.30. A panel slides in and is done in a fifth of a second.
- **Word stagger 50ms**, first word at 30ms. A full line is on screen inside 0.35s.
- **Camera lands in the first third of the beat.** Dolly, drift, push: all resolve by ~0.34 of the
  beat and then hold the framing. Never a move that runs the whole beat.
- **Eases: expo.out and back.out.** No sine drifts, no power1. Snap and settle.
- **Counters land fast**: a 0.23s value lands in 0.30s, 1.15 in 0.38, 2.64 in 0.55.
- **No holds.** If a beat has nothing left to do once it has landed, the beat is too long for its
  content: add content or cut the beat. A 0.55s flash of an unreadable panel is a defect, not speed.
- **Exits are hard cuts.** Zero frames, always faster than any entrance.
- **Nothing under 0.8s and nothing over 3s** unless a spoken line fills it.

## Numbers we use

- Frames, not seconds, and derived from `fps` from `useVideoConfig()`.
- Word stagger inside a line: 50ms, first word at 30ms. Beat entrance: 180-200ms. Camera resolved by about 0.34 of the beat, exits are hard cuts. These come from the speed budget above; where the two ever disagree, the budget wins.
- Idle breathing period: 2 to 4 seconds, amplitude 0.5 to 1.5%.

## The voice

Charon, always, for every RoidNet video. Read `17-voice-and-narration.md` and `../DECISIONS.md` D1
before writing a script or a mux note. Delivery: young creator energy, punchy and driving, quick but
every word clear, strong stress on the key words, an audible smile. The whole script is generated as
one take, never line by line. Fast-and-flat and intimate-whisper reads are rejected.

## Variety, craft and emphasis

Read `16-variety-craft-emphasis.md` before building any cut. It carries the variety budget (six
backgrounds, eight entrance kinds, six shape containers, none repeating in adjacent beats), the
motion-craft rules that make fast movement read beautiful (overlap, anticipation, overshoot and
settle, follow-through, weight, arcs, camera answering content, exit momentum, shadow with scale),
and the word-emphasis device (the punch, one word per line, chosen by the voice).

## Not applied

- **The five-layer stack stays banned:** background mesh, grade overlay, film grain, vignette and glow all at once, on every beat. What the graphic standard allows instead, settled 13 Dec 2026: one restrained grade for the whole piece, one real texture layer, neither of them over type, no glow on the hero element. That is a surface, not a stack.
- Any palette other than the locked five, and any face other than Almarai and Alexandria.
- Ken Burns on stills: our stills are real captures inside panels, and a drifting capture implies a camera we did not have. The camera push happens on the panel, not as a drift across the capture inside it.

## Measured gates: pass conditions, not advice (adopted 13 Dec 2026)

Every RoidNet video passes all of these before it leaves the machine. They are not style notes; a cut
that misses one is not ready. The numbers come from a frame-by-frame study of the references he
pointed at (`MOTION-VOCABULARY-fc68d891.md`, 13 Dec 2026); the "ours" figure in each one is what our
last piece measured, which is why the gate exists.

**G1 · Shot length.** Average shot 1.8 to 3.0 seconds. The longest typed shot is 4.5 seconds and only
if it carries at least nine visible change events. *Ours: 4.09 average, with a 12.27 second shot.*

**G2 · The glance rule.** Something visibly new at least every 0.5 seconds, never more than 0.6 apart:
at least 1.5 change events per second. *Ours: 0.42. This is the single number behind his
"repeated repeated repeated".*

**G3 · Motion energy.** No shot below 0.004 motion energy per frame. *Ours ran 0.0002 to 0.0034
against a corpus median of 0.0104.*

**G4 · Audio at the cut.** The piece never stops. *Measured in our last piece: 28.6% of the audio sat
below -45 dB with a 2.71s longest silent run, against 0.5% and 0.20s in the reference, and the 200 ms
before every one of our cuts was digital silence at -120 dB where the reference sits at -13 to -34 dB.
Every shot began out of nothing and ended into nothing, so a cut read as a reset instead of a
hand-over.* Four pass conditions:

- The bed never falls below -35 dB for more than 120 ms anywhere in the piece, and never in the 250 ms
  before a cut.
- A transition sound spans the cut: it starts 80 ms before, peaks on the cut frame, and ends 120 ms
  after.
- Silence is a tool: 0.18 to 0.25 s with a bed under it, never a hard drop.
- Each treatment's cue peaks on the settle frame of the movement, not on its first frame.

*Withdrawn, do not reinstate: the sound-onset-ratio gate (4 or higher on half the cuts). A control test
against the middle of the same shots showed three of four reference clips are no louder at the cut than
at the midpoint, so the reference does not put a hit on every cut. The spanning-transition rule is built
from the one measurable fact that no reference cut ever drops the level, plus picture evidence of a
movement in flight at the cut; it is not a measured effect length.*

**G5 · Entrance, transformation, exit.** Every typed state has one entrance, one mid-shot
transformation and one exit. No state may be built from a single entrance. *We had zero exits in
eleven shots.*

**G6 · The differentiation tuple.** Entrance treatment, size direction, accent position and camera
move. The tuple may not repeat within three shots.

**G7 · The fast register exists.** Two to three frame treatments for punctuation, alongside the
standard six to eight frame band. *Ours had no fast register at all.*

**G8 · The vocabulary is T1 to T14.** `08-motion-vocabulary.md` carries the fourteen named treatments,
each with its frame duration, curve, colour rule, sound cue and ban. The old punch, 22% scale plus a
straight bar always on word one, is **retired** and must not appear in a new cut.

## Acceptance gate: run this on every cut before it leaves the machine

The owner's list, in his words: speed, strong hooks, action movement, variety in the background, in
the entrance, in the exit, in the shapes, and beautiful. Walk it beat by beat and fix, do not ship
and explain.

1. **Speed** - no beat longer than it earns, nothing sitting still. Print the beat table with
   durations and check the mean; a beat over 3s needs a spoken line to justify it.
2. **Hook** - the strongest frame and the strongest line land inside the first two seconds.
3. **Action** - something is physically moving in every beat, not just fading in.
4. **Background** - it changes across the piece and no two consecutive beats share one. At least
   four treatments, one of which may be a full ink beat; a single dot grid for 30 seconds fails.
5. **Entrance** - no two consecutive beats use the same entrance.
6. **Exit** - every exit is faster than its entrance. A hard cut is the fastest exit there is.
7. **Shapes** - the graphic vocabulary varies: windows, bars, a ring, dials, a ruler strip, a
   control panel, an end card. The same rounded rectangle six times fails.
8. **Beautiful** - pause any frame and it looks like something a studio shipped. If it would not go
   in a portfolio, it is not ready.

9. **Variety count** - at least six backgrounds, eight entrance kinds and six shape containers, and
   no two consecutive beats sharing a background, an entrance kind or a container.
10. **Emphasis** - one punched word per line at most, chosen by where the voice stresses, never the
    same word position twice in a row.

Two checks that catch what the eye misses: build a voice-only track and run `silencedetect` on it
(no gap longer than a breath, and the voice must reach the loop point), and open full-size frames at
the hook, the middle and the close to look for clipping and blank beats.
