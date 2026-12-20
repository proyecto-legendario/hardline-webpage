# Hardline ASCII artwork

Both illustrations use the Grid drawing API from
[ASCII Magic Art](https://github.com/kailashsr38/ascii-magic-art) 1.1.0
([MIT license](ASCII-MAGIC-LICENSE.txt)). The package runs only when
regenerating the artwork. The site serves two transparent SVGs using local
monospace fonts. Keep both images on dark surfaces.

From the repository root with Node.js 18 or newer, run

```sh
npm ci --prefix scripts/ascii --ignore-scripts
npm run generate --prefix scripts/ascii
```

Commit the revised SVGs with any generator changes.

- `site/ascii/mark.svg` samples the six concentric curves and 45° arms
  of the app's `assets/design-concepts/icono-oscuro.svg` at 60 × 42
  character cells. The geometry is in the generator.
- `site/ascii/grid.svg` shows the 75-day attempt from the app's
  [PR #26](https://github.com/proyecto-legendario/75-hard-challenge/pull/26)
  captures. Twenty days are complete. Day 21 has two of six tasks done.
  The bottom third of its outlined mark is filled.
