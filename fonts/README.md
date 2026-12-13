# RoidNet video fonts

Both families are from Google Fonts, SIL Open Font License 1.1, free for commercial use. The licence text for each is beside the font file.

| File | Family | Weight | Use |
|---|---|---|---|
| `Alexandria-Variable.ttf` | Alexandria | 100-900 (Black = 900) | hero words, the very large ones |
| `OFL-Alexandria.txt` | licence | | SIL OFL 1.1 |

Sources (Google Fonts repository, ofl directory):

- https://github.com/google/fonts/tree/main/ofl/almarai
- https://github.com/google/fonts/tree/main/ofl/alexandria

Two copies exist on purpose:

- `public/fonts/` is what the renderer loads, via `staticFile('fonts/...')`.
- `fonts/` is the human-readable archive with the licence files beside the binaries, so the project carries its own proof of licence.

Switch a face in `theme.ts` only:

```ts
export const HERO_FONT    = { family: 'Alexandria', weight: 900, file: 'fonts/Alexandria-Variable.ttf', label: 'Alexandria Black' };
```

Nothing else in a composition names a font. Components call `display(px)`, `hero(px)` or `body(px)`.
