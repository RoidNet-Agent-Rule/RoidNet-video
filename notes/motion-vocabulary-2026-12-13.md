# RoidNet motion vocabulary, measured from the references

Built for the rebuild of the rejected piece. Technique only. Our identity stays navy and paper with cyan as the only accent; nothing here comes from the reference palette.

Every number below is measured from the files listed in section 1 with a frame-differencing rig (30 fps analysis, frame-accurate shot boundaries, per-shot entrance settling, motion energy, audio onset at each cut). Where a number is an estimate or a detector limit, it says so.

---

## 1. What was measured, and how far it goes

| Ref | File | Length | Shots | Source |
|---|---|---|---|---|
| A | `video-a58a2990.mp4` (Mutqin feed recording) | 34.47 s, 478x850 | 31 states / 30 transitions | his own send, primary |
| B | `7709418714625559815.mp4` (khaam.hq, the single post he pointed at) | 49.04 s, 576x1024 | 19 shots | `vm.tiktok.com/ZSGBMCBcR/` resolved to `tiktok.com/@khaam.hq/video/7709418714625559815` |
| C | 44 clips pulled from the five channels he sent on 12 Dec (@khaam.hq, @5bzh.co, @mutqintech, @valyou_lb, @sociall_team) | 14 s to 318 s | 362 shots total | downloaded and measured |
| D | `RoidNet-04-door-45s-3247b8b0.mp4` | 45.00 s, 1080x1920 | 11 shots | the rejected piece, audited only |

Limits, stated plainly:

- The rig reads pixels, not words. Word counts in section 2 are read visually off extracted frames; timing and motion are measured numerically.
- Whole-frame motion energy under-reports small type moves. A single word scaling 22 percent on a 1080-wide frame moves about 0.4 percent of the pixels, which sits under the detector floor. So "no overshoot detected" for our piece is confirmed by the builder's own account (fixed 0.18 s entrances, no exit), not by the detector alone.
- Auto-captions were not used for any timing claim.

---

## 2. Reference A: the Mutqin recording

**Correction to the brief.** This is not several videos scrolling past. It is one continuous piece: the caption under the video, the like, comment, save and share counts (67 / 21 / 114 / 46) and the account handle never change across the 34.5 s, and the on-screen counter runs from 04:00:25 to 04:01:35 straight through. What changes is the video's own internal states. That makes it a better sample than a feed scroll: it is one piece's shot sequence, and it repeats one template 11 times.

Measured template, per state:

One timing caveat: the on-screen counter runs 04:00:25 to 04:01:35 across the 34.5 s of recording, about 70 s of counter inside 34.5 s of file. Either the recording is sped up or the counter is decorative. Every duration below is in the recording's own timebase; if the recording is sped up, scale holds and transitions by the same factor.

| Property | Measured |
|---|---|
| Headline glyph height | 0.036 to 0.039 of frame height (31 to 33 px at 850 px tall). About 4 percent, not full bleed |
| Words per headline | 1 to 4, median 2 |
| Accent words per headline | exactly 1, always |
| Accent horizontal centre | 0.33, 0.45, 0.48, 0.52, 0.55, 0.60, 0.66, 0.77 of frame width. It moves across the line, it is not pinned to the first word |
| Accent colour read off pixels | #ff5d24 at t=12.0, #ff3058 at t=33.0 (saturated orange-red, one accent only) |
| Panel | 0.78 x 0.54 of frame at t=12.0, 0.64 x 0.50 at t=33.0, centred (cx 0.49 to 0.54, cy 0.47 to 0.49), rounded, soft edge glow, filling most of the content column |
| Background luminance | 0.118 to 0.122 (near-black navy) |
| State hold | 0.33 s to 4.10 s, most states 0.33 to 1.6 s |
| Transition duration | 33 to 1000 ms, 24 of 30 transitions between 33 and 367 ms |
| Mid-shot change | continuous. The headline band changes pixels on 20 of 24 consecutive frames inside a single state |

What the recording proves about its own system: it never holds a composition still. Inside one state the headline re-writes, the accent word moves, and the panel content advances. Nothing is frozen for a second.

