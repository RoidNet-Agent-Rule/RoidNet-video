# Extracted reference frames

Thirty-two JPEGs, four per reference, extracted on 15 Dec 2026 so that the motion claims in
`media-os/CREATIVE/REFERENCE-VERIFICATION.md` rest on real pixels rather than on a timecode written in prose.
Each frame is 560 px wide, quality 3, and the whole directory is 604 KB.

Regenerate any frame with:

```
ffmpeg -ss <timecode> -i <source> -frames:v 1 -vf scale=560:-2 -q:v 3 <slug>/<timecode>s.jpg
```

Seeking lands within about one frame, so a file named `8.50s.jpg` is 8.5 s plus or minus roughly 0.1 s.

| Slug | Source file | Where the source came from | sha256 (first 24) | Frames | What the set shows |
|---|---|---|---|---|---|
| `an-xuan-agent-crew` | `video.2eda2fc0.mp4` (30.058 s) | browser-fetched from `media.prompt-motion.com`, reassembled from base64 chunks | `2eda2fc0e5ffffae9176a5a2` | 13.60, 13.85, 14.10, 14.35 s | a diagram stage where connectors and status words move while the headline holds still |
| `claude-graphic-film` | `video-7747cfde.mp4` (15.04 s) | owner-supplied, downloaded by hand | `d84ba5d0b1aec4343553e325` | 10.40, 10.65, 10.90, 11.15 s | one shot building for over a second: bars multiply and thin around a fixed red line, no type |
| `claude-sample-94824b95` | `video-94824b95.mp4` (4 s page sample) | owner-supplied | `dfcecf05a6b6bde36d3815c0` | 0.30, 0.55, 0.80, 1.05 s | whole drawings replaced every 0.25 s on paper, one small coral accent carried across |
| `develop-sample-9c142406` | `video-9c142406.mp4` (4 s page sample) | owner-supplied | `575edd8f75715bef88733561` | 1.50, 2.00, 2.50, 3.00 s | one mask, four contents, shape fixed, a drawn cursor the only thing moving |
| `framebyframe-sample-72ae6df7` | `video-72ae6df7.mp4` (4 s page sample) | owner-supplied | `0985c59df82849e730b5df45` | 2.20, 2.60, 3.00, 3.40 s | a side-by-side original versus remake. A tool demo, not a creative film, and not a style benchmark |
| `devatlas-launch-film` | `video-f6cdae28.mp4` | owner-supplied | `423e287b0d2969da2dbcad7b` | 8.30, 8.50, 8.70, 8.90 s | a white flash as the transition, then a reset to black and a fade up |
| `tanstack-launch-film` | `video-3010c07e.mp4` | owner-supplied | `7f822cd7bd3ad261efefcad4` | 14.40, 14.80, 15.20, 15.60 s | sequential highlight changes on a diagram, then a push-in that isolates one row |
| `gizakdag-overthinking` | `gizem-akdag-ref-720-a9029d31.mp4` (vertical) | owner-supplied | `97292de3fd7b5c0410935b79` | 10.40, 10.60, 10.80, 11.00 s | replacement rather than build: one scene to a four-panel grid to type over it to type past the edge |

The source files themselves are not in this repository. The owner-supplied ones live in his downloads folder and
the An Xuan file was fetched in the cloud browser; only these frames are committed, so the evidence travels
with the branch without redistributing anyone's film.
