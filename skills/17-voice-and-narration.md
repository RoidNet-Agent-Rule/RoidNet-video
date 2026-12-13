# 17 · Voice and narration

## The voice is Charon. Always.

Every RoidNet video on this series is narrated in **Charon** (settled 13 Dec 2026, corrected 20:44,
see `../DECISIONS.md` D1). Not a per-video choice, not a variable in a template, not something to test
again. Any brief, script or mux note naming another voice is wrong before it starts.

## Delivery direction, carried with every script

Young creator energy for a short video. Punchy and driving. Quick, but every word clear. Strong stress
on the key words. An audible smile. Momentum that pulls the viewer forward, and questions lifting at
the end. It reads as one person telling another something he noticed.

Rejected on 13 Dec, do not use: **fast and flat** (speed with no stress, no shape), **intimate
whisper** (close, quiet, ASMR-adjacent), and **line-by-line generation**.

## One clip, never line by line

The whole script is generated as a **single take**. Splitting it into separate calls strips the
prosody and the result sounds like a narrator who does not understand the text, which is exactly what
he rejected at 20:41. Lines are only ever cut out of one take by silence; they are never generated
separately. The generation call takes the full script, in order, with the delivery direction above.

## Writing for that read

- Levantine, spoken forms: عم، بي، هلأ، هون، هاد، لسا، منيح، كتير. Nothing a Levantine speaker would
  not say out loud.
- Short clauses. A phrase is about 1.2s. If a sentence needs a breath in the middle, split it.
- The on-screen type is a shortened version of the line, two to four words, not a transcript.
- Numbers stay short and speakable: «ربع ثانية»، «ثانيتين ونص»، «أكثر من ثانية». Digits belong on
  screen, not in the mouth.
- The claim comes before the explanation, so the stressed word is inside the first two seconds.

## Mux note template

Every mux note that leaves this repo carries this block verbatim:

```
Voice: Charon (RoidNet series voice, fixed - DECISIONS.md D1).
Delivery: young creator energy, punchy and driving, quick but every word clear, strong stress on the
key words, an audible smile, momentum forward, questions lifting.
Generation: ONE take for the whole script, never line by line. Lines cut from the take by silence.
Tracks: <file> at <time> ... ; outro at <loop point>.
Check: voice-only track through silencedetect, no gap longer than a breath, voice runs to the loop.
```

## Checks before a cut leaves the machine

- Voice-only track, `silencedetect` at -40dB, nothing longer than 1.0s.
- Voice runs from the first frame to the loop point.
- The line the type shows is shorter than the line the voice says, never a word-for-word repeat.

## The measured gates that concern the voice

- **G1, shot length.** The voice sets the shot: a phrase is about 1.2s, so a shot is one to three
  phrases, and nothing runs to 12 seconds. Average shot 1.8 to 3.0s.
- **G4, sound onset ratio.** The voice landing on a cut is what makes the cut feel early. Four or
  higher on at least half the cuts, from the single take described above.
