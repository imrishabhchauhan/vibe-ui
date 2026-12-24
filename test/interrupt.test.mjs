import assert from 'node:assert/strict';
import { test } from 'node:test';
import { page } from './look-fixtures.mjs';
import { base, pages, run } from './look-server.mjs';

// One panel, opened and closed in the ways that people really build it.
const panel = (css, js, button = 'aria-expanded="false"') =>
  page(
    `<style>.p{width:240px;height:120px;background:#dde}${css}</style><button id="b" ${button}>Menu</button><div class="p" id="p">Panel</div><script>${js}</script>`,
  );
const FADE = '.p{opacity:0;transform:translateY(24px);transition:opacity .3s,transform .3s}.p.on{opacity:1;transform:none}';
const TOGGLE = "b.onclick=()=>p.classList.toggle('on')";
const layer = (closing) =>
  page(
    `<style>.s{position:fixed;inset:0;background:#0006;opacity:0;visibility:hidden;transition:opacity .4s,visibility .4s;${closing}}.s.on{opacity:1;visibility:visible;pointer-events:auto}</style><button id="b" aria-haspopup="dialog">Open</button><div class="s" id="s">Dialog</div><script>b.onclick=()=>s.classList.add('on');s.onclick=()=>s.classList.remove('on')</script>`,
  );
const PAGES = {
  '/turns': panel(FADE, TOGGLE),
  '/keyframes': panel(
    '.p{display:none}.p.on{display:block;animation:i .3s both}.p.off{display:block;animation:o .3s both}@keyframes i{from{opacity:0;transform:translateY(24px)}}@keyframes o{to{opacity:0;transform:translateY(24px)}}',
    "let o=false;b.onclick=()=>{o=!o;p.className='p '+(o?'on':'off')};p.onanimationend=()=>{if(!o)p.className='p'}",
  ),
  '/lock': panel(FADE, "let busy=false;b.onclick=()=>{if(busy)return;busy=true;setTimeout(()=>busy=false,300);p.classList.toggle('on')}"),
  '/blocks': layer(''),
  '/lets-through': layer('pointer-events:none'),
  '/still': panel('.p{display:none}.p.on{display:block}', TOGGLE),
  '/stuck': panel(FADE, "b.onclick=()=>p.classList.add('on')"),
  '/plain-button': panel(FADE, TOGGLE, ''),
};
const check = (path, ...args) => {
  pages.set(path, PAGES[path]);
  return run('interrupt.mjs', `${base}${path}`, ...args);
};
const rules = ({ out }) => [...new Set(JSON.parse(out).flatMap((r) => r.findings.map((f) => f.rule)))];

test('keyframes that restart are a jump, in both directions; a transition is not', async () => {
  const [bad, good] = await Promise.all([check('/keyframes', '--json'), check('/turns')]);
  assert.equal(bad.code, 1, bad.out);
  assert.deepEqual(rules(bad), ['jump']);
  const said = JSON.parse(bad.out)[0].findings.map((f) => f.measured);
  assert.ok(
    said.some((s) => /^closed while opening: opacity .* to (9\d|100)% open/.test(s)),
    said.join('\n'),
  );
  assert.ok(
    said.some((s) => /^opened while closing: opacity .* to \d% open/.test(s)),
    said.join('\n'),
  );
  assert.equal(good.code, 0, good.out);
  assert.match(good.out, /Turns around from where it is[\s\S]*Not checked: /);
});

test('a lock that swallows a quick second click is found', async () => {
  const locked = await check('/lock', '--json');
  assert.equal(locked.code, 1, locked.out);
  assert.deepEqual(rules(locked), ['lock']);
});

test('a layer that catches clicks while it closes is found', async () => {
  const [blocks, open] = await Promise.all([check('/blocks', '--json'), check('/lets-through')]);
  assert.equal(blocks.code, 1, blocks.out);
  assert.deepEqual(rules(blocks), ['blocked']);
  assert.equal(open.code, 0, open.out);
  assert.match(open.out, /quick clicks not tested/);
});

test('what was not measured is said, and is never a pass', async () => {
  const [still, stuck, nothing, named, missing] = await Promise.all([
    check('/still'),
    check('/stuck'),
    check('/plain-button'),
    check('/plain-button', '--click', '#b'),
    check('/plain-button', '--click', '#none'),
  ]);
  assert.equal(still.code, 0, still.out);
  assert.match(still.out, /nothing to interrupt/);
  assert.equal(stuck.code, 2, stuck.out);
  assert.match(stuck.out, /neither a second click nor Escape closes it/);
  assert.equal(nothing.code, 2);
  assert.match(nothing.err + nothing.out, /Name one with --click/);
  assert.equal(named.code, 0, named.out);
  assert.equal(missing.code, 2);
});
