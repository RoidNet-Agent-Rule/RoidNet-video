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

## What actually went wrong with the sound (measured, 13 Dec 2026)

The defect was not a missing effect. Our piece stopped.

| | Reference B | Our rejected piece |
|---|---|---|
| Audio below -45 dB | 0.5% of the file | 28.6% |
| Longest drop below -45 dB | 0.20 s | 2.71 s |
| Level in the 200 ms before a cut | -13.3 to -33.8 dB, continuous | -120 dB, digital silence, at every cut measured |
| Spectral centre | 92% of energy below 200 Hz (voice) | 66% below 200 Hz, 15% above 2 kHz |

Every shot began out of silence and ended into silence, which is why a cut read as a reset rather than a
hand-over, and it is a large part of why the piece felt flat even where the picture moved.

An earlier rule in this file asked for a sound-onset ratio of 4 or higher on half the cuts. **That rule
is withdrawn:** re-measuring each cut against the middle of the same shot showed three of four reference
clips are no louder at the cut than at the midpoint, so the reference does not put a hit on every cut.

## The four rules that replace it (gate G4 in `00-motion-rules.md`)

1. **No dead air.** The bed never falls below -35 dB for more than 120 ms anywhere, and never in the
   250 ms before a cut.
2. **The transition spans the cut.** It starts 80 ms before the cut, peaks on the cut frame, and ends
   120 ms after. A sound that starts on the cut reads late; one that starts after it reads as a mistake.
3. **Silence is a tool, not a default.** A wanted pause is 0.18 to 0.25 s with a bed under it, the way
   reference B does it (longest drop 0.20 s), never a hard drop to digital silence.
4. **The cue belongs to the movement.** Each treatment's cue peaks on the settle frame, not on the first
   frame of the movement.

Rule 2 is a specification, not a measurement: the reference mixes its effects into continuous audio, so
no single whoosh can be isolated and timed. It is built from the one measurable fact that no reference
cut ever drops the level, plus the picture evidence that a movement is already in flight at the cut.
