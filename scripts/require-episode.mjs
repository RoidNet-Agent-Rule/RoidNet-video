#!/usr/bin/env node
// Loud failure when an episode is not ready. This repository has no fallback path: this script will not
// substitute another episode, an old template, a preset look or a previous episode's direction for a missing
// input. If something is missing it says what, and exits 1.
//
// Usage: node scripts/require-episode.mjs RN-014

import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const id = process.argv[2];
if (!id || !/^RN-\d{3}$/.test(id)) {
  console.error('REFUSING: name the episode. Example: node scripts/require-episode.mjs RN-014');
  console.error('Nothing was named, so nothing can be checked, and nothing may be rendered.');
  process.exit(1);
}

const dir = join('media-os', 'EPISODES', 'BATCH-001', id);
const required = [
  'SCRIPT.md',
  'ENGAGEMENT-STRATEGY.md',
  'SOURCES.md',
  'REVIEW-PACK.md',
  'APPROVAL.md',
  join('CREATIVE', 'EXECUTION-PROMPT.md'),
  join('CREATIVE', 'REFERENCE-STUDY.md'),
];

const blocking = [];
const warnings = [];
const read = (rel) => readFileSync(join(dir, rel), 'utf8');

if (!existsSync(dir)) {
  console.error(`REFUSING: ${dir} does not exist. There is no default episode and no template to fall back to.`);
  process.exit(1);
}

for (const rel of required) {
  const p = join(dir, rel);
  if (!existsSync(p)) blocking.push(`missing file: ${rel}`);
  else if (statSync(p).size === 0) blocking.push(`empty file: ${rel}`);
}

if (blocking.length === 0) {
  const narration = read('SCRIPT.md')
    .split('\n')
    .filter((l) => !l.startsWith('#') && !l.startsWith('>'))
    .join('\n')
    .trim();
  if (narration.length < 200) blocking.push(`SCRIPT.md has no narration body (${narration.length} characters after the heading and the note)`);

  const approval = read('APPROVAL.md');
  if (!/approved for production/i.test(approval)) {
    blocking.push('APPROVAL.md records no production approval for this episode');
  } else if (!approval.includes(id)) {
    blocking.push(`APPROVAL.md does not name ${id}, so the approval is not for this episode`);
  }

  const study = read(join('CREATIVE', 'REFERENCE-STUDY.md'));
  if (!/https?:\/\//.test(study)) blocking.push('CREATIVE/REFERENCE-STUDY.md cites no reference');
  if (/playback:\s*NOT VERIFIED/i.test(study)) {
    warnings.push('reference playback is not verified. V21-POLICY blocks production until it is, or until an accessible alternative is recorded');
  }
}

for (const w of warnings) console.warn(`warning: ${id}: ${w}`);

if (blocking.length > 0) {
  console.error(`REFUSING TO PRODUCE ${id}: ${blocking.length} blocking problem(s).`);
  for (const b of blocking) console.error(`  - ${b}`);
  console.error('');
  console.error('No fallback was attempted. Fix the episode files; do not substitute a template, another episode');
  console.error('or a previous direction to get a render started.');
  process.exit(1);
}

console.log(`${id}: all required inputs present. ${warnings.length} warning(s) above.`);
