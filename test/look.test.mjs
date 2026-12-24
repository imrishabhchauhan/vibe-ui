import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { CASES, CLEAN, page } from './look-fixtures.mjs';
import { asked, at, base, file, look, otherBase, pages, run, work } from './look-server.mjs';

test('names the element and the exact range', async () => {
  pages.set('/a', CASES.overflow[0][1]);
  pages.set('/b', CASES.overflow[1][1]);
  const [a, b] = JSON.parse((await look(`${base}/a`, `${base}/b`, '--only', 'overflow', '--json')).out);
  assert.equal(a.findings[0].selector, 'div.wide');
  // 16px padding + 640px = 656px. One pixel too much is let through: browsers round it.
  assert.deepEqual(a.findings[0].where, ['320-654']);
  assert.deepEqual(b.findings[0].where, ['701-733']);
});

test('a clean page passes every rule, with pictures', async () => {
  const { code, out } = await look(`${base}/clean`, '--shots', join(work, 'shots'));
  assert.equal(code, 0, out);
  assert.match(out, /Nothing found[\s\S]*Checked: [\s\S]*Not checked: /);
  const dir = join(work, 'shots', readdirSync(join(work, 'shots'))[0]);
  assert.deepEqual(readdirSync(dir).sort(), ['1440.png', '390.png']);
  assert.equal(readFileSync(join(dir, '390.png')).readUInt32BE(16), 390);
});

test('habits stand apart from the faults and never fail a run', async () => {
  pages.set('/habit', CASES['tight-button'][0][1]);
  pages.set('/both', CASES['tight-button'][0][1].replace('<button', '<p style="width:900px">Wide</p><button'));
  const habit = await look(`${base}/habit`);
  assert.equal(habit.code, 0, habit.out);
  assert.match(habit.out, /Look again[\s\S]*tight-button \(1\)[\s\S]*No faults found/);
  const both = await look(`${base}/both`);
  assert.equal(both.code, 1);
  assert.match(both.out, /overflow \(1\)[\s\S]*Look again[\s\S]*tight-button \(1\)/);
  assert.equal(both.out.match(/Look again/g).length, 1);
  assert.doesNotMatch(both.out, /No faults found/);
});

test('what cannot be checked is exit 2, never a pass', async () => {
  const targets = [
    ['http://127.0.0.1:1', /did not load: ERR_/],
    [`${base}/500`, /status 500/],
    [`${base}/nothing`, /status 404/],
    [`${base}/empty`, /page is empty/],
    [`${base}/data`, /application\/json/],
    [join(work, 'no.html'), /No such file/],
  ];
  const results = await Promise.all(targets.map(([target]) => look(target)));
  targets.forEach(([target, reason], i) => {
    assert.equal(results[i].code, 2, target);
    assert.match(results[i].out, reason);
    assert.doesNotMatch(results[i].out, /Nothing found/);
  });
  const mixed = await look(`${base}/500`, `${base}/clean`, '--only', 'contrast');
  assert.equal(mixed.code, 2, 'one good page does not hide a broken one');
  assert.match(mixed.out, /Nothing found/);
});

test('says when a popup covers the page', async () => {
  const body = (popup) =>
    page(`<p class="t">Behind the popup</p>${popup}`, '.t { color: #aaa } .shade { position: fixed; inset: 0; background: #0008 }');
  pages.set('/popup', body('<div class="shade"><button>Accept</button></div>'));
  pages.set('/open', body(''));
  const [covered, open] = [await look(`${base}/popup`, '--only', 'contrast'), await look(`${base}/open`, '--only', 'contrast')];
  assert.match(covered.out, /Not checked: .*the page behind a popup at 1440: div.shade covers it, so 1 texts/);
  assert.equal(open.code, 1);
  assert.doesNotMatch(open.out, /popup at/);
});

test('data that comes late is named as not checked, and --wait waits for it', async () => {
  pages.set(
    '/slow',
    CLEAN.replace(
      '</body>',
      "<script>fetch('/slow-data').then(() => document.body.insertAdjacentHTML('beforeend', '<p id=ready>Ready</p>'))</script></body>",
    ),
  );
  assert.match(
    (await look(`${base}/slow`, '--only', 'contrast', '--widths', '1440')).out,
    /data that was still loading when the checks began/,
  );
  assert.doesNotMatch(
    (await look(`${base}/slow`, '--only', 'contrast', '--widths', '1440', '--wait', '#ready')).out,
    /data that was still loading/,
  );
});

test('text of the page cannot steer the terminal', async () => {
  pages.set('/escape', CLEAN.replace('</body>', "<script>console.error('\\u001b[31mRED\\u001b]0;owned\\u0007')</script></body>"));
  const { out } = await look(`${base}/escape`, '--only', 'console', '--widths', '1440');
  assert.match(out, /RED/);
  assert.ok(![...out].some((c) => c < ' ' && c !== '\n' && c !== '\r'), JSON.stringify(out));
});

test('another page than the one asked for is not a pass', async () => {
  const [moved, styles] = await Promise.all([look(`${base}/moved`, '--only', 'tiny-text'), run('measure.mjs', `${base}/moved`)]);
  assert.match(moved.out, /REDIRECTED: this checked .*\/clean/);
  assert.match(styles.out, /sent the browser to .*\/clean/);
  assert.deepEqual([moved.code, styles.code], [2, 2]);
});

