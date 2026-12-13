# 08 · Motion vocabulary

> **Superseded on colour and motion, 13 Dec 2026.** Violet/purple, sheen and light sweeps, and camera shake are banned. `SKILL.md` at the repo root is the doctrine and wins wherever this file disagrees.

How things move. The accent library is static; this is the movement that carries it.

Every move below was observed in the owner's own reference (Reel 2) or in a cut we shipped, so the name means something specific. Where it comes from the reference, the beat it happens on is named.

| Move | What it actually is | Where it was seen |
|---|---|---|
| scale up | the element grows from 1.8 to 1 in about 220ms, fast then settling | Reel 2 beat 1, the word that slams |
| scale down | starts large and shrinks to its resting size, used to enter a detail | Reel 2 beat 10, the phone shrinking to 15% before the lock opens |
| slide or track in | the line arrives from one side over about 300ms with a 14px blur that resolves | Reel 2 beat 4, the eye beat |
| rise from a mask | the word rises from behind a horizontal mask, one line height, 8 to 10 frames | Reel 2 beats 5 and 11 |
| flip in | rotateX 90 to 0 in perspective, 320ms | Reel 2 beat 7, the toggles |
| drop in | arrives from above the frame with a slight overshoot | Reel 2 beat 3 |
| pop | scale 0 to 1 on an overshoot curve | Reel 2 beat 8, the comparison cards |
| enter from the middle | revealed from its own centre outward, an iris or a scale from zero | our 13 Dec cut, the transition set |
| burst into place | several small elements fly outward from one point and settle, staggered 40 to 120ms | Reel 2 beat 5, the items leaving the box |
| break apart | one shape splits into pieces that separate on the same axis, then hold | the hook beat: crack lines radiate, the frame shakes |
| zoom in | the stage scales up while the type holds, 1 to 1.25 over the beat | Reel 2, every beat carries a 1 to 1.05 push |
| zoom out | the stage pulls back to reveal more of the field, used to end a section | our cut, the exit before the capture beat |
| wipe reveal | a hard-edged mask travels across the frame, the next treatment behind it | our transitions, four types cycling |
| cut on impact | no transition at all: the frame changes on the sound | every slam beat |

## Rules

- **Vary the movement, not only the treatment.** A video that scales up on every beat is wrong even if the accents vary.
- **No move twice in a row** inside one video, and do not open two consecutive videos with the same move.
- **Every entrance has an exit, and the exit is faster.** About 10 frames against 20.
- **Fast.** If a move can be read before it finishes, it is too slow.
- **A break or an explosion may break the frame, never the words.** Crack lines stop short of the type and fade before they reach it.
- **One move per beat.** Two simultaneous moves compete and neither reads.

## Gap, stated plainly

The five-channel study notes are not in this repository, so this table is grounded in Reel 2 (studied frame by frame) and in the cuts we shipped, not in those channels. When the channel study is available, extend the table with what those videos actually do, beat by beat, rather than renaming what is already here.

## The vocabulary: T1 to T14

Transcribed from the frame-by-frame study of the references, 13 Dec 2026, section 5. The study is in
this repository at `../notes/motion-vocabulary-2026-12-13.md`, so the numbers can be checked rather
than trusted. Frame numbers are at 30 fps on a 1080x1920 canvas, and "settled" means the element stops
moving.

Durations sit on measured bands, not on taste: **fast 2 to 3 frames** (67-100 ms, the p25 of the
corpus), **standard 6 to 8 frames** (200-267 ms, the median), **slow build 17 to 23 frames**
(567-767 ms, the p75 and the one long build in reference B).

