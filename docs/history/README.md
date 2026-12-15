# History. Not instruction.

Everything in this folder is here because the owner asked for the code and the record to survive his audit of
the repository on 15 Dec 2026. None of it is instruction, none of it is discovered by the Roo configuration, and
none of it is referenced as required reading by `AGENTS.md` or by anything under `media-os/`.

- `SKILL-pre-v21.md` - the old motion doctrine. It described one Kinetic preset with fixed frame rules (a dot
  grid, a soft glow, a card and a pill in every frame, six motion types per fifteen seconds). The owner named it
  as the cause of the repeated look. Its frontmatter carries `status: superseded-by-V21`.
- `motion-patterns-pre-v21.md` - the transition library and easing notes the old doctrine read.
- `engine/` - the old Remotion compositions and runners: `reel.jsx`, `variants.jsx`, `accents.jsx`, the three
  `rec*.mjs` screen recorders, the two `*-render.mjs` runners, and `videos/v3-v5.jsx` with the `motion/` library
  they import. Relative imports inside `engine/` still resolve, so the code can be read as a whole.

The active creative instruction is `media-os/CREATIVE/V21-POLICY.md` with the creative director skill at
`.roo/skills/creative-director/`. There is no render path in the repository today; the replacement engine is
being built and `npm run render:*` fails on purpose until it exists.
