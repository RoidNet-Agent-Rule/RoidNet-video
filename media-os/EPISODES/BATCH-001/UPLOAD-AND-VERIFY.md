# Repository Integration Plan — RoidNet Media OS + First 30

This package is a combined setup bundle. It contains the initial Media OS foundation and all 30 episode review packs.

## Required destination

Repository: `RoidNet-Agent-Rule/RoidNet-video`

## New files / folders to add

- Root `AGENTS.md`
- The complete `media-os/` directory included in this package, including `EPISODES/BATCH-001/`

If `media-os/` or any of these files were already added from the earlier v1 foundation archive, compare them first. Merge the latest content; do not overwrite newer owner-approved changes or any episode work that has since been added.

## Existing root files that need a small, careful edit

Do not replace these root files with files from this archive. Edit only the specific sections below:

### 1. Root `SKILL.md`
- Preserve the existing motion-rendering doctrine, technical safeguards, packages, and project-specific composition rules.
- Add a short editorial-scope note near `# RoidNet Motion` saying the existing RoidNet Kinetic style is one available preset, not a mandatory visual look for every audience-growth video. Per-story visual direction comes from `media-os/BRAND/VISUAL-IDENTITY.md` and the approved episode brief.
- Replace only the section beginning `## Narration voice` and ending immediately before `## 7. Sound design` with the updated voice rules in `media-os/BRAND/BRAND-VOICE-AR.md`.
- The new script register is simple Arabic white with a light Levantine touch. Instinct generates the narration itself using an accessible male AI voice tool. Keep one consistent approved voice identity; reuse an existing approved RoidNet voice if available, otherwise create one first-time sample for owner approval. Never ask the owner to supply an audio file or choose a new voice for every video.
- Do not change the rest of `SKILL.md`.

### 2. Root `DECISIONS.md`
Append, do not replace or reorder the existing history:
- 2026-12-15: New audience-growth scripts use simple Arabic white with a light Levantine touch; this supersedes the older strong-Levantine narration direction for new episodes only.
- 2026-12-15: Instinct generates the male AI narration itself; maintain one consistent approved voice identity and do not ask the owner to provide audio.
- 2026-12-15: Visual style is selected per story; the existing RoidNet Kinetic look is a preset, not a universal template.
- 2026-12-15: Every episode needs explicit approval by ID before production; finished videos need separate publishing approval.

### 3. Root `README.md`
Append a short section linking to root `AGENTS.md` and `media-os/START-HERE.md`. Do not rewrite the technical README.

## Git workflow — mandatory
1. Fetch latest `main`.
2. Create branch `content/roidnet-media-os-first-30`.
3. Add the new `AGENTS.md` and `media-os/` files.
4. Apply only the three small root-file edits described above.
5. Review the complete diff. Do not change Remotion compositions, `package.json`, lockfile, fonts, images, audio, render scripts, workflows, or prior episode files.
6. Confirm the batch contains exactly 30 episode folders, each with `REVIEW-PACK.md` and `SOURCES.md`.
7. Confirm all 30 are in `AWAITING_OWNER_APPROVAL`; none is approved for production.
8. Commit with message `Add RoidNet Media OS and first 30 episode review packs`.
9. Push the branch and open a draft PR to `main`.
10. Return branch, commit SHA, PR URL, changed-file summary and verification results.

Never push directly to `main`. Do not generate images, audio, animation or final videos during this integration task. Do not publish anything.
