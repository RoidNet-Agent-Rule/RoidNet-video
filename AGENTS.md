# AGENTS.md — how an agent works in this repo

This repo holds two things that must not be confused: the **motion engine** (`reel.jsx`, `components/`,
`theme.ts`, `colours.ts`, `scripts/`, the render workflows) and the **editorial batch** under
`media-os/EPISODES/`. The engine renders. The batch decides what is worth rendering, and nothing from the
batch is produced without the owner saying so per episode.

## Read in this order

1. `SKILL.md` — the motion doctrine. It stays authoritative for style, type, motion and frame rules.
2. `media-os/EPISODES/BATCH-001/BATCH-OVERVIEW.md` — the 30 episodes, their series, category and
   engagement goals.
3. `media-os/EPISODES/BATCH-001/RN-XXX/REVIEW-PACK.md` and `SOURCES.md` — the script, storyboard, loop plan
   and the sources behind every factual claim.
4. `media-os/EPISODES/BATCH-001/EDITORIAL-QA-CHECKLIST.md` — applied before any production work starts,
   not after.

## Two gates, both explicit, both per episode

- **Production gate.** No final assets, no final voice, no animation until the owner approves that exact
  episode. The approval is written with the episode ID, for example `اعتمد RN-001 للإنتاج`. Reading an
  episode, picking it, or approving the batch idea is **not** production approval.
- **Publication gate.** A finished video needs a second, separate approval before it goes anywhere.

## What never enters this repo

Rendered videos, private or unpublished audio and voice masters, API keys and tokens, customer data, paid
asset files. Large media lives in private storage; only safe, non-sensitive metadata and text belong here.
The repo is public.

## Check the structure

```bash
node scripts/verify-batch.mjs
```

It verifies 30 episode folders, 30 `REVIEW-PACK.md`, 30 `SOURCES.md`, five storyboard shots per episode, a
loop plan and an owner-decision section in each, and exits non-zero if any of that is missing.