---

## 3. Reference B: the single post he pointed at

49.04 s, 30 fps, 19 shots, 18 cuts.

| Measure | Value |
|---|---|
| Average shot length | 2.58 s (77 frames) |
| Shortest shot | 0.20 s (6 frames) |
| Longest shot | 9.20 s (276 frames) |
| Cuts per 10 s | 3.67 |
| Entrance settle time, median | 200 ms (6 frames) |
| Entrance settle time, range | 100 ms (3 frames) to 767 ms (23 frames) |
| Easing on entrance | ease-out (decelerating) on 13 of 19 shots |
| Overshoot detected | 2 of 19 shots |
| Discrete change events per second | 1.84 |
| Loudness | -21.6 LUFS |
| Audio onset ratio at cuts | median 2.7, max 42.1 (a hit landing on the cut) |

Per-shot table:

| # | Start | Dur | Entrance | Direction | Easing | Onset ratio |
|---|---|---|---|---|---|---|
| 0 | 0.00 | 2.00 | 33 ms | - | - | 42.1 |
| 1 | 2.00 | 0.90 | 300 ms | down | ease-out | 1.4 |
| 2 | 2.90 | 4.27 | 167 ms | up | ease-out | 8.3 |
| 3 | 7.17 | 3.17 | 167 ms | up | ease-out | 1.6 |
| 4 | 10.33 | 6.87 | 767 ms | up | ease-out | 1.5 |
| 5 | 17.20 | 9.20 | 167 ms | up | ease-out | 1.2 |
| 6 | 26.40 | 4.33 | 167 ms | up | ease-out | 2.7 |
| 7 | 30.73 | 1.80 | 233 ms | in-place | ease-out | 2.3 |
| 8 | 32.53 | 0.80 | 100 ms | in-place | - | 0.9 |
| 9 | 33.33 | 1.97 | 200 ms | up | ease-out | 3.3 |
| 10 | 35.30 | 0.90 | 333 ms | up | linear | 0.6 |
| 11 | 36.20 | 0.67 | 133 ms | down | ease-out | 1.3 |
| 12 | 36.87 | 2.10 | 267 ms | down | ease-out | 14.3 |
| 13 | 38.97 | 1.53 | 300 ms | up | linear | 3.5 |
| 14 | 40.50 | 0.20 | 167 ms | down | linear | 25.7 |
| 15 | 40.70 | 0.93 | 133 ms | up | ease-out | 4.4 |
| 16 | 41.63 | 1.30 | 233 ms | up | ease-out | 6.8 |
| 17 | 42.93 | 3.70 | 233 ms | up | ease-out | 36.1 |
| 18 | 46.63 | 2.40 | 233 ms | up | ease-out | 1.1 |

Two behaviours visible in the frame strips that the numbers alone miss:

1. **Every cut arrives with motion blur.** Elements travel most of their distance inside 2 to 4 frames, so the first two frames after a cut are smeared. Nothing enters at its final position at final size; it arrives there.
2. **The long shot is not a hold.** Across the 9.2 s shot at 17.20 s, one element at a time takes the red label and the illustration answers it, about once per second: الموضوع, الخام, والأزرار والخط, الكلام, الترتيب, الحركة, التأثيرات. That is the glance rule in its purest form, and it is the single behaviour our piece has none of.

---

## 4. Corpus: 44 clips, 362 shots

| Measure | p25 | Median | p75 | p90 |
|---|---|---|---|---|
| Shot length | 1.30 s | 3.13 s | 6.93 s | 18.4 s |
| Entrance settle | 67 ms (2 f) | 233 ms (7 f) | 567 ms (17 f) | 1033 ms (31 f) |
| Motion energy per frame | 0.0066 | 0.0104 | 0.0189 | 0.0297 |

