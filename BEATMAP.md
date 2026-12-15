# RN-002 — beat map

Voice: `public/rn002/voice.mp3`, Sadachbia, 33.240 s. Silence boundaries measured on the
delivered file at −38 dB with a 0.20 s floor. 997 frames at 30 fps, 1080×1920.

Nothing in the code hardcodes a shot length: `src/timing.json` is generated from the
boundaries, and `Film.tsx` places each beat with `Sequence from={beat.from}`.

The phrase-to-boundary mapping is inferred, not measured. There is no transcript
alignment in the kit, so I matched clause lengths to the measured speech runs. The
boundaries themselves are exact; which phrase sits in which run is my reading, and the
first render will show whether it is right.

| # | beat | in | out | frames | speech inside it |
|---|------|-----|-----|--------|------------------|
| 1 | hook | 0.00 | 2.12 | 64 | «دقيقة وبطلع» 0.39–1.18 |
| 2 | count | 2.12 | 4.17 | 61 | قديش مرة قلتها اليوم؟ 2.12–3.19 |
| 3 | chain | 4.17 | 11.13 | 209 | بتفتح التطبيق على إشعار واحد 4.17–6.33 · وبتلاقي فيديو 6.59–7.38 · وبعده فيديو 7.92–8.71 · وبعده شي ما كنت أصلاً عم تدور عليه 9.20–11.13 |
| 4 | no end | 11.13 | 19.15 | 241 | ليش صعب توقف؟ 11.98–12.84 · لما المحتوى ما إله نهاية واضحة 13.70–15.60 · ما في لحظة طبيعية تقول لك 16.05–17.58 · خلصت 17.82–18.35 |
| 5 | instruction | 19.15 | 28.39 | 277 | جرّب قبل ما تفتح التطبيق 19.15–20.80 · تحدد شغلة واحدة بدك تعملها 21.07–22.71 · ووقت تطلع فيه 23.15–23.85 · هيك بتخلي قرار التوقف بإيدك 24.58–26.76 · مو بانتظار آخر فيديو 27.20–28.39 |
| 6 | hour | 28.39 | 33.24 | 145 | لأنه أحياناً ساعة كاملة 29.16–30.87 · بتبدأ بوعد صغير 31.25–32.84 |

## What each beat does, and which reference technique it borrows

**1 hook.** The phrase arrives as a specimen being measured, not as a title that animates
in. Corner brackets close on it, a ruler ticks along the top, the clock reads 01:00 and
its colon blinks. The camera is pinned. Nothing moves but the instrument. *(Reference:
the macro eye with instrumentation doing the work.)*

**2 count.** One paper frame with «قديش؟» at 300 px, hard cut to ink, then the question and
a number that starts at 1. The paper frame is the only full-bright frame in the first
half of the film, so it costs something. *(Reference: the three violent beats and the
white flash with one huge word.)*

**3 chain.** One take, no cuts, 6.96 s. A path runs up the tall frame and off the top: the
feed has no end by construction. A violet node travels it; each time it passes something
a card is born, the previous card is shoved up and back, and the whole stack is pushed
through in perspective while the counter climbs. *(Reference: the six-second path with
the travelling node, the racing counter and the tunnel zoom.)*

**4 no end.** The machinery is exposed. A progress bar fills to 97% and resets, twice; an
`[ END ]` card keeps arriving and keeps being shoved out; the counter keeps climbing. The
only thing that actually stops is the word خلصت, which takes the whole frame for sixteen
frames. *(Reference: the cascade of stacked frames and the counter that will not settle.)*

**5 instruction.** The only still passage in the film: paper, a grid that is drawn rather
than present, two bracketed marks, and one moving thing — the node from beat 3, which
this time arrives and stops. That stop is the argument. No camera move at all.

**6 hour.** The counter runs to 60 as «ساعة كاملة» lands, and colour is used exactly once:
four frames of coral with a waveform and the measurement on it. Then the film stops on a
lockup: the wordmark from `public/logo/roidnet-wordmark-white.svg`, rendered as an image at
its true 450:82 proportions and never retyped, with «قرار التوقف بإيدك» under it. The loop
back to frame one is a hard cut, because the last spoken words already complete the first
line.

The hook phrase carries no quotation marks of its own. Arabic guillemets are bidi-mirrored,
so « typed at the start of an RTL run is drawn as », and splitting the phrase across two
lines orphaned one mark per line. The bracket system around the phrase is the quotation.

## Rules the build holds itself to

- The camera is pinned in beats 1, 2 and 5, and moves in 3 and 6. No shot is a slow push
  on a still image; every shot changes continuously inside itself.
- Nothing that has to be read sits outside the safe box (top 150, bottom 330 from the
  bottom edge, 84 left, 170 right) because vertical platforms eat those.
- Latin monospace is instrumentation only: units, counts, frame numbers. Every word of
  the argument is Arabic, in Alexandria at weight 900.
- Colour: ink base, paper for the turn, violet for the node, cyan for instrumentation,
  lemon once on the "not what you came for" card, coral once for the hour.
- One bespoke component per beat. The kit holds primitives (ticks, brackets, counter,
  grain), never a layout.

## Timing honesty

`src/timing.json` was generated from the measured boundaries. If the voice is re-cut,
regenerate it and every shot re-times itself. If a phrase lands in the wrong beat, the
fix is a number in that file, not a change in the shots.
