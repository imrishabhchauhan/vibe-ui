import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { after, before, test } from 'node:test';
import { launch } from '../skills/vibe-ui/scripts/lib/browser.mjs';

const kit = readFileSync(new URL('../skills/vibe-ui/assets/live-demo/demo-kit.js', import.meta.url), 'utf8');
const HTML = '<!doctype html><title>demo</title><div id="stage" style="position:relative;height:200px"></div>';
let [server, browser, base] = [];

before(async () => {
  server = createServer((request, response) => {
    const script = request.url === '/kit.js';
    response.writeHead(200, { 'content-type': script ? 'text/javascript' : 'text/html' });
    response.end(script ? kit : HTML);
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await launch();
});
after(async () => {
  await browser.close();
  server.close();
});

/** Runs the body inside a fresh page. `mountDemo`, `stage` and `wait` are ready there. */
async function inPage(body, media = {}) {
  const page = await browser.newPage('');
  await page.viewport(800, 600);
  await page.media(media);
  await page.goto(base);
  const expression = `(async () => { const { mountDemo } = await import('/kit.js'); const stage = document.getElementById('stage'); const wait = (ms) => new Promise((r) => setTimeout(r, ms)); ${body} })()`;
  const { result, exceptionDetails } = await page.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  await page.close();
  assert.equal(exceptionDetails, undefined, exceptionDetails?.exception?.description);
  return result.value;
}

const COUNTER =
  'let steps = 0; const demo = mountDemo(stage, { build: () => ({}), script: async (d) => { steps += 1; await d.sleep(40); } });';

test('pause stops the time, play goes on, destroy ends everything', async () => {
  const r = await inPage(`${COUNTER}
    await wait(600); const running = steps;
    demo.toggle(); await wait(150); const atPause = steps; await wait(500); const paused = steps - atPause; const said = demo.paused;
    demo.toggle(); await wait(600); const again = steps - atPause;
    demo.destroy(); await wait(150); const atEnd = steps; await wait(400);
    return { running, paused, said, again, after: steps - atEnd, left: stage.children.length };`);
  assert.ok(r.running >= 2, `it runs (${r.running} steps)`);
  assert.equal(r.paused, 0);
  assert.equal(r.said, true);
  assert.ok(r.again >= 2, `it goes on (${r.again} steps)`);
  assert.equal(r.after, 0);
  assert.equal(r.left, 0, 'cursor and tip are removed');
});

test('an error shows the finished state once and does not hang the tab', async () => {
  const r =
    await inPage(`let tries = 0; mountDemo(stage, { build: () => ({}), final: () => stage.dataset.end = 'yes', script: async () => { tries += 1; throw new Error('planted'); } });
    await wait(300); return { tries, end: stage.dataset.end };`);
  assert.deepEqual(r, { tries: 1, end: 'yes' });
});

test('a script that never waits leaves the page usable', async () => {
  const r = await inPage(`let runs = 0; const demo = mountDemo(stage, { build: () => ({}), script: async () => { runs += 1; } });
    await wait(500); demo.destroy(); return runs;`);
  assert.ok(r >= 1 && r < 20, `${r} runs in half a second`);
});

test('reduced motion shows the finished state and never starts', async () => {
  const r = await inPage(
    `let steps = 0; mountDemo(stage, { build: () => ({}), final: () => stage.dataset.end = 'yes', script: async (d) => { steps += 1; await d.sleep(20); } });
    await wait(300); return { steps, end: stage.dataset.end };`,
    { 'prefers-reduced-motion': 'reduce' },
  );
  assert.deepEqual(r, { steps: 0, end: 'yes' });
});
