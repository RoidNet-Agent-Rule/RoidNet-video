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

## No fallback, and no house style

Two rules from the owner's acceptance checklist of 15 Dec 2026. They are binding on every agent and on every
automation that touches this repository.

**Nothing falls back.** If an episode's inputs are missing, the work stops and says what is missing. No agent,
script or workflow may substitute a template, a preset look, a previous episode's direction, a sample, or the
old engine under `docs/history/engine/` to get a render or a plan started. There are no GitHub Actions workflows
in this repository (both were removed with the owner's approval on 2026-12-15), and none may be added that
renders, uploads or publishes when an input is missing. A new workflow must fail loudly in the same way.

Mechanically, `npm run check:episode -- RN-014` checks the seven required episode files, the narration body, the
per-episode approval record and the reference study, prints what is missing by name, and exits 1. It refuses
without an episode id rather than guessing one. The render scripts point at `scripts/no-engine.mjs`, which exits
1 instead of reaching for an old composition.

**Visual identity is fixed; composition and motion are not.** Fixed for every episode: the official logo assets,
the palette in `colours.ts` and `theme.ts` with the rules attached to each colour, Alexandria as the display and
body face, and the approved male voice identity in `media-os/CREATIVE/VOICE-IDENTITY.md`. Those are identity and
they are not per-episode choices.

Everything else is decided per episode, from that episode's story: composition, camera, transition mechanics,
motion vocabulary, type treatment, pace, sound design, and whether there is a loop at all. The per-episode styles
and BPM in `media-os/CREATIVE/OWNER-DECISIONS-V21.md` are the owner's own starting point, and BPM there is a
rhythm guide, not an order that something move on every beat.

There is no RoidNet house look, no house cut rate and no house camera move. The measured cut counts in
`media-os/CREATIVE/REFERENCE-VERIFICATION.md` are evidence of what the references do, not a rate to copy. Two
episodes of this batch must be tellable apart by their direction, not only by their words and their colours. If
a set of episode plans reduces to one template with different text, that is a failure of the system and it gets
reported as one, in plain words, before anything is produced.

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
