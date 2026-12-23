import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('../skills/vibe-ui/scripts/scan.mjs', import.meta.url));
const made = [];
after(() => made.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

function scan(files, ...args) {
  const dir = mkdtempSync(join(tmpdir(), 'vibe-ui-scan-'));
  made.push(dir);
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true });
    writeFileSync(join(dir, name), text);
  }
  const run = spawnSync(process.execPath, [SCRIPT, dir, ...args], { encoding: 'utf8' });
  return { code: run.status, out: run.stdout + run.stderr };
}
const rules = (files) => {
  const { out } = scan(files, '--json');
  return [...new Set(JSON.parse(out).findings.map((f) => f.rule))];
};

// rule, file name, planted fault, clean twin. Several rows for one rule cover several stacks.
const CASES = [
  // "image/*" is no comment: what follows it must be read.
  [
    'transition-all',
    'upload.tsx',
    'const A = () => (<><input type="file" accept="image/*" /><p className="transition-all">x</p>{/* end */}</>)',
    'const A = () => (<><input type="file" accept="image/*" />{/* <p className="transition-all" /> */}</>)',
  ],
  ['transition-all', 'a.css', '.a { transition: all .2s ease }', '.a { transition: opacity .2s ease, transform .2s }'],
  [
    'transition-all',
    'a.tsx',
    'const A = () => <div className="p-2 transition-all" />',
    'const A = () => <div className="p-2 transition-colors" />',
  ],
  [
    'outline-none',
    'a.scss',
    '.a { color: red; &:focus { outline: none; } }',
    '.a { &:focus { outline: none; box-shadow: 0 0 0 3px blue; } }',
  ],
  ['outline-none', 'b.css', '.b { outline: 0 }', '.b { outline: 0 } .b:focus-visible { outline: 2px solid blue }'],
  ['outline-none', 'c.css', 'button { outline: none }', ':focus-visible { outline: 2px solid } button { outline: none }'],
  [
    'outline-none',
    'd.tsx',
    'const A = () => <button className={cn("p-2 outline-none", "bg-white")} />',
    'const A = () => <button className={cn("p-2 outline-none", "focus-visible:ring-2")} />',
  ],
  ['full-vh', 'a.css', '.hero { min-height: 100vh }', '.hero { min-height: 100vh; min-height: 100svh }'],
  [
    'full-vh',
    'a.vue',
    '<template><main class="h-screen">x</main></template>',
    '<template><main class="h-dvh lg:h-screen">x</main></template>',
  ],
  [
    'zoom-blocked',
    'a.html',
    '<meta name="viewport" content="width=device-width, user-scalable=no">',
    '<meta name="viewport" content="width=device-width, maximum-scale=10">',
  ],
  ['zoom-blocked', 'layout.tsx', 'export const viewport = { maximumScale: 1 }', 'export const viewport = { maximumScale: 5 }'],
  [
    'paste-blocked',
    'a.jsx',
    'const A = () => <input aria-label="Code" onPaste={(e) => e.preventDefault()} />',
    'const A = () => <input aria-label="Code" onPaste={(e) => { e.preventDefault(); fill(e.clipboardData.getData("text")); }} />',
  ],
  [
    'hover-unguarded',
    'a.css',
    '.card:hover .menu { opacity: 1 }',
    '@media (hover: hover) { .card:hover .menu { opacity: 1 } } .link:hover { color: red }',
  ],
  [
    'small-field-text',
    'a.css',
    'input { font-size: 14px }',
    'input { font-size: 16px } @media (min-width: 768px) { input { font-size: 14px } } input[type="checkbox"] { font-size: 12px }',
  ],
  [
    'small-field-text',
    'a.svelte',
    '<label>Name <input class="text-sm" /></label>',
    '<label>Name <input class="text-base md:text-sm" /></label>',
  ],
  ['page-overflow-hidden', 'a.css', 'body { overflow-x: hidden }', 'body { overflow-x: clip } .carousel { overflow-x: hidden }'],
  ['positive-tabindex', 'a.erb', '<a href="/" tabindex="3">Home</a>', '<a href="/" tabindex="0">Home</a>'],
  [
    'title-only-label',
    'a.html',
    '<button title="Close"><svg></svg></button>',
    '<button title="Close" aria-label="Close"><svg></svg></button><button title="Closes the panel">Close</button>',
  ],
  [
    'string-plural',
    'a.tsx',
    'const A = ({ n }) => <p>{n} file{n === 1 ? "" : "s"}</p>',
    'const A = ({ n }) => <p className={n === 1 ? "one" : "many"}>{t("files", { n })}</p>',
  ],
  [
    'hidden-heading',
    'a.tsx',
    'const A = () => <motion.div initial={{ opacity: 0, y: 20 }}><h1>Hi</h1></motion.div>',
    'const A = () => <motion.div initial={{ opacity: 0 }}><p>Hi</p></motion.div>',
  ],
  [
    'hidden-heading',
    'a.css',
    '.hero h1 { opacity: 0; animation: in 1s forwards }',
    '.hero h1 { animation: in 1s } @keyframes in { from { opacity: 0 } }',
  ],
  [
    'endless-motion',
    'a.css',
    '.a { animation: slide 9s infinite } @keyframes slide { to { transform: translateX(9px) } }',
    '.a { animation: slide 9s infinite } @keyframes slide { to { transform: translateX(9px) } } @media (prefers-reduced-motion: reduce) { .a { animation: none } }',
  ],
  [
    'endless-motion',
    'b.css',
    '.a { animation: slide 9s infinite } @keyframes slide { to { transform: translateX(9px) } }',
    '.spinner { animation: spin 1s infinite } .b { animation: glow 2s infinite } @keyframes glow { to { opacity: .5 } }',
  ],
  [
    'click-no-role',
    'a.jsx',
    'const A = () => <div className="card" onClick={() => a > b && open()}>Open</div>',
    'const A = () => <><button onClick={open}>Open</button><div onClick={(e) => e.stopPropagation()}>x</div></>',
  ],
  ['click-no-role', 'a.blade.php', '<div @click="open = true">Open</div>', '<div @click.outside="open = false">Text</div>'],
  ['huge-z-index', 'a.less', '.a { z-index: 9999 }', '.a { z-index: 30 }'],
  ['huge-z-index', 'a.astro', '<div class="z-[9999]">x</div>', '<div class="z-50">x</div>'],
  [
    'placeholder-label',
    'a.html',
    '<input placeholder="Email">',
    '<label for="e">Email</label><input id="e" placeholder="you@site.com"><label>Name <input placeholder="Ann"></label>',
  ],
  ['lorem-ipsum', 'a.hbs', '<p>Lorem ipsum dolor sit amet</p>', '<p>Pay your invoice</p>'],
  ['placeholder-asset', 'a.html', '<img src="https://placehold.co/600x400" alt="">', '<label>Name <input placeholder="John Doe"></label>'],
  ['number-claim', 'a.html', '<p>Trusted by 10,000+ happy customers</p>', '<p>You have 12 customers</p>'],
  [
    'raw-font-features',
    'a.css',
    'td { font-feature-settings: "tnum" }',
    'td { font-variant-numeric: tabular-nums } p { font-feature-settings: "ss01" }',
  ],
  ['vw-width', 'a.css', '.full { width: 100vw }', '.full { width: 100% } .cover { position: fixed; width: 100vw }'],
  [
    'safe-area-off',
    'a.html',
    '<meta name="viewport" content="width=device-width"><style>.bar { padding-bottom: env(safe-area-inset-bottom) }</style>',
    '<meta name="viewport" content="width=device-width, viewport-fit=cover"><style>.bar { padding-bottom: env(safe-area-inset-bottom) }</style>',
  ],
  [
    'smooth-scroll',
    'a.css',
    'html { scroll-behavior: smooth }',
    '@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth } }',
  ],
  ['nested-control', 'a.html', '<a href="/x">Card <button>Save</button></a>', '<a href="/x">Card</a> <button>Save</button>'],
];
for (const [rule, name, bad, good] of CASES) {
  test(`${rule} in ${name}`, () => {
    assert.deepEqual(rules({ [name]: bad }), [rule], 'the planted fault, and only it');
    assert.deepEqual(rules({ [name]: good }), [], 'the clean twin');
  });
}