- Entrance direction: 135 from below, 112 from above, 27 in place, 88 with no measurable travel. Both vertical directions are in routine use; neither dominates.
- Easing: 60 clear ease-out, 6 ease-in, 179 near-linear (mostly slow builds and drift, where a linear read is expected).
- Audio onset ratio at cuts: median 8.17, p75 25.7, p90 65.5. Sound landing on the cut is the norm, not decoration.
- Pacing spread across channels is wide: 0.9 to 9.4 cuts per 10 s. The fast end (9.4 and 7.3 cuts per 10 s) comes from the clips with 53 shots in 56 s and 18 shots in 25 s.

---

## 5. Part 1: the word treatments

Frame numbers are at 30 fps on a 1080x1920 canvas. "Settled" means the element stops moving. Each treatment names when it is allowed and when it is banned, so the piece cannot collapse back to one entrance plus a punch.

Durations are grounded in the measured bands: fast band 2 to 3 frames (67 to 100 ms, the p25 of the corpus), standard band 6 to 8 frames (200 to 267 ms, the median), slow build 17 to 23 frames (567 to 767 ms, the p75 and the one long build in reference B).

| # | Name | Trigger | Duration | Curve | Colour rule | Sound cue |
|---|---|---|---|---|---|---|
| T1 | **GROW** | the word carries the idea of increase, gain, or the answer | 6 f to settle, 1 f overshoot to 112 percent, 2 f back to 100 | scale 0.72 to 1.12 (f4) to 1.00, ease-out cubic on the first leg | ink word stays ink; only the accent word may take cyan | short upward pitch tick, 40 ms |
| T2 | **SNAP-SHRINK** | a word that closes an argument, or a wrong idea being dismissed | 3 f | scale 1.18 to 1.00, ease-out | accent word drops to ink on landing | single dry click |
| T3 | **TAKE-COLOUR** | one word per frame, maximum, on the word that names the subject | 4 f wipe (mask left to right in RTL, right to left in LTR), or 2 f snap | flat fill, no curve needed | ink to cyan, or ink to violet, never both in one frame | soft chime, 60 ms, starts on frame 1 |
| T4 | **FLIP-90** | a word replaced by its opposite, or a state turning | 6 f | rotateY 0 to 90, ease-in on the way out, ease-out on the way in, second word enters on f4 | both faces ink; the incoming face may be violet | paper flap, 50 ms |
| T5 | **FLIP-180** | the strongest reversal in the script, once per piece at most | 12 f | rotateY 0 to 180 continuous, ease-in-out, midpoint at f6 with the word at 40 percent scale | ink to cyan across the turn | whoosh 180 ms with the peak at the midpoint |
| T6 | **ELASTIC-BEND** | a word under load: too many steps, too much weight, a stretch | 10 f | scaleX 1 to 1.18 and scaleY 1 to 0.86 at f4, then a damped spring back over 6 f, skew 6 degrees at peak | ink only; the bend is the emphasis | rubber stretch, 90 ms, pitched down |
| T7 | **RISE** | the default entrance for a new line, entry from below | 6 f, 2 f stagger per word | y from +38 px to 0, opacity 0 to 1 over the first 3 f, ease-out | ink | low thud, 30 ms |
| T8 | **DROP** | the line lands as a conclusion, entry from above | 5 f | y from -52 px to 0, ease-in then a 1 f stop, 1 f settle bounce of 4 px | ink; the landed word may take violet | wood tap, 40 ms |
| T9 | **UNDERLINE-DRAW** | the word the whole frame is about | 6 f | a 3 px rule grows 0 to 100 percent width, ease-out, offset 10 px below baseline | rule is cyan; word stays ink | pencil scratch, 60 ms |
| T10 | **FALL** | an idea being discarded, an exit | 8 f | y 0 to +120 px, rotation 0 to 14 degrees, ease-in quadratic, opacity to 0 over the last 3 f | ink, fading | paper slide-off, 70 ms |
| T11 | **WRITTEN** | any line that is being spoken as it appears | 3 f per word, 2 f stagger, so a 4-word line lands in 11 f | width mask 0 to 100 percent per word, left to right for LTR, right to left for RTL, no scale | ink | one tick per word, 20 ms |
| T12 | **HANDOVER** | every shot boundary, without exception | 5 f, starting 5 f before the cut | the outgoing word takes the next treatment's mirror: falls if the next rises, shrinks if the next grows | ink out, cyan in | whoosh that peaks exactly on the cut |
| T13 | **BREATHE** | any word that has been settled for more than 20 f | 20 f, loopable | scale 1.00 to 1.03 to 1.00, y drift 2 px, ease-in-out | unchanged | none, it is visual only |
| T14 | **TRACK** | a word that travels to make room, or arrives from off-frame | 4 f | x from +160 px to 0 with 6 px of blur on frames 1 and 2, ease-out | ink | short swish, 40 ms |

