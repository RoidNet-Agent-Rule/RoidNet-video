# 08 · Motion vocabulary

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

The fourteen named treatments are the vocabulary. Each one carries its own frame duration, curve,
colour rule, sound cue and ban, and a cut draws from them by name rather than inventing a move.

- **The fast register exists.** Two to three frame treatments sit alongside the standard six to eight
  frame band, and they are for punctuation: the moment a word lands, a cut, a snap back. A piece with
  no fast register has no punctuation.
- **The old punch is retired.** 22% scale plus a straight bar, always on word one, is gone. It is the
  reason the last piece read as one repeated move: the same entrance, the same size direction, the
  same accent position, every time.
- **Differentiation.** Entrance treatment, size direction, accent position and camera move may not
  repeat within three shots (gate G6 in `00-motion-rules.md`).

The fourteen rows are transcribed from the frame-by-frame study (`MOTION-VOCABULARY-fc68d891.md`,
section 5). They are not transcribed yet: that file is not in this repository and was not on the build
machine, so the table below is the next thing to land. Until it does, a cut may not claim to use the
vocabulary.
