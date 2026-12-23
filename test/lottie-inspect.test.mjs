import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const inspector = fileURLToPath(new URL('../skills/vibe-ui/scripts/lottie-inspect.mjs', import.meta.url));
const work = mkdtempSync(join(tmpdir(), 'vibe-ui-lottie-'));
after(() => rmSync(work, { recursive: true, force: true }));

const base = { v: '5.12.0', fr: 60, ip: 0, op: 120, w: 240, h: 240, assets: [] };
const layer = (extra = {}) => ({
  ty: 4,
  ind: 1,
  ip: 0,
  op: 120,
  st: 0,
  ks: { o: { a: 0, k: 100 }, p: { a: 0, k: [120, 120, 0] } },
  shapes: [
    {
      ty: 'gr',
      it: [
        { ty: 'el', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [80, 80] } },
        { ty: 'fl', c: { a: 0, k: [1, 0, 0, 1] } },
      ],
    },
  ],
  ...extra,
});
function inspect(name, data) {
  const file = join(work, name);
  writeFileSync(file, JSON.stringify(data));
  const { status, stdout, stderr } = spawnSync(process.execPath, [inspector, file], { encoding: 'utf8' });
  const [report] = JSON.parse(stdout).reports;
  assert.equal(status, report.warnings.length ? 1 : 0, stderr);
  return report;
}

test('a simple file gets the smallest player and no warning', () => {
  const report = inspect('clean.json', {
    ...base,
    layers: [layer()],
    markers: [
      { cm: 'in', tm: 0, dr: 60 },
      { cm: 'idle', tm: 60, dr: 60 },
    ],
  });
  assert.deepEqual(report.segments, { in: [0, 60], idle: [60, 120] });
  assert.equal(report.player, 'lottie-web/build/player/lottie_light');
  assert.deepEqual(report.warnings, []);
});

test('each risky feature is named', () => {
  const report = inspect('risky.json', {
    ...base,
    layers: [
      layer({ ks: { o: { a: 0, k: 100, x: 'loopOut()' }, p: { a: 0, k: [0, 0, 0] } }, ef: [{ ty: 5 }] }),
      { ty: 5, ind: 2, ks: {} },
      layer({ shapes: [{ ty: 'mm', mm: 1 }] }),
    ],
    assets: [{ id: 'img', p: `data:image/png;base64,${'A'.repeat(4000)}` }],
  });
  assert.equal(report.player, 'lottie-web/build/player/lottie_svg');
  for (const signal of ['expression', 'effect', 'merge path', 'text layer', 'embedded raster', 'no markers'])
    assert.ok(
      report.warnings.some((w) => w.includes(signal)),
      `no "${signal}" warning`,
    );
});

test('an expression counts wherever it sits', () => {
  const value = { a: 0, k: 0, x: 'loopOut()' };
  for (const part of [{ tm: value }, { masksProperties: [{ mode: 'a', o: value }] }, { ef: [{ ty: 5, ef: [{ v: value }] }] }]) {
    const report = inspect('expression.json', { ...base, layers: [layer(part)], markers: [{ cm: 'in', tm: 0, dr: 60 }] });
    assert.equal(report.stats.expressions, 1, JSON.stringify(part));
    assert.equal(report.player, 'lottie-web/build/player/lottie_svg');
  }
});

test('a file without an animation is not a pass', () => {
  const file = join(work, 'markers.json');
  writeFileSync(file, '{"markers":[{"cm":"a","tm":0}]}');
  assert.equal(spawnSync(process.execPath, [inspector, file]).status, 2);
  const archive = join(work, 'empty.lottie');
  writeFileSync(archive, Buffer.concat([Buffer.from([0x50, 0x4b, 0x05, 0x06]), Buffer.alloc(18)]));
  const { status, stdout } = spawnSync(process.execPath, [inspector, archive], { encoding: 'utf8' });
  assert.equal(status, 2);
  assert.match(stdout, /no animation in this archive/);
});

test('effects need the full player', () => {
  const report = inspect('shadow.json', { ...base, layers: [layer({ ef: [{ ty: 25 }] })], markers: [{ cm: 'in', tm: 0, dr: 60 }] });
  assert.equal(report.player, 'lottie-web/build/player/lottie_svg');
});

test('a missing file, an unknown budget and a wrong option are not a pass', () => {
  for (const args of [['none.json'], ['none.json', '--budget=icons'], ['none.json', '--budget', 'icon']])
    assert.equal(spawnSync(process.execPath, [inspector, ...args]).status, 2, args.join(' '));
});
