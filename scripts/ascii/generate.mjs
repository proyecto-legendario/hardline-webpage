import { writeFileSync } from 'node:fs';
import { Grid } from 'ascii-magic-art/lib/kit.js';

const ember = '#FF5A26';

// Sample the six rounded strokes of icono-oscuro.svg in its 1024-unit space.
// At each point, the closest part of a stroke is either an arc or a 45° arm.
const mark = new Grid(60, 42);
mark.shade((column, row) => {
  const x = (column + 0.5) * 1024 / mark.cols - 355;
  const y = (row + 0.5) * 1024 / mark.rows - 390;
  const radius = y > Math.abs(x) ? Math.hypot(x, y) : (Math.abs(x) + y) / Math.SQRT2;
  const lane = Math.round((radius - 55) / 88);
  const distance = Math.abs(radius - (55 + 88 * lane));
  if (lane < 0 || lane >= 6 || distance > 28) return;
  if (distance > 19) return [x < 0 ? '\\' : '/'];
  return ['75'[column % 2]];
});

// The Progress capture shows 20 days complete and 2 of 6 tasks done today.
const grid = new Grid(75, 19);
for (let day = 1; day <= 75; day++) {
  const column = (day - 1) % 15 * 5;
  const row = Math.floor((day - 1) / 15) * 4;
  if (day <= 20) {
    grid.fill(column, row, 3, 3, '#');
  } else if (day === 21) {
    grid.block(column, row, '+++\n+ +\n###');
  } else {
    grid.fill(column, row, 3, 3, ':');
  }
}

function svg(name, width, height, rows) {
  const file = new URL(`../../site/ascii/${name}.svg`, import.meta.url);
  writeFileSync(file, `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="12" font-weight="bold" fill="${ember}">
${rows.filter(Boolean).join('\n')}
</svg>
`);
}

// Lock the advance width so the art lines up in different system fonts.
function line(row, x, y, advance) {
  const start = row.search(/\S/);
  if (start === -1) return '';
  const text = row.trim();
  // SVG text can collapse spaces, even when stored in a standalone image.
  const glyphs = text
    .replaceAll(' ', '&#160;')
    .replace(/\++/g, '<tspan fill="#F4F2EE">$&</tspan>')
    .replace(/:.*$/, '<tspan fill="#8F8B85">$&</tspan>');
  return `  <text x="${x + start * advance}" y="${y}" textLength="${text.length * advance}" lengthAdjust="spacingAndGlyphs">${glyphs}</text>`;
}

svg('mark', 420, 420, mark.frame().split('\n').map((row, i) =>
  line(row, 0, i * 10 + 9, 7)
));

svg('grid', 600, 228, grid.frame().split('\n').map((row, i) =>
  line(row, 12 - (i % 4) * 3, i * 12 + 10, 8)
));