test('sign-in values reach the page, only its own origin, and are never printed', async () => {
  pages.set(
    '/private',
    page(
      `<p id="who"></p><img src="${otherBase}/picture.svg" alt="A" width="9" height="9"><script>who.textContent = 'Hello ' + localStorage.getItem('token'); console.error(document.cookie ? 'cookie arrived' : 'no cookie')</script>`,
    ),
  );
  const storage = file(
    'state.json',
    JSON.stringify({
      cookies: [
        {
          name: 'sid',
          value: 'cookie-secret',
          domain: '127.0.0.1',
          path: '/',
          expires: -1,
          httpOnly: false,
          secure: false,
          sameSite: 'Lax',
        },
      ],
      origins: [{ origin: base, localStorage: [{ name: 'token', value: 'storage-secret' }] }],
    }),
  );
  asked.length = 0;
  process.env.LOOK_TEST_TOKEN = 'Bearer header-secret';
  const { out } = await look(
    `${base}/private?key=query-secret`,
    '--only',
    'console',
    '--header',
    'Authorization: env:LOOK_TEST_TOKEN',
    '--storage',
    storage,
  );
  assert.match(out, /cookie arrived/);
  assert.doesNotMatch(out, /(cookie|storage|header|query)-secret/);
  const own = asked.filter((a) => base.endsWith(a.host));
  const foreign = asked.filter((a) => otherBase.endsWith(a.host));
  assert.ok(own.length && own.every((a) => a.headers.authorization === 'Bearer header-secret'));
  assert.ok(foreign.length && foreign.every((a) => !a.headers.authorization));
});

test('accepted exceptions are shown, need a reason, and only cover their element', async () => {
  pages.set('/two', page('<p class="a">Grey one</p><p class="b">Grey two</p>', 'p { color: #999 }'));
  const good = file('allow.json', JSON.stringify([{ rule: 'contrast', selector: '.a', reason: 'old brand grey, agreed' }]));
  const { code, out } = await look(`${base}/two`, '--only', 'contrast', '--allow', good);
  assert.equal(code, 1);
  assert.match(out, /p\.b "Grey two"[\s\S]*Accepted \(1\):[\s\S]*p\.a[\s\S]*old brand grey/);
  const bad = file('bad.json', JSON.stringify([{ rule: 'contrast', selector: '.a' }]));
  assert.equal((await look(`${base}/two`, '--allow', bad)).code, 2);
});

test('works on local files, on shadow roots and under a strict security policy', async () => {
  const strict =
    '<meta name="viewport" content="width=device-width"><meta http-equiv="Content-Security-Policy" content="style-src \'sha256-x\'; script-src \'unsafe-inline\'">';
  const local = file(
    'local.html',
    page(
      '<x-card></x-card><script>customElements.define("x-card", class extends HTMLElement { constructor() { super(); const p = document.createElement("p"); p.textContent = "In the shadow"; p.style.color = "#bbb"; this.attachShadow({ mode: "open" }).append(p) } })</script>',
      '',
      strict,
    ),
  );
  const { code, out } = await look(local, '--only', 'contrast');
  assert.equal(code, 1, out);
  assert.match(out, /x-card >>> p "In the shadow"/);
});

test('leaves no browser and no profile behind, also when killed', async () => {
  const profiles = (pid) => readdirSync(tmpdir()).filter((n) => n.startsWith(`vibe-ui-profile-${pid}-`));
  const child = spawn(process.execPath, [at('look.mjs'), `${base}/clean`], { stdio: 'ignore' });
  for (let i = 0; i < 100 && !profiles(child.pid).length; i += 1) await new Promise((done) => setTimeout(done, 50));
  assert.equal(profiles(child.pid).length, 1);
  await new Promise((done) => setTimeout(done, 1500));
  child.kill('SIGKILL');
  await new Promise((done) => setTimeout(done, 5000)); // the browser leaves by itself
  await look(`${base}/clean`, '--only', 'tiny-text'); // the next run removes the profile, which works only when no browser holds it
  assert.equal(profiles(child.pid).length, 0);
});

test('measure weighs type by characters and color by area', async () => {
  pages.set(
    '/taste',
    page(
      `<section class="cookie-banner"><p style="font-size: 21px">${'cookie '.repeat(90)}</p></section><h1>Big</h1><p>${'word '.repeat(80)}</p><div></div>`,
      'h1 { font-size: 40px } p { max-width: 600px } div { height: 500px; background: #102030; border-radius: 12px }',
    ),
  );
  const { code, out } = await run('measure.mjs', `${base}/taste`, '--json');
  const data = JSON.parse(out);
  assert.equal(code, 0);
  assert.match(data.type[0].value, /\|16px\|400\|/);
  assert.ok(data.type[0].share > 90);
  assert.ok(data.painted.find((c) => c.value === '#102030').share > 30);
  assert.equal(data.radius[0].value, '12px');
  assert.equal((await run('measure.mjs', `${base}/500`)).code, 2);
});
