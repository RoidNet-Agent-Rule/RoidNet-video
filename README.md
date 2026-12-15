# RoidNet visual identity

This repository holds the RoidNet visual identity: the logo, the palette, the font and the voice, with the rules for using them, and the render build for RN-002. The video system that used to be in this repository was removed on 15 Dec 2026 at the owner's instruction, and every removed file is still in the history of this branch.

## The logo

| File | Field | Job |
|---|---|---|
| `assets/logo/roidnet-wordmark.webp` | any | The logo of record. 180x33, transparent, the wordmark from roidnet.com |
| `assets/logo/vector/roidnet-icon-512.png` | any | The 512 square master |
| `assets/logo/vector/roidnet-logo-colour-navy.svg` | dark | The official lockup: blue "Roid" and white "Net" on the navy field |
| `assets/logo/vector/roidnet-logo-colour-transparent.svg` | dark only | The same blue and white with no field of its own |
| `assets/logo/vector/roidnet-logo-colour-paper.svg` | light | Blue "Roid" and ink "Net", the light-field asset |
| `assets/logo/vector/roidnet-logo-mono-black.svg` | any | One colour, black |
| `assets/logo/vector/roidnet-logo-mono-white.svg` | dark | One colour, white |
| `assets/logo/vector/roidnet-logo-currentcolor.svg` | any | Inherits `currentColor`, for a surface we do not own |

Rules:

- The wordmark is a raster 180px wide, so 180px is its ceiling on a 1080-wide frame. Never upscale it, never trace it, never stretch it. When a larger mark is needed use the 512 master or a vector colourway.
- The vectors are a geometric reconstruction fitted to the 512 master, measured at 0.882 whole-lockup agreement, not a trace and not a redesign. They have not been signed off by the owner, so the logo of record stays the wordmark and the 512 master until he approves one.
- On a light field use the paper colourway. The transparent and navy files carry a white "Net" that measures 1.18:1 on warm paper and disappears.
- The two-tone reading is the mark. Do not collapse "Roid" and "Net" to one colour unless the surface forces it, and then mono black, not a tint of blue.
- The colourways above are the allowed states. `currentColor` is for a surface we do not own, not licence to invent a fifth.
- Let the mark appear where it belongs, the close or a publisher mark, rather than on every frame. The vectors are drawn at `viewBox 0 0 450 82` and carry paths only.

## The palette

| Name | Value | Rule in one line |
|---|---|---|
| paper | `#EFECE6` | Warm paper, the field |
| ink | `#0B1020` | All type on a light field, the dark beats, every shadow |
| violet | `#6C3BFF` | RoidNet identity, one full field per piece |
| cyan | `#19D3FF` | The accent: the key word, the chip, one callout |
| lemon | `#FFD84D` | A highlight bar or a single underline only |
| coral | `#FF5C39` | Shock beats only |

`colours.ts` carries the full rule for each value, the surface rules, and one more colour, `#0099FF`, which belongs to the website and explicitly not to the video.

The palette is an option the story can use, not a scheme forced onto every piece. One colour per surface, no gradients, one light direction throughout.

## The font

Alexandria, variable, one axis `wght` 100 to 900. The file's own name table declares family `Alexandria` and subfamily `Regular`. The brand sets it at 900, Black. It is byte-identical to the Google Fonts release, sha256 `db8ae03b62d55a65aa4e04307878df8c00d6e5388e4800635cbe0e22b6411b64`, and the SIL Open Font License 1.1 text sits beside it in `fonts/`. Arabic is set in this face and stays correctly shaped and readable.

## The voice

Gemini TTS, model `gemini-3.8-flash-tts`, voice `Sadachbia`, with the delivery written out in `media-os/CREATIVE/VOICE-IDENTITY.md`. How the brand writes, in Arabic, is recorded in `media-os/BRAND/BRAND-VOICE-AR.md`.

## Asset integrity

Prefer original assets. Do not clone another creator's design, storyboard or animation, and do not use a character, music, footage, font or sound effect without a licence that covers it. Do not fabricate interfaces, statistics, quotes, screenshots or customer evidence, and label dramatisations and hypothetical examples. Keep a source log for anything that goes out.

## The build

`BUILD.md` documents the RN-002 composition: Remotion 4 and TypeScript, `src/` for the film and its kit and shots, `scripts/` for the frame renderer and the assembler, `.github/workflows/rn002.yml` to render frame ranges on Actions and encode the film, and `render/render.py` as the dependency-light placeholder path. `public/fonts/` carries a second copy of Alexandria because Remotion's `staticFile()` can only serve from `public/`; the record copy stays at `fonts/`.

## File map

```
README.md                                  this file
colours.ts                                 the palette, single source of truth
assets/logo/roidnet-wordmark.webp          the logo of record, 180x33
assets/logo/vector/roidnet-icon-512.png    the 512 square master
assets/logo/vector/*.svg                   six colourways
fonts/Alexandria-Variable.ttf              the brand face, variable 100-900
fonts/OFL-Alexandria.txt                   its licence
media-os/CREATIVE/VOICE-IDENTITY.md        the narration voice
media-os/BRAND/BRAND-VOICE-AR.md           the Arabic writing voice
```

One note: `BRAND-VOICE-AR.md` was written while the V2.1 system was in place and its precedence line names `media-os/CREATIVE/V21-POLICY.md`, which this repository no longer holds. The document itself is unchanged.