Bans that keep the old failure out:

- No treatment may repeat in two consecutive frames-states. Not the name, not the direction.
- T7 and T8 may not both be "up" in a row: if the previous frame rose, this one drops, tracks, or is written.
- No frame may be built from a single entrance. Every typed frame needs one entrance, one mid-shot transformation (T3, T4, T6, T9, T13, or a word being written) and one exit (T10 or T12).
- The punch as we built it (22 percent larger plus a bar, once per shot, always on word 1) is retired. Emphasis is T3 or T9 on the word that carries the meaning, and its position must vary.

---

## 6. Part 2: drawing technique

What separates the reference from our piece is not the palette, it is that every element is *built* in front of the viewer rather than placed.

**Panel build (measured 100 to 267 ms, 3 to 8 frames).** A panel is never faded in as a finished rectangle. Build order:

1. Frame 1 to 2: the border draws itself, starting from the corner nearest the reader's eye line (top right in RTL), 2 px stroke, growing to full perimeter in 2 frames.
2. Frame 2 to 4: the fill wipes in behind the border from the same corner, at 85 percent opacity, 1 frame behind the stroke.
3. Frame 4 to 6: contents arrive inside the panel, 1 to 2 frames apart, each with its own RISE or WRITTEN. A panel with three rows takes three arrivals, not one.
4. Frame 6 to 8: the soft edge shadow grows from 0 to 12 px blur. This is the "drawn, not pasted" tell: the shadow arrives last and separately.

**Icon or object bring-in (measured 2 to 4 frames of travel, with motion blur).** The GitHub-style move he pointed at:

1. The icon enters from 40 percent off its final position, at 60 percent scale, with 8 px directional blur along its travel axis. Frames 1 to 2.
2. It overshoots to 106 percent at frame 3 and settles to 100 percent by frame 5. Overshoot is short and small, never bouncy.
3. A 1-frame contact flash: a 6 percent white overlay at 20 percent opacity on the landing frame, gone the next frame. This is what makes it read as "put down" rather than "appeared".
4. The blur clears on the landing frame. Blur that lingers reads as cheap.

**Line-work rule.** Anything that represents a connection (a link, an arrow, a chain) is drawn from the origin to the destination at a constant stroke speed, 4 to 6 frames for a full-frame line, with the arrowhead appearing only on the final frame. Never fade a line in.

**Assembly rule.** A frame that shows three things must show three arrivals. The measured reference never presents a completed composition at a cut: the first two frames after every cut are in motion.

---

## 7. Part 3: the glance rule

**The number.** Reference B produces 1.84 discrete change events per second; the Mutqin recording changes pixels on 20 of 24 consecutive frames inside a single state; the fast corpus clips run 1.78 events per second. Our rejected piece produces 0.42 per second. The gap is 4.2 to 4.4 times.

**The rule.** From the first frame of a shot to the last, something must be visibly new at least every 0.5 s, and never more than 0.6 s apart. A shot that cannot carry an event every 0.5 s is too long and must be cut shorter.

Permitted glance events, cheapest first:

1. A word being written (T11): 3 frames per word, 2 frame stagger. This is the one he named directly: the text comes down word by word and is written as it appears.
2. A word taking colour (T3): 4 frames.
3. An underline drawing (T9): 6 frames.
4. A breathe (T13): 20 frames of 3 percent scale drift, which covers a gap without announcing itself.
5. A new element arriving inside the panel: 5 to 8 frames.
6. The accent moving from one word to another: two T3 events, 4 frames each, 6 frames apart.

