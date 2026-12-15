// Verify the BATCH-001 structure the import task requires. Exit 1 on any failure.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'media-os/EPISODES/BATCH-001';
const fails = [];
const rows = [];
let withLinks = 0;
const declaredNoClaim = [];

const read = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null);

for (const f of ['BATCH-OVERVIEW.md', 'EDITORIAL-QA-CHECKLIST.md', 'README.md']) {
  if (!read(path.join(ROOT, f))) fails.push(`missing ${f}`);
}

let episodes = 0;
for (let i = 1; i <= 30; i++) {
  const id = `RN-${String(i).padStart(3, '0')}`;
  const dir = path.join(ROOT, id);
  const pack = read(path.join(dir, 'REVIEW-PACK.md'));
  const sources = read(path.join(dir, 'SOURCES.md'));
  if (!fs.existsSync(dir)) { fails.push(`${id}: folder missing`); continue; }
  if (!pack) fails.push(`${id}: REVIEW-PACK.md missing`);
  if (!sources) fails.push(`${id}: SOURCES.md missing`);
  if (!pack) continue;
  const shots = new Set([...pack.matchAll(/^\|\s*([1-5])\s*\|/gm)].map((m) => m[1]));
  if (shots.size !== 5) fails.push(`${id}: storyboard has ${shots.size} of 5 shots`);
  if (!/^##\s*9\.\s*خطة الـLoop/m.test(pack)) fails.push(`${id}: no loop plan section`);
  if (!/^##\s*14\.\s*قرار المالك/m.test(pack)) fails.push(`${id}: no owner decision section`);
  if (!/AWAITING_OWNER_APPROVAL/.test(pack)) fails.push(`${id}: status is not AWAITING_OWNER_APPROVAL`);
  if (sources) {
    const hasLink = /https?:\/\//.test(sources);
    const saysNone = /لا يورد رقماً|افتراضية/.test(sources);
    if (hasLink) withLinks++;
    else if (saysNone) declaredNoClaim.push(id);
    else fails.push(`${id}: SOURCES.md has no link and does not say why`);
  }
  episodes++;
  rows.push(`${id}  shots=${shots.size}  loop=yes  owner_decision=yes`);
}

const overview = read(path.join(ROOT, 'BATCH-OVERVIEW.md')) || '';
const listed = new Set([...overview.matchAll(/RN-0\d\d/g)].map((m) => m[0]));
if (listed.size !== 30) fails.push(`BATCH-OVERVIEW lists ${listed.size} of 30 episode IDs`);

console.log(rows.join('\n'));
console.log(`\nepisodes=${episodes} listed_in_overview=${listed.size}`);
console.log(`sources_with_links=${withLinks} sources_declaring_no_external_claim=${declaredNoClaim.length}${declaredNoClaim.length ? ' (' + declaredNoClaim.join(', ') + ')' : ''}`);
if (fails.length) {
  console.log(`\nFAILED (${fails.length})`);
  for (const f of fails) console.log(`  ${f}`);
  process.exit(1);
}
console.log('\nOK: structure verified');
