# Contradictions found in the owner's audit, 15 Dec 2026

Recorded because the owner found them himself, and because each one is a way the repository could tell an agent
to do the wrong thing. Every quote below was checked against the file at the time of writing.

## 1. SKILL.md forbids violet, and the codebase is built on it

- `SKILL.md` line 37, under Rules: "**No violet. No purple. No brand gradient.**"
- `colours.ts` lines 24-26 define it: `violet: { hex: '#6C3BFF', name: 'Violet' }`.
- `theme.ts` line 35 exports it: `violet: COLOURS.violet.hex`.
- `reel.jsx` line 6 imports and uses it: `const { paper: PAPER, ink: N, violet: V, ... } = PALETTE;`.
- `SKILL.md` contradicts itself as well: line 231 says "Violet and sheen are history, not rules: both were tried
  and rejected on sight."

Status: not changed. `SKILL.md` is now marked superseded and is not instruction, so the conflict is historical.
The palette stays as the brand defines it. If violet is genuinely out, that is a brand decision for the owner,
not something to be settled by deleting a hex value.

## 2. The README described a font gate that does not exist

- `README.md`, Fonts section: "`components/FontGate.tsx` fails the render when the face the composition
  actually uses does not measure as Alexandria."
- There is no `components/FontGate.tsx` in the tree, and none in git history: `git log --all -- components/FontGate.tsx`
  returns nothing.

Status: fixed in `README.md`. It now says the gate does not exist, that nothing fails the render on a wrong face,
and that checking the face is manual until a gate is written.

## 3. The README said the narration is not in the repo, while it is

- `README.md` said: "The narration masters are **not** in this repository."
- `assets/audio/` holds `t03.wav` (624,080 bytes, the voice take), `outro.wav` (224,720 bytes, the close) and
  `sfx.wav` (2,346,164 bytes, the generated bed).

Status: fixed in `README.md`. It now separates the two facts: the final masters are not in the repo, and two
narration takes always have been, kept as the record of the cuts they belong to.

## 4. A workflow rendered on push, with reel.jsx as its default entry

- `.github/workflows/reel-render.yml` defaulted to `entry: reel.jsx`, `composition: Reel`, and triggered on
  pushes touching `reel.jsx`, `components/**`, `theme.ts`, `colours.ts`, `scripts/**` and `rp.mjs`.
- `.github/workflows/blender-render.yml` triggered on `blender/**`.

Status: both workflows are deleted on the owner's instruction, and they stay deleted. Nothing renders on push
any more, and there is no default entry point that an agent could mistake for the production path.

## Two smaller ones found while doing this

- `README.md` "How to run it" names `rp.mjs` and `stills.mjs` as tools. Neither is in the tree: they were deleted
  with the old production logic and were not in the owner's restore list. The README lines are left as they are
  so the gap is visible rather than quietly tidied; restore those two files, or drop the lines, when the owner
  decides.
- `rec.mjs`, `rec2.mjs` and `rec3.mjs` import `playwright-core`, which is not in `package.json`. They were screen
  recorders, kept for the record only.

## What is active, for anyone reading this later

`media-os/CREATIVE/V21-POLICY.md` and `.roo/skills/creative-director/` are the creative instruction. `SKILL.md`
at the root is marked superseded. `references/motion-patterns.md` is an optional, non-binding library. `reel.jsx`,
`variants.jsx`, `accents.jsx`, `videos/v3-v5.jsx` and `motion/` are historical examples, not templates.
