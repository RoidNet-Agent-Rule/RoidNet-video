// Brand gate. Fails loudly when the palette, the font or the voice identity drift.
//
// This replaces the font gate the README used to describe through components/FontGate.tsx, which never existed
// in this repository. Run it with `npm run verify:brand`. Exit 0 means the three things V21-POLICY says must
// never change are intact; exit 1 means stop.

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const ok = [];

const ANCHORS = {
  paper: '#EFECE6',
  ink: '#0B1020',
  violet: '#6C3BFF',
  cyan: '#19D3FF',
  lemon: '#FFD84D',
  coral: '#FF5C39',
};

// --- 1. palette -------------------------------------------------------------------------------------
const coloursSrc = readFileSync(resolve(root, 'colours.ts'), 'utf8');
for (const [name, hex] of Object.entries(ANCHORS)) {
  const block = new RegExp(`${name}\\s*:\\s*\\{[^}]*?hex\\s*:\\s*['"]([#0-9A-Fa-f]{7})['"]`, 's').exec(coloursSrc);
  if (!block) {
    problems.push(`colours.ts has no ${name} entry`);
  } else if (block[1].toUpperCase() !== hex) {
    problems.push(`colours.ts ${name} is ${block[1]}, the brand anchor is ${hex}`);
  } else {
    ok.push(`palette ${name} ${hex}`);
  }
}

// --- 2. font ----------------------------------------------------------------------------------------
const themeSrc = readFileSync(resolve(root, 'theme.ts'), 'utf8');
const fileMatch = /file:\s*['"]([^'"]+)['"]/.exec(themeSrc);
const familyMatch = /family:\s*['"]([^'"]+)['"]/.exec(themeSrc);
if (!fileMatch || !familyMatch) {
  problems.push('theme.ts does not name a font family and file');
} else {
  const family = familyMatch[1];
  const rel = fileMatch[1];
  const publicPath = resolve(root, 'public', rel);
  const rootPath = resolve(root, rel);
  const fontPath = existsSync(publicPath) ? publicPath : existsSync(rootPath) ? rootPath : null;
  if (!fontPath) {
    problems.push(`theme.ts names ${rel} but the file is at neither public/${rel} nor ${rel}`);
  } else if (!existsSync(publicPath)) {
    problems.push(`theme.ts names ${rel} but Remotion's staticFile() reads from public/. ${rel} exists at the repository root only, so the render would fail`);
  } else {
    const names = fontNames(readFileSync(fontPath));
    const match = names.some((n) => n.toLowerCase().includes(family.toLowerCase()));
    if (!match) {
      problems.push(`the font file ${rel} does not declare the family "${family}" (it declares: ${names.join(', ') || 'nothing readable'})`);
    } else {
      ok.push(`font ${family} measured in ${rel}`);
    }
  }
}

// --- 3. voice ---------------------------------------------------------------------------------------
const voiceSrc = readFileSync(resolve(root, 'media-os/CREATIVE/VOICE-IDENTITY.md'), 'utf8');
for (const [label, needle] of [
  ['provider Gemini TTS', 'Gemini TTS'],
  ['model gemini-3.8-flash-tts', 'gemini-3.8-flash-tts'],
  ['voice Sadachbia', 'Sadachbia'],
]) {
  if (voiceSrc.includes(needle)) ok.push(`voice ${label}`);
  else problems.push(`VOICE-IDENTITY.md no longer records the ${label}`);
}

// --- report -----------------------------------------------------------------------------------------
for (const line of ok) console.log(`PASS  ${line}`);
for (const line of problems) console.error(`FAIL  ${line}`);
if (problems.length) {
  console.error(`\nBRAND GATE FAILED: ${problems.length} problem(s). Nothing renders until these are fixed.`);
  process.exit(1);
}
console.log(`\nBRAND GATE PASSED: ${ok.length} checks.`);

// --- minimal sfnt name-table reader, no dependencies -------------------------------------------------
function fontNames(buf) {
  try {
    const numTables = buf.readUInt16BE(4);
    let nameOffset = -1;
    for (let i = 0; i < numTables; i++) {
      const rec = 12 + i * 16;
      if (buf.toString('latin1', rec, rec + 4) === 'name') {
        nameOffset = buf.readUInt32BE(rec + 8);
        break;
      }
    }
    if (nameOffset < 0) return [];
    const count = buf.readUInt16BE(nameOffset + 2);
    const stringOffset = nameOffset + buf.readUInt16BE(nameOffset + 4);
    const out = [];
    for (let i = 0; i < count; i++) {
      const rec = nameOffset + 6 + i * 12;
      const platformID = buf.readUInt16BE(rec);
      const length = buf.readUInt16BE(rec + 8);
      const offset = buf.readUInt16BE(rec + 10);
      const raw = buf.subarray(stringOffset + offset, stringOffset + offset + length);
      const text = platformID === 3 || platformID === 0
        ? Buffer.from(raw).swap16().toString('utf16le')
        : raw.toString('latin1');
      if (text && !out.includes(text)) out.push(text);
    }
    return out;
  } catch {
    return [];
  }
}