test('every rule has a case', () => {
  const listed = scan({}, '--help')
    .out.match(/Rules: (.*)/)[1]
    .split(', ');
  assert.deepEqual([...new Set(CASES.map(([rule]) => rule))].sort(), listed.sort());
});
test('comments are not code', () =>
  assert.deepEqual(
    rules({
      'a.css': '/* .a { transition: all 1s } */',
      'b.html': '<!-- <div onclick="x()">x</div> -->',
      'c.scss': '// .a { z-index: 9999 }',
    }),
    [],
  ));
test('a guard in one file keeps the others quiet', () =>
  assert.deepEqual(
    rules({
      'a.css': '.a { animation: slide 9s infinite; } @keyframes slide { to { transform: none } }',
      'reset.css': '@media (prefers-reduced-motion: reduce) { *, *::before { animation-duration: .01ms !important } }',
    }),
    [],
  ));
test('an ignore needs a reason, and stays visible', () => {
  const ok = scan({ 'a.css': '/* vibe-ui-ignore huge-z-index: sits above a chat widget we do not own */\n.a { z-index: 9999 }' });
  assert.equal(ok.code, 0);
  assert.match(ok.out, /Accepted \(1\)[\s\S]*chat widget/);
  const bare = scan({ 'a.css': '.a { z-index: 9999 } /* vibe-ui-ignore huge-z-index */' });
  assert.equal(bare.code, 1);
  assert.match(bare.out, /without a reason/);
});
test('says what was read and what was skipped', () => {
  const { out, code } = scan({
    'a.css': '.a{}',
    'b.png': 'x',
    'c.sass': 'x',
    'node_modules/x.css': '.a { transition: all 1s }',
    '.svelte-kit/x.css': '.a { transition: all 1s }',
    'd.min.css': '.a{transition:all 1s}',
    'e.test.jsx': '<div onClick={x}>a</div>',
  });
  assert.equal(code, 0);
  assert.match(out, /Read 1 files \(1 \.css\)/);
  for (const part of ['1 .png', '1 .sass', '1 tests', 'node_modules', '.svelte-kit', '1 minified']) assert.ok(out.includes(part), part);
});
test('reading nothing is not a pass', () => {
  assert.equal(scan({ 'a.txt': 'x' }).code, 2);
  const missing = spawnSync(process.execPath, [SCRIPT, 'no-such-folder'], { encoding: 'utf8' });
  assert.equal(missing.status, 2);
  assert.match(missing.stderr, /No such file or folder/);
});

test('a parent folder named "tests" does not turn rules off, a test folder in the project does', () => {
  const root = mkdtempSync(join(tmpdir(), 'vibe-ui-scan-'));
  made.push(root);
  const project = join(root, 'tests', 'shop');
  mkdirSync(join(project, 'fixtures'), { recursive: true });
  for (const name of ['a.html', 'fixtures/b.html']) writeFileSync(join(project, name), '<p>Lorem ipsum dolor sit amet</p>');
  const { stdout } = spawnSync(process.execPath, [SCRIPT, project, '--json'], { encoding: 'utf8' });
  assert.deepEqual(JSON.parse(stdout).findings.filter((f) => f.rule === 'lorem-ipsum').length, 1);
});
