# 18 · Sound design

The owner asked for fitting sound effects as part of the build, not a later pass: «حركة سريعة وتأثيرات
صوتية مناسبة». Speed is the picture; the sound is what makes it feel fast.

## Rules

- **Generated, not sampled.** Every cue comes from `scripts/sfx.py` and the repo masters. No stock
  pack, no library of cartoon hits, nothing that announces itself as an effect.
- **Under the voice, always.** Cues sit -18 to -22dB relative to the voice. The voice is Charon and
  it is the only thing allowed to be loud.
- **Never on a stressed word.** The tick that marks a punched word lands on the accent bar, 40ms
  after the word settles, never on the vowel. The punch is felt in the picture; the sound confirms it.
- **Short and mono.** Every cue is under 0.4s except the two door swings. Nothing rings past the beat.
- **One silence per piece.** The stop, where the point of the video lands, is the only place sound
  drops out. Two or three frames of nothing reads louder than any hit.

## Cue vocabulary

| Moment | Cue |
| --- | --- |
| Door opening | handle click, then a wooden swing with a short creak under it |
| The stop, the forgetting | a muted low thud with the tail cut, then silence |
| Fast entrance | a soft whoosh, panned to match the entrance direction |
| Punched word | one clean tick, low level, on the accent bar |
| Counter landing | a single soft click, no pitch bend |
| Bars draining or falling | a descending tone that dies with the last bar |
| Chain snapping shut | one clean metallic click, no ring |
| Typing or a cursor | four low keyboard taps, looped quietly |
| The RoidNet flash | a tiny bright sound, the only high-frequency cue in the piece |

## Checks before a cut leaves the machine

- Listen end to end on the actual render, not on the stems.
- Voice-only track through `silencedetect`: no gap longer than a breath.
- No cue peak inside 80ms of a stressed syllable.
- Loudness -15.5 LUFS integrated, true peak under -1.0 dBTP.

## The measured gate that concerns sound

**G4 in `00-motion-rules.md`:** sound onset ratio four or higher on at least half the cuts, measured
against the reference median of 8.2. Our last piece sat at 1.0 to 3.4, which is why it read flat even
where the picture moved. A cue that lands nowhere near a cut does not count towards the ratio.
