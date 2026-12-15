# Contradictions found in the owner's audit, and how each was resolved

A contradiction gets resolved, not documented. Each entry states the problem, the exact evidence, and the change
that removed it.

## 1. SKILL.md forbade violet while the codebase is built on it - RESOLVED

Evidence: `SKILL.md` line 37 said "No violet. No purple. No brand gradient."; `colours.ts` lines 24-26 define
`violet: { hex: '#6C3BFF', name: 'Violet' }`; `theme.ts` line 35 exports it; `reel.jsx` line 6 destructures
`violet: V` from `PALETTE`. `SKILL.md` also contradicted itself at line 231, where violet was "history, not rules".

Resolution: the rule existed only in `SKILL.md`, and `SKILL.md` is now out of every discovery path, at
`docs/history/SKILL-pre-v21.md`. The palette is authoritative, because V21-POLICY requires the official palette
from the live repository. `npm run verify:brand` asserts all six anchors, violet included.

## 2. The README described a font gate that never existed - RESOLVED, and the gate now exists

Evidence: `README.md` said "`components/FontGate.tsx` fails the render when the face the composition actually uses
does not measure as Alexandria". No such file exists in the tree or in git history.

Resolution: `scripts/verify-brand.mjs` is a real gate, run by `npm run verify:brand`. It reads the six palette
anchors out of `colours.ts`, resolves the font file named in `theme.ts`, parses that file's sfnt name table and
fails unless the family it declares is Alexandria, and checks `VOICE-IDENTITY.md` still records Gemini TTS,
`gemini-3.8-flash-tts` and `Sadachbia`. Exit 1 means nothing renders. Tested: 10 checks pass.

## 3. The README said the narration was not in the repo, while it is - RESOLVED

Evidence: `README.md` said "The narration masters are **not** in this repository", while `assets/audio/` holds
`t03.wav` (624,080 bytes, the voice), `outro.wav` (224,720 bytes, the close) and `sfx.wav` (2,346,164 bytes).

Resolution: the README now separates the two facts. The final masters are not in the repo; two narration takes
always have been, kept as the record of the cuts they belong to.

## 4. A workflow rendered on push with reel.jsx as its default entry - RESOLVED

Evidence: `.github/workflows/reel-render.yml` defaulted to `entry: reel.jsx`, `composition: Reel`, and fired on
pushes touching `reel.jsx`, `components/**`, `theme.ts`, `colours.ts`, `scripts/**` and `rp.mjs`.
`blender-render.yml` fired on `blender/**`.

Resolution: both workflows are deleted and stay deleted. The npm scripts that used to render (`render:variants`,
`render:variant`, `render:reel`, `sound`) now route to `scripts/no-engine.mjs`, which exits 1 with a message naming
the active instruction and forbidding any fallback to the old compositions. Tested: `npm run render:reel` exits 1.

## 5. theme.ts loaded the font from a path Remotion cannot serve - RESOLVED

Evidence: `theme.ts` names `file: 'fonts/Alexandria-Variable.ttf'` and loads it through Remotion's `staticFile()`,
which resolves inside `public/`. There was no `public/` directory, so the font would have failed at render.

Resolution: `public/fonts/` now holds the font and its OFL licence, and the gate fails if the file is missing from
`public/` even when a copy exists at the root.

## 6. Restored code imported a dependency that is not installed - RESOLVED

Evidence: `rec.mjs`, `rec2.mjs` and `rec3.mjs` import `playwright-core`, which is not in `package.json`.

Resolution: those three are screen recorders and part of the old engine. They now live under `docs/history/engine/`,
outside the active system, so `package.json` carries no dependency for them. If the replacement engine needs screen
capture, add it then, with the dependency.

## 7. The README named tools that are not in the tree - RESOLVED

Evidence: `README.md` described `rp.mjs` and `stills.mjs`, neither of which exists. They were deleted with the old
production logic and were not in the owner's restore list.

Resolution: the README file map and its "How to run it" block now describe what is actually here.

## What is active

`media-os/CREATIVE/V21-POLICY.md` and `.roo/skills/creative-director/` are the creative instruction. `docs/history/`
holds the old doctrine and the old engine as history and is not discovered by the Roo configuration. There is no
render path in the repository today, and `npm run render:*` fails on purpose.