**Word-by-word, measured.** In the Mutqin recording the headline band changes on 20 of 24 frames through a state change, and the width of the text mask grows in steps rather than in one jump. In our piece the strip at 4.05 s shows each word arriving whole at final size, 50 ms apart: three words in about 6 frames, each one present the instant it appears, nothing written, nothing to catch.

---

## 8. Pacing and framing rules

| Rule | Value | Why |
|---|---|---|
| Average shot length | 1.8 to 3.0 s | reference B is 2.58 s, corpus median 3.13 s, ours 4.09 s |
| Longest typed shot | 4.5 s, and only with 9 or more glance events inside it | our longest was 12.27 s with motion energy 0.0007 |
| Shortest shot | 6 frames allowed, for a punctuation beat | reference B has a 0.20 s shot |
| Cuts per 10 s | 3.0 to 5.0 for a talking piece | reference B 3.67, ours 2.22 |
| Words on screen at once | 5 maximum, 1 to 3 preferred | Mutqin headlines are 1 to 4 words, median 2 |
| One-word frames | at least 1 in every 3 shots | our piece has none: every state is two centred lines |
| Type size | must move in both directions across the piece; no monotonic drift | ours went 74 to 56 across 12 states, which reads as winding down |
| Sound on the cut | no dead air: the bed never drops below -35 dB before a cut, and the transition sound spans the cut (from -80 ms to +120 ms) | reference B keeps audio continuous through every cut; ours is at -120 dB for 200 ms before every cut (section 12) |

**Consecutive-shot differentiation.** Two consecutive shots must differ in all four of these, checked as a 4-tuple that may not repeat within three shots:

1. Entrance treatment (T1 to T11, by name).
2. Size direction: the first word grows or shrinks relative to the previous shot's first word.
3. Accent position: first word, middle word, or last word.
4. Camera move: in, out, left, right, or none.

Our piece fails this on seven of twelve states, where the entrance is reused from the state before, and it never varies accent position beyond word 1 in eight of twelve.

---

## 9. Audit of the rejected piece, shot by shot

Measured: 45.00 s, 11 shots, average 4.09 s (122 frames), shortest 1.60 s, longest 12.27 s, 2.22 cuts per 10 s, glance 0.42 events per second, loudness -21.3 LUFS.

| # | In | Dur | Entrance | Motion energy | Verdict | Reason |
|---|---|---|---|---|---|---|
| 1 | 0.00 | 2.00 | 133 ms, up, near-linear | 0.0012 | FAIL | entrance only, no mid-shot event, no exit; entrance reused from the builder's fixed set with no follow-through |
| 2 | 2.00 | 2.10 | 167 ms, up, near-linear | 0.0019 | FAIL | same entrance direction as shot 1; accent on word 1 again; nothing after the entrance |
| 3 | 4.10 | 2.20 | 100 ms, no easing | 0.0012 | FAIL | 100 ms then frozen for 2.1 s; no glance event in 63 frames |
| 4 | 6.30 | 4.50 | 167 ms, down, ease-in | 0.0009 | FAIL | 4.5 s with motion energy under 0.001; ease-in on an entrance reads as reluctant |
| 5 | 10.80 | 2.20 | 200 ms, up, near-linear | 0.0034 | PARTIAL | best shot in the piece for motion, still no exit and no second event |
| 6 | 13.00 | 11.03 | 33 ms | 0.0010 | FAIL | 11 s hold, 331 frames, motion energy 0.0010: 85 to 90 percent frozen, exactly the builder's own account |
| 7 | 24.03 | 1.83 | 167 ms, down, near-linear | 0.0023 | PARTIAL | correct length, but entrance repeats shot 4 |
| 8 | 25.87 | 12.27 | 33 ms | 0.0007 | FAIL | longest and flattest shot in the piece; 368 frames with no event |
| 9 | 38.13 | 2.27 | 167 ms, up, near-linear | 0.0025 | PARTIAL | length fine, entrance repeats shots 2 and 5 |
| 10 | 40.40 | 3.00 | 33 ms | 0.0002 | FAIL | motion energy 0.0002 is a still image held for 3 s |
| 11 | 43.40 | 1.60 | 67 ms, up | 0.0013 | FAIL | closing beat is a door and a question with nothing moving; the piece ends on the flattest frame |

