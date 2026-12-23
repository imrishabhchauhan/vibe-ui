import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { decode } from '../skills/vibe-ui/scripts/lib/png.mjs';

const script = fileURLToPath(new URL('../skills/vibe-ui/scripts/lottie-render.mjs', import.meta.url));
const work = mkdtempSync(join(tmpdir(), 'vibe-ui-render-'));
after(() => rmSync(work, { recursive: true, force: true }));

// Stands in for lottie-web: draws a green box with a white edge, so nothing is downloaded.
const player = join(work, 'player.js');
writeFileSync(
  player,
  "window.lottie = { loadAnimation: ({ container }) => { container.style.background = '#00ff00'; container.style.boxShadow = 'inset 0 0 0 4px #fff'; return { addEventListener: (_, done) => done(), goToAndStop() {} }; } };",
);
const PAINT_RED = '</script><script>document.write("<style>*{background:#f00!important}</style>")</script><!--';
const animation = join(work, 'icon.json');
writeFileSync(
  animation,
  JSON.stringify({ ip: 0, op: 60, w: 100, h: 100, layers: [{ nm: PAINT_RED }], markers: [{ cm: PAINT_RED, tm: 0, dr: 60 }] }),
);
const render = (out, env = {}, frames = ['--frames', '0']) =>
  spawnSync(process.execPath, [script, animation, ...frames, '--size', '100', '--out', out], {
    encoding: 'utf8',
    env: { ...process.env, LOTTIE_PLAYER: player, ...env },
  });
const color = (file, x, y) => {
  const { width, data } = decode(readFileSync(file));
  const at = (y * width + x) * 4;
  return [...data.slice(at, at + 3)];
};

test('a script hidden in the file does not run', () => {
  const out = join(work, 'sheet.png');
  const { status, stderr } = render(out);
  assert.equal(status, 0, stderr);
  assert.deepEqual(color(out, 50, 60), [0, 255, 0]);
});

test('the lowest row is in the picture', () => {
  const out = join(work, 'rows.png');
  const { status, stderr } = render(out, {}, ['--frames', '0,20,40', '--cols', '1']);
  assert.equal(status, 0, stderr);
  assert.deepEqual(color(out, 50, 3 * 118 - 10), [0, 255, 0]);
});

test('a player that draws nothing is not a pass', () => {
  const broken = join(work, 'broken.js');
  writeFileSync(broken, 'window.lottie = { loadAnimation: () => ({ addEventListener() {}, goToAndStop() {} }) };');
  const { status, stderr } = render(join(work, 'nothing.png'), { LOTTIE_PLAYER: broken });
  assert.equal(status, 2);
  assert.match(stderr, /one flat color/);
});

test('an old picture does not pass as the new one', () => {
  const out = join(work, 'old.png');
  writeFileSync(out, 'old');
  assert.equal(render(out, { CHROME_PATH: process.execPath }).status, 2);
  assert.equal(readFileSync(out, 'utf8'), 'old');
});
