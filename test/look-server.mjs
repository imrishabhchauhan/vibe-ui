// Not a test: the test site and the runner that the two look test files share. They are two files so that they run side by side.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before } from 'node:test';
import { fileURLToPath } from 'node:url';
import { CLEAN, page } from './look-fixtures.mjs';

export const at = (name) => fileURLToPath(new URL(`../skills/vibe-ui/scripts/${name}`, import.meta.url));
export const work = mkdtempSync(join(tmpdir(), 'vibe-ui-look-test-'));
export const file = (name, text) => {
  writeFileSync(join(work, name), text);
  return join(work, name);
};
export const pages = new Map([['/clean', CLEAN]]);
export const asked = [];
export let [base, otherBase] = [];
let [server, other] = [];

function answer(request, response) {
  asked.push({ host: request.headers.host, url: request.url, headers: request.headers });
  const send = (status, type, body) => {
    response.writeHead(status, { 'content-type': type });
    response.end(body);
  };
  const path = request.url.split('?')[0];
  if (path === '/picture.svg')
    return send(
      200,
      'image/svg+xml',
      '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="300" height="200" fill="#9ab"/></svg>',
    );
  if (path === '/slow-data') return setTimeout(() => send(200, 'text/plain', 'ready'), 4000);
  if (path === '/late.js') return send(200, 'text/javascript', '');
  if (path === '/500') return send(500, 'text/html', page('<h1>Internal error</h1>'));
  if (path === '/empty') return send(200, 'text/html', '<!doctype html><title>x</title><div id="root"></div>');
  if (path === '/data') return send(200, 'application/json', '{"a":1}');
  if (path === '/moved') {
    response.writeHead(302, { location: '/clean' });
    return response.end();
  }
  return pages.has(path) ? send(200, 'text/html; charset=utf-8', pages.get(path)) : send(404, 'text/plain', 'not here');
}
const listen = () =>
  new Promise((done) => {
    const s = createServer(answer).listen(0, '127.0.0.1', () => done(s));
  });
before(async () => {
  [server, other] = [await listen(), await listen()];
  [base, otherBase] = [server, other].map((s) => `http://127.0.0.1:${s.address().port}`);
});
after(() => {
  server.close();
  other.close();
  rmSync(work, { recursive: true, force: true });
});

export function run(script, ...args) {
  return new Promise((done) => {
    const child = spawn(process.execPath, [at(script), ...args], { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    child.stdout.on('data', (d) => {
      out += d;
    });
    child.stderr.on('data', (d) => {
      out += d;
    });
    child.on('close', (code) => done({ code, out }));
  });
}
export const look = (...args) => run('look.mjs', ...args);