Aggregate failures against the spec:

- **Dead time.** 23.3 s of 45 s (52 percent) sits in shots of 4.5 s or longer with motion energy below 0.0011.
- **No exits.** Zero exits in eleven shots. Every shot ends on a hard cut. T12 is absent entirely.
- **One entrance family.** Up or down, once per word, fixed 0.18 s, 50 ms stagger, no overshoot, no colour change, no flip, no bend, no fall, no underline drawing, no written word.
- **Frozen after entrance.** 85 to 90 percent of every typed shot is a still frame, per the builder, and the detector agrees (motion energy 0.0002 to 0.0034 against a corpus median of 0.0104).
- **Monotone size.** 74 down to 56 across the piece; no frame grows.
- **Fixed composition.** Twelve states, all two centred short lines, same line height and gap, same panel class. No one-word frame, no full-bleed frame.
- **Dead air before every cut.** 28.6 percent of the piece sits below -45 dB, the longest silent run is 2.71 s, and the 200 ms before every measured cut is digital silence (-120 dB). Each shot therefore starts out of nothing and stops into nothing. Reference B has 0.5 percent of its audio below -45 dB and never drops out for longer than 0.20 s. See section 12.

---

## 10. Moves he named that the reference does not show clearly

Stated as he asked, with the closest measured reading rather than a guess.

- **FLIP-180.** No clean 180-degree word turn appears in the 44 measured clips or in either primary reference. Closest measured reading: the two-face transitions in reference B (shots 11 and 12, 133 ms and 267 ms, both ease-out, both with motion blur across the change). T5's 12-frame duration is built by doubling that measured 6-frame half-turn, not measured directly.
- **ELASTIC-BEND.** No elastic deformation on a *word* is measurable in the corpus. The nearest evidence is the overshoot-and-settle on arriving elements in reference B (2 of 19 shots, 2 to 4 frames of overshoot). T6's spring is therefore specified from that overshoot behaviour, scaled up to 10 frames, and should be treated as the least-evidenced item in the list.
- **FALL.** Falls appear as exits rather than as emphasised entrances, and none was isolated cleanly at 30 fps in the measured set. T10 uses the measured exit behaviour of reference B (elements leaving on a cut with blur) with an ease-in curve added, which is an extrapolation.
- **UNDERLINE-DRAW.** The reference draws rules and connectors, measured at 4 to 6 frames for a full-frame line at constant stroke speed (section 6). T9 applies that measured stroke behaviour to a rule under a word.

---

## 10b. How far the rejected piece is, in frames

Same 30 fps canvas, so the two columns are directly comparable.

| | Rejected piece | Reference B (khaam post) | Gap |
|---|---|---|---|
| Average shot | 122 f (4.09 s) | 77 f (2.58 s) | 45 frames too long per shot |
| Longest shot | 368 f (12.27 s) | 276 f (9.20 s), and that one carries an event every second | 92 frames, and ours carries none |
| Fastest treatment | 33 to 200 ms measured; the builder states a fixed 180 ms (5.4 f) for every entrance | 67 to 100 ms fast band (2 to 3 f), 200 ms median to settle | ours has no fast register at all; every entrance sits at the median |
| Treatments per shot | 1 (the entrance) plus 1 punch | 3 to 9 (entrance, mid-shot answer, exit) | the missing two thirds |
| Glance events per second | 0.42 | 1.84 | 4.4x |
| Motion energy per frame | 0.0002 to 0.0034 | 0.0073 to 0.0769 across its shots | 8 to 10x |

Reading it plainly: our piece is not too slow in its entrances, it is too slow everywhere else. A 5.4-frame entrance against a 7-frame reference median is close. What is missing is the 2-to-3-frame fast register for punctuation, the mid-shot answer, and the exit, and then the 45 extra frames of stillness that each shot holds after its single move has finished.

