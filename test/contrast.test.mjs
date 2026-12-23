import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { isLarge, nearestPassing, over, parse, ratio, showRatio, toHex, toOklch } from '../skills/vibe-ui/scripts/lib/color.mjs';

const SCRIPT = fileURLToPath(new URL('../skills/vibe-ui/scripts/contrast.mjs', import.meta.url));
const run = (...args) => {
  const r = spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
  return { code: r.status, out: r.stdout + r.stderr };
};

test('reads every CSS color format', () => {
  // Expected values: CSS Color 4 examples and plain conversions.
  const same = {
    '#abc': '#aabbcc',
    RebeccaPurple: '#663399',
    'rgb(255 0 0 / 50%)': '#ff0000',
    'rgba(0, 128, 0, 1)': '#008000',
    'hsl(120deg 100% 25%)': '#008000',
    'hwb(90 10% 10%)': '#80e61a',
    'lab(29.2345% 39.3825 20.0664)': '#7d2329',
    'lch(52.2345% 72.2 56.2)': '#c65d06',
    'oklch(62.8% 0.2577 29.23)': '#ff0000',
    'oklab(100% 0 0)': '#ffffff',
    'color(srgb 1 0.5 0)': '#ff8000',
    'color(xyz-d50 0.4360 0.2224 0.0139)': '#ff0000',
    'hsl(0.5turn 100% 50%)': '#00ffff',
  };
  for (const [css, hex] of Object.entries(same)) assert.equal(toHex(parse(css)), hex, css);
  assert.equal(parse('rgb(0 0 0 / 0.25)').a, 0.25);
  for (const wrong of ['nope', '#12', 'var(--x)', 'rgb(1 2)', 'color(foo 1 1 1)', 'constructor']) assert.equal(parse(wrong), null, wrong);
});
test('known ratios, never rounded up', () => {
  const show = (a, b) => showRatio(ratio(parse(a), parse(b)));
  assert.equal(show('#000', '#fff'), '21.00');
  assert.equal(show('#777', '#fff'), '4.47');
  assert.equal(show('#767676', '#fff'), '4.54');
  assert.equal(showRatio(4.4999), '4.49');
});
test('large text is 24px, or 18.67px at weight 700, not 18px', () => {
  assert.deepEqual(
    [
      [24, 400],
      [23, 400],
      [18.67, 700],
      [18.67, 600],
      [18, 700],
      [14, 700],
    ].map((v) => isLarge(...v)),
    [true, false, true, false, false, false],
  );
});
test('alpha is blended over the background', () => assert.equal(toHex(over(parse('rgb(0 0 0 / 50%)'), parse('#fff'))), '#808080'));
test('the nearest passing color passes and keeps its hue', () => {
  for (const [front, back] of [
    ['#3b82f6', '#fff'],
    ['#f97316', '#fff'],
    ['#22c55e', '#0a0a0a'],
    ['#ff0000', '#770000'],
  ]) {
    const found = nearestPassing(parse(front), parse(back), 4.5);
    assert.ok(ratio(found, parse(back)) >= 4.5, front);
    const turn = Math.abs(toOklch(found).H - toOklch(parse(front)).H);
    assert.ok(Math.min(turn, 360 - turn) < 3, `${front} turned ${turn}`);
  }
  assert.equal(nearestPassing(parse('#888'), parse('#777'), 21), null);
});
test('exit codes: pass 0, fail 1, unreadable 2', () => {
  assert.equal(run('#111 on #fff').code, 0);
  const fail = run('#999 on #fff');
  assert.equal(fail.code, 1);
  assert.match(fail.out, /FAIL[\s\S]*nearest text color:\s+#7\w{5}/);
  assert.equal(run('#949494 on #fff', '--for', 'large').code, 0);
  assert.equal(run('var(--text) on #fff').code, 2);
  assert.equal(run('oklch(45% 0.1 250)', 'white').code, 0);
});
