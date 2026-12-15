// Loud failure, by design. There is no render engine in this repository yet.
//
// The old engine was removed as active production logic on 2026-12-15 and its files are kept under
// docs/history/engine/ as history. Every npm script that used to render points here so that a missing engine
// stops the work with a clear message instead of silently falling back to an old composition or an old look.
console.error(
  [
    'REFUSING TO RENDER: no engine is installed in this repository.',
    '',
    'The old Remotion compositions were removed as production logic on 2026-12-15 and now live under',
    'docs/history/engine/ as history only. Nothing here will fall back to them.',
    '',
    'What to do:',
    '  1. Read media-os/CREATIVE/V21-POLICY.md and the episode CREATIVE/EXECUTION-PROMPT.md.',
    '  2. Build the composition for that episode. Do not copy docs/history/engine as a template.',
    '  3. npm run verify:brand must pass before anything is rendered.',
  ].join('\n')
);
process.exit(1);
