# 11 · Voice and narration

## The voice is Charon. Always.

Every RoidNet video on this series is narrated in **Charon** (settled 13 Dec 2026, see
`../DECISIONS.md` D1). Not a per-video choice, not a variable in a template, not something to test
again. Any brief, script or mux note naming another voice is wrong before it starts.

## Delivery direction, carried with every script

Natural Syrian Levantine colloquial. Fast and energetic. Almost no pauses between phrases. No
newsreader formality, no MSA cadence, no announcer lift at the end of sentences. It reads as one
person telling another something he noticed.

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
Delivery: natural Syrian Levantine, fast and energetic, almost no pauses, no newsreader formality.
Tracks: <file> at <time> ... ; outro at <loop point>.
Check: voice-only track through silencedetect, no gap longer than a breath, voice runs to the loop.
```

## Checks before a cut leaves the machine

- Voice-only track, `silencedetect` at -40dB, nothing longer than 1.0s.
- Voice runs from the first frame to the loop point.
- The line the type shows is shorter than the line the voice says, never a word-for-word repeat.
