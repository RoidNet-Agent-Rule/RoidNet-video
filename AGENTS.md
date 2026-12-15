V2.1 precedence: follow media-os/CREATIVE/V21-POLICY.md over any conflicting historical creative or voice rule below.

> V2 precedence: creative direction follows media-os/SKILLS/creative-director/SKILL.md and media-os/CREATIVE/PRODUCTION-STANDARD.md (paths relative to repository root). Fixed visual styles and mandatory universal loops are superseded. Preserve factual, privacy and approval rules.

Engine note (2026-12-15): the episode review packs name Remotion inside this repository as the preferred engine. The old engine and its production logic were deleted on the owner's instruction, so that reference is superseded: treat the Remotion dependency in package.json as the scaffold and assume the replacement engine is being built. Do not follow the old engine paths.

# Agent Instructions — RoidNet Video

This repository has one editorial system and one rendering dependency:
1. `media-os/`, the editorial operating system for RoidNet's social video production. This is where the instructions live.
2. The Remotion dependencies in `package.json`, kept as the render scaffold. The old engine and its compositions were deleted on the owner's instruction on 2026-12-15 and the replacement engine is being built, so there are no render scripts or compositions in the tree today.

## Mandatory startup
Before any RoidNet content task, read:
1. `AGENTS.md`
2. `media-os/START-HERE.md`
3. `media-os/MEMORY/ACTIVE-CONTEXT.md`
4. `media-os/MEMORY/DECISIONS.md`
5. The relevant files under `media-os/BRAND`, `STRATEGY`, `WORKFLOW`, and `SKILLS`.

Before implementing a video, read `media-os/CREATIVE/V21-POLICY.md`, `media-os/CREATIVE/PRODUCTION-STANDARD.md` and the creative director skill at `.roo/skills/creative-director/`. Nothing under `docs/history/` is instruction: it is the old engine and the pre-V21 doctrine, kept for the record, and it must not be read as a preset.

Do not rely on chat history as the only project memory.

## Source-of-truth order
1. The owner's latest explicit instruction.
2. `media-os/MEMORY/DECISIONS.md`.
3. The approved brief and approval status for the specific episode.
4. `media-os/BRAND/` and `media-os/STRATEGY/`.
5. `media-os/CREATIVE/` for creative direction, and `theme.ts`, `colours.ts` and `fonts/` for the technical base.

The old motion doctrine now lives at `docs/history/SKILL-pre-v21.md` and is history, not instruction. It described one Kinetic preset with fixed frame rules, and the owner identified it as the cause of the repeated look, so it is out of every discovery path. The technical safeguards it carried stay in force without it: deterministic frame-driven rendering, correct Arabic shaping and direction, safe margins, licensed assets, accurate data, and quality checks.

## Mandatory approval gates
- You may research, brainstorm, score ideas, and prepare pre-production review packs.
- You MUST NOT generate final production assets, create full animation timelines, render final videos, or start production for an episode until the owner explicitly approves that episode for production.
- Approval is per episode. Approval of one episode does not approve the rest of the batch.
- After rendering, present the preview and quality report. Do not publish or schedule any post until the owner separately approves publishing.
- Never pay for tools, APIs, subscriptions, or assets without explicit permission.
- Never claim that something has been rendered, checked, or published unless it actually happened.

## Batch workflow
When asked for many videos:
1. Propose a diverse idea batch with scores and short rationales.
2. Prepare full pre-production packs for the selected ideas: research and sources, hook, full narration script, beat-by-beat storyboard, visual direction, voice direction, and publishing copy.
3. Set each selected episode to `AWAITING_OWNER_APPROVAL`.
4. Wait for explicit approval naming each episode.
5. Only then produce approved episodes.
6. After rendering, request separate publishing approval.

Recommended first batch: 10–15 full review packs; an idea pool of 20–30 candidates is appropriate. Follow the owner's requested quantity whenever specified.

## Research and accuracy
Browse for current, niche, disputed, quantitative, or date-sensitive claims. Prefer primary sources. Record URLs, publication dates, and event dates separately. Separate facts, interpretations, opinions, and hypotheticals. Never invent statistics, quotations, sources, customer results, or company history.

## Creative direction
Choose the visual treatment to serve the story: editorial 2D, cinematic 2.5D, motion comics, kinetic typography, 3D, data visualization, real screen capture, AI-generated illustration, or a deliberate hybrid. Keep one coherent art direction within each episode. Use image generation only when it materially improves the story. Never copy a creator's exact composition or use unlicensed assets.

## Memory maintenance
At the end of meaningful work:
- Update the episode files and status.
- Update `media-os/EPISODES/BACKLOG.md`.
- Update `media-os/MEMORY/ACTIVE-CONTEXT.md`.
- Add durable owner-approved decisions to `media-os/MEMORY/DECISIONS.md`.
- Record actual post-publication performance in `media-os/ANALYTICS/`.

## Privacy
The GitHub repository is currently public. Never commit passwords, API keys, access tokens, customer data, private analytics exports, unpublished client materials, or private voice files. Keep large or sensitive media in private storage.