| # | Name | Trigger | Duration | Curve | Colour rule | Sound cue |
|---|---|---|---|---|---|---|
| T1 | **GROW** | the word carries the idea of increase, gain, or the answer | 6 f to settle, 1 f overshoot to 112%, 2 f back to 100 | scale 0.72 to 1.12 (f4) to 1.00, ease-out cubic on the first leg | ink word stays ink; only the accent word may take cyan | short upward pitch tick, 40 ms |
| T2 | **SNAP-SHRINK** | a word that closes an argument, or a wrong idea being dismissed | 3 f | scale 1.18 to 1.00, ease-out | accent word drops to ink on landing | single dry click |
| T3 | **TAKE-COLOUR** | one word per frame, maximum, on the word that names the subject | 4 f wipe (mask left to right in RTL, right to left in LTR), or 2 f snap | flat fill, no curve needed | ink to cyan, or ink to violet, never both in one frame | soft chime, 60 ms, starts on frame 1 |
| T4 | **FLIP-90** | a word replaced by its opposite, or a state turning | 6 f | rotateY 0 to 90, ease-in out, ease-out in, second word enters on f4 | both faces ink; the incoming face may be violet | paper flap, 50 ms |
| T5 | **FLIP-180** | the strongest reversal in the script, once per piece at most | 12 f | rotateY 0 to 180 continuous, ease-in-out, midpoint at f6 with the word at 40% scale | ink to cyan across the turn | whoosh 180 ms with the peak at the midpoint |
| T6 | **ELASTIC-BEND** | a word under load: too many steps, too much weight, a stretch | 10 f | scaleX 1 to 1.18 and scaleY 1 to 0.86 at f4, damped spring back over 6 f, skew 6 degrees at peak | ink only; the bend is the emphasis | rubber stretch, 90 ms, pitched down |
| T7 | **RISE** | the default entrance for a new line, entry from below | 6 f, 2 f stagger per word | y from +38 px to 0, opacity 0 to 1 over the first 3 f, ease-out | ink | low thud, 30 ms |
| T8 | **DROP** | the line lands as a conclusion, entry from above | 5 f | y from -52 px to 0, ease-in then a 1 f stop, 1 f settle bounce of 4 px | ink; the landed word may take violet | wood tap, 40 ms |
| T9 | **UNDERLINE-DRAW** | the word the whole frame is about | 6 f | a 3 px rule grows 0 to 100% width, ease-out, offset 10 px below baseline | rule is cyan; word stays ink | pencil scratch, 60 ms |
| T10 | **FALL** | an idea being discarded, an exit | 8 f | y 0 to +120 px, rotation 0 to 14 degrees, ease-in quadratic, opacity to 0 over the last 3 f | ink, fading | paper slide-off, 70 ms |
| T11 | **WRITTEN** | any line that is being spoken as it appears | 3 f per word, 2 f stagger, so a 4-word line lands in 11 f | width mask 0 to 100% per word, left to right for LTR, right to left for RTL, no scale | ink | one tick per word, 20 ms |
| T12 | **HANDOVER** | every shot boundary, without exception | 5 f, starting 5 f before the cut | the outgoing word takes the next treatment's mirror: falls if the next rises, shrinks if the next grows | ink out, cyan in | whoosh that peaks exactly on the cut |
| T13 | **BREATHE** | any word that has been settled for more than 20 f | 20 f, loopable | scale 1.00 to 1.03 to 1.00, y drift 2 px, ease-in-out | unchanged | none, it is visual only |
| T14 | **TRACK** | a word that travels to make room, or arrives from off-frame | 4 f | x from +160 px to 0 with 6 px of blur on frames 1 and 2, ease-out | ink | short swish, 40 ms |

### Bans that keep the old failure out

- No treatment may repeat in two consecutive frame-states. Not the name, not the direction.
- T7 and T8 may not both be "up" in a row: if the previous frame rose, this one drops, tracks, or is
  written.
- No frame may be built from a single entrance. Every typed frame needs one entrance, one mid-shot
  transformation (T3, T4, T6, T9, T13, or a word being written) and one exit (T10 or T12).
- **The old punch is retired.** 22% larger plus a bar, once per shot, always on word 1, is gone.
  Emphasis is T3 or T9 on the word that carries the meaning, and its position must vary.

### Four of these are extrapolations, not measurements

He named four moves that the reference does not show cleanly. Each is built from the closest measured
behaviour, and a future session must not read them as measured:

- **T5 FLIP-180.** No clean 180-degree word turn appears in the 44 measured clips or in either primary
  reference. The 12 frames are built by doubling the measured 6-frame half-turn (reference B shots 11
  and 12, 133 ms and 267 ms, both ease-out with motion blur).
- **T6 ELASTIC-BEND.** No elastic deformation on a word is measurable in the corpus. The nearest
  evidence is the overshoot-and-settle on arriving elements (2 of 19 shots, 2 to 4 frames). The 10-frame
  spring is scaled up from that, and it is **the least-evidenced item in the list**.
- **T10 FALL.** Falls appear as exits, and none was isolated cleanly at 30 fps. The measured exit
  behaviour (leaving on a cut with blur) plus an ease-in curve is an extrapolation.
- **T9 UNDERLINE-DRAW.** The reference does draw rules and connectors, measured at 4 to 6 frames for a
  full-frame line at constant stroke speed; T9 applies that measured stroke behaviour to a rule under a
  word.
