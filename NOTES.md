# Build notes (measured from the voice tracks that are actually in hand)

## Video 3 - magic number trap. speech-20261214-100901, 22.88 s -> 686 frames (22.867 s).
Speech blocks: 0.17-1.35 | 1.52-2.07 | 2.52-2.68 | 2.84-3.69 | 3.94-5.47 | 5.92-6.91 | 7.19-8.48 | 9.07-10.46 | 10.80-13.77 | 14.43-14.64 | 14.81-16.52 | 16.80-18.15 | 18.50-20.20 | 20.97-22.61
Beats: 0-62 card | 63-176 push on $69 + anchor arrow | 177-271 invoice/offer/no-context numbers | 272-628 number run | 629-685 card, identical to frame 0
Sound: whoosh on beat entries, tap on the card, click on digit changes, one thump on the return.
Status: RENDERED and delivered (RoidNet-video3-magicnumber-v1.mp4, 22.867 s, -15.3 LUFS, -2.0 dBTP).

## Video 4 - fake scarcity. speech-20261214-100917, 27.16 s. Main's ruling: cut at 26.0.
Line map: L1 0.26-1.12 | L2 2.34-4.31 | L3 4.58-5.31 | L4 6.08-7.23 | L5 7.67-9.45 | L6 10.67-12.41 | L7 13.14-13.92 | L8 14.77-16.42 | L9 17.47-18.02 | L10 18.49-19.24 | L11 20.07-21.13 | L12 21.71-23.04 | L13 24.12-25.04 | L14 26.06-26.93
Status: source written (videos/v4.jsx, 780 frames = 26.0 s), stills not yet checked.

## Video 5 - friction vs action. speech-20261214-100931, 18.68 s. Target ~21 s with held open/close beats.
Line map: L1 0.20-1.84 | L2 2.28-4.27 | L3 4.59-5.56 | L4 6.20-9.09 | L5 9.36-10.46 | L6 11.16-11.54 | L7 11.97-13.07 | L8 13.50-15.74 | L9 16.45-17.99 | L10 18.20-18.50
Status: not started.

## Video 4 - rendered
27.000 s, 810 frames, -14.8 LUFS, -1.7 dBTP. Over his 26 s ceiling by 1.0 s because the new take's last line runs 26.06-26.93: cutting at 26.0 drops the weld line completely. Reported to main for the call.

## Video 5 - rendered
Built from the previous producer's v5 source, rendered 2026-12-14: `RoidNet-video5-friction-v1.mp4`, 630 frames / 21.000 s, 1080x1920, -15.1 LUFS, -1.9 dBTP.
Two fixes asked for before rendering: the three form fields got an inset fill plus a 3px dashed edge at full strength, so they read as fields at phone size; the two cards went to 370 wide with 160 px between them (was 400 wide, 100 px apart), so frame 40 reads as two objects instead of one mass.
Also changed to hold the standing rules: the camera releases over the close beat and the three strikes let go, so the last frame lands back on frame 0 (frame 0 vs frame 629: PSNR 64 dB, max channel delta 1); the product label no longer scales with its card (rule 4) and holds one size.
Audio: the voice track and a designed layer (thump, click, whoosh, tap, rise) mixed inside the composition; the layer is synthesised by scripts/make-sfx.py so it lives in the repo.

## v3 v2 / v4 v2 - welded re-renders
`RoidNet-video3-magicnumber-v2.mp4` 686 frames / 22.867 s / -15.2 LUFS / -2.0 dBTP, and `RoidNet-video4-scarcity-v2.mp4` 810 frames / 27.000 s / -15.6 LUFS / -2.0 dBTP. Both 1080x1920.
Camera push released on the close beat in both; v4's notice pulse re-phased to two whole cycles over the close beat. Loop gate on both: frame 0 vs last frame PSNR inf, bit-identical (`scripts/loop-check.sh`).
Both now carry a designed layer mixed in the composition, and both voice tracks are committed in public/audio. v4 stays at 27.0 s (main's ruling; the weld line runs 26.06-26.93).
