# RoidNet video: visual identity

This repository now holds the RoidNet visual identity and nothing else. The video system that used to live here was removed on 15 Dec 2026 at the owner's instruction. Nothing was rewritten and nothing left the history: every removed file is still in the commits that added it.

## What is here

- `assets/logo/`: the logo in every format present. `roidnet-wordmark.webp` (180x33) is the logo of record, `vector/roidnet-icon-512.png` is the 512 square master, and `vector/` holds six colourways as SVG: colour on navy, colour on paper, colour transparent, currentColor, mono black, mono white. `assets/logo/README.md` and `assets/logo/vector/README.md` say what each one is for. `assets/images/wordmark.webp` is the same file as the wordmark.
- `colours.ts`: the palette, single source of truth, six values with the rule that governs each.
- `fonts/` and `public/fonts/`: Alexandria, variable, with the SIL Open Font License 1.1 text beside it in both copies. `fonts/README.md` describes the two copies.
- `media-os/CREATIVE/VOICE-IDENTITY.md`: the narration voice, recorded so it never has to be recovered again.
- `media-os/BRAND/VISUAL-IDENTITY.md` and `media-os/BRAND/BRAND-VOICE-AR.md`: the written definitions of the art direction and the Arabic writing voice.

## The palette

| Name | Value | Rule in one line |
|---|---|---|
| paper | `#EFECE6` | Warm paper, the field |
| ink | `#0B1020` | All type on a light field, the dark beats, every shadow |
| violet | `#6C3BFF` | RoidNet identity, one full field per piece |
| cyan | `#19D3FF` | The accent: the key word, the chip, one callout |
| lemon | `#FFD84D` | A highlight bar or a single underline only |
| coral | `#FF5C39` | Shock beats only |

`colours.ts` carries the full rule for each value. It also carries one more colour, `#0099FF`, which is the website's accent and explicitly not a video colour.

## The font

Alexandria, variable, one axis `wght` 100 to 900. The file's own name table declares family `Alexandria` and subfamily `Regular`. The brand sets it at 900, Black. The file is byte-identical to the Google Fonts release, sha256 `db8ae03b62d55a65aa4e04307878df8c00d6e5388e4800635cbe0e22b6411b64`.

## The voice

Gemini TTS, model `gemini-3.8-flash-tts`, voice `Sadachbia`, with the delivery written out in `media-os/CREATIVE/VOICE-IDENTITY.md`.

## One note on the two brand documents

`VISUAL-IDENTITY.md` and `BRAND-VOICE-AR.md` were written while the V2.1 system was in place, and their precedence lines name `media-os/CREATIVE/V21-POLICY.md`, which this repository no longer holds. The documents themselves are unchanged.
