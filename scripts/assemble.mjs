import fs from 'node:fs';
import path from 'node:path';

// Every matrix job uploads its own artifact, so the frame files arrive in separate
// directories and their names may restart at zero inside each one. This rebuilds a
// single contiguous sequence f00000.png ... f00996.png, ordered by the numbers the
// renderer actually wrote, so a missing or duplicated range fails loudly here
// instead of producing a film with a hole in it.
const ARTIFACTS = process.argv[2] ?? 'artifacts';
const OUT = process.argv[3] ?? 'out/frames';
const EXPECTED = Number(process.argv[4] ?? '997');

const num = (s) => {
  const m = s.match(/(\d+)(?!.*\d)/);
  return m ? Number(m[1]) : NaN;
};

const dirs = fs
  .readdirSync(ARTIFACTS, {withFileTypes: true})
  .filter((d) => d.isDirectory())
  .map((d) => path.join(ARTIFACTS, d.name));

const groups = dirs
  .map((dir) => {
    const files = fs
      .readdirSync(dir)
      .filter((f) => f.toLowerCase().endsWith('.png'))
      .sort((a, b) => num(a) - num(b))
      .map((f) => path.join(dir, f));
    return {dir, files, first: files.length ? num(path.basename(files[0])) : Infinity};
  })
  .filter((g) => g.files.length)
  .sort((a, b) => a.first - b.first);

fs.rmSync(OUT, {recursive: true, force: true});
fs.mkdirSync(OUT, {recursive: true});

let i = 0;
const seen = new Set();
for (const g of groups) {
  for (const f of g.files) {
    if (seen.has(i)) throw new Error(`frame ${i} arrived twice`);
    seen.add(i);
    fs.copyFileSync(f, path.join(OUT, `f${String(i).padStart(5, '0')}.png`));
    i += 1;
  }
}

console.log(`assembled ${i} frames from ${groups.length} artifacts`);
if (i !== EXPECTED) throw new Error(`expected ${EXPECTED} frames, assembled ${i}`);