## 11. How to check the rebuild against this

1. Measure the new piece with the same rig: shot count, average shot length, longest shot, cuts per 10 s, glance events per second, per-shot motion energy, audio onset ratio at each cut.
2. Pass conditions: average shot 1.8 to 3.0 s, longest typed shot 4.5 s or less, glance at least 1.5 events per second overall, no shot below 0.004 motion energy, onset ratio 4 or higher on at least half the cuts.
3. Walk the 4-tuple table for consecutive shots; any repeated tuple within three shots is a rejection.
4. Watch the piece with the sound off first, then with sound only. If either pass is boring, the glance rule or the sound-on-cut rule is failing.

## 12. Sound at the cut, measured

Method: mono 16 kHz, 10 ms window with a 5 ms hop, level in dB. For every cut I measured the peak gain over the 0 to 50 ms after the cut against the level 150 to 10 ms before it, then ran the identical measurement at the midpoint of the same shots as a control. A cut that carries a sound effect must beat its own control.

| Clip | Cut gain, median | Control gain, median | Cut p90 | Control p90 |
|---|---|---|---|---|
| Reference B (khaam post) | 0.0 dB | 4.0 dB | 23.8 dB | 30.7 dB |
| 7684400697646812423 (18 shots in 25 s) | 10.5 dB | 13.0 dB | 15.9 dB | 18.1 dB |
| 7683578274810744071 (53 shots in 56 s) | 3.8 dB | 2.8 dB | 15.7 dB | 11.5 dB |
| 7676958502975245585 | 14.5 dB | 1.6 dB | 22.5 dB | 8.8 dB |
| Rejected piece | 92.6 dB | 8.6 dB | 95.5 dB | 21.7 dB |

**Correction to an earlier number in this study.** The onset-ratio figure (reference median 8.2 against ours 1.0 to 3.4) does not survive the control test: on three of four reference clips the cut is no louder than the middle of the same shot. The reference does not put a hit on every cut. That rule is withdrawn from section 8 and replaced below.

What the reference actually does, measured:

| | Reference B | Rejected piece |
|---|---|---|
| Audio below -45 dB | 0.5 percent of the file | 28.6 percent |
| Longest drop below -45 dB | 0.20 s | 2.71 s |
| Level in the 200 ms before a cut | -13.3 to -33.8 dB (continuous audio) | -120 dB (digital silence) at every cut measured |
| Spectral centre | 92 percent of energy below 200 Hz (voice) | 66 percent below 200 Hz, 15 percent above 2 kHz |

So the defect is not a missing effect. It is that our piece stops. Every shot begins out of silence and ends into silence, which is why a cut reads as a reset rather than as a hand-over, and it is a large part of why the piece feels flat even when the picture moves.

Implementable rules for the rebuild:

1. **No dead air.** The bed never falls below -35 dB for more than 120 ms anywhere in the piece, and never in the 250 ms before a cut.
2. **The transition spans the cut.** A transition sound starts 80 ms before the cut and finishes 120 ms after it, peaking on the cut frame itself. A sound that starts on the cut reads late; a sound that starts after it reads as a mistake.
3. **Silence is a tool, not a default.** If a pause is wanted, make it 0.18 to 0.25 s with a bed under it, the way reference B does (longest drop 0.20 s), never a hard drop to digital silence.
4. **Sound cue per treatment** is the column in section 5. The cue always belongs to the movement, and the movement always ends on a cut or on a settle; the cue's peak sits on the settle frame, not on the first frame of the movement.
5. **Loudness** to -14 LUFS integrated, per the channel rule already in force. Note that the measured references sit between -14.2 and -21.6 LUFS, so loudness alone will not make the piece feel like them.

What this section cannot tell you: the reference's effects are mixed into continuous audio, so I cannot isolate a single whoosh and measure its length. Rule 2 is a specification built from the one measurable fact (no cut ever drops the level) and from the picture evidence that a movement is already in flight at the cut, not a measurement of an isolated effect.
