// One planted fault per page, and a clean twin that differs only in the fix. Served by the tests, not opened from disk.
const VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1">';
export const page = (
  body,
  css = '',
  head = VIEWPORT,
) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Fixture</title>${head}<style>
:root { color-scheme: light } body { margin: 0; padding: 16px; font: 16px/1.5 sans-serif; background: #fff; color: #222 } button { font: inherit; min-height: 32px } ${css}</style></head><body>${body}</body></html>`;

const words = 'This sentence is long enough to need far more room than the box around it will ever give to it.';
const cards = '<p style="height:120px">Text</p>'.repeat(3);

const rows = (state) =>
  `<table>${Array.from({ length: 12 }, (_, i) => `<tr><td><a href="/orders/${i}">Order ${i}</a></td><td>${state(i)}</td></tr>`).join('')}</table>`;
const CHIP = '.chip { padding: 2px 8px; border-radius: 9px; background: #e3f3e6; font-size: 13px }';
const CROSS = '<svg width="16" height="16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="#222"/></svg>';
const BAR = '.bar { display: flex; gap: 8px; justify-content: space-between; align-items: center }';
const FORM = '<form><label for="a">Name</label><input id="a"><label for="b">Card number</label><input id="b"></form>';
const FIELD = 'label, input, small { display: block; line-height: 20px }';

// rule: [[name, bad, good], ...]
export const CASES = {
  viewport: [
    ['no viewport tag', page('<p>Text</p>', '', ''), page('<p>Text</p>')],
    [
      'zoom blocked',
      page('<p>Text</p>', '', '<meta name="viewport" content="width=device-width, user-scalable=no">'),
      page('<p>Text</p>', '', '<meta name="viewport" content="width=device-width, maximum-scale=5">'),
    ],
  ],
  overflow: [
    [
      'fixed width',
      page('<div class="wide"><p>Text</p></div>', '.wide { width: 640px }'),
      page('<div class="wide"><p>Text</p></div>', '.wide { max-width: 640px }'),
    ],
    [
      'only in a band',
      page('<div class="band">Text</div>', '@media (min-width: 701px) and (max-width: 733px) { .band { width: 900px } }'),
      page('<div class="band">Text</div>', '@media (min-width: 701px) and (max-width: 733px) { .band { width: 90% } }'),
    ],
    [
      'long word',
      page(`<p class="word">${'x'.repeat(90)}</p>`),
      page(`<p class="word">${'x'.repeat(90)}</p>`, '.word { overflow-wrap: anywhere }'),
    ],
    [
      'clipped decoration is fine',
      page('<div class="row"><span>One</span><b>Two</b></div>', '.row { width: 500px }'),
      page(
        '<div class="clip"><i></i></div><p>Text</p>',
        '.clip { position: relative; overflow: hidden; height: 60px } .clip i { position: absolute; right: -300px; width: 500px; height: 60px; background: #eee }',
      ),
    ],
    [
      'hidden, so text is lost',
      page(
        '<div class="wide"><button>Pay now</button><button class="end">Cancel</button></div>',
        'body { overflow-x: hidden } .wide { width: 900px; display: flex; justify-content: space-between }',
      ),
      page(
        '<p>Text</p><i class="glow" aria-hidden="true"></i>',
        'body { overflow-x: hidden } .glow { position: absolute; left: 60%; width: 2000px; height: 50px; background: #eee }',
      ),
    ],
    [
      'right to left',
      page('<div dir="rtl" class="wide">Text</div><script>document.documentElement.dir = "rtl"</script>', '.wide { width: 640px }'),
      page('<div class="wide">Text</div><script>document.documentElement.dir = "rtl"</script>', '.wide { max-width: 640px }'),
    ],
  ],
  contrast: [
    [
      'grey on white',
      page('<p class="t">Hard to read</p>', '.t { color: #999 }'),
      page('<p class="t">Easy to read</p>', '.t { color: #666 }'),
    ],
    [
      '18px is not large text',
      page('<p class="t">Not large</p>', '.t { color: #888; font-size: 18px }'),
      page('<p class="t">Large</p>', '.t { color: #888; font-size: 24px }'),
    ],
    [
      'background from another layer',
      page(
        '<div class="box"><i></i><p class="t">On a dark layer</p></div>',
        '.box { position: relative } .box i { position: absolute; inset: 0; background: #333 } .t { position: relative; color: #222 }',
      ),
      page(
        '<div class="box"><i></i><p class="t">On a dark layer</p></div>',
        '.box { position: relative } .box i { position: absolute; inset: 0; background: #333 } .t { position: relative; color: #fff }',
      ),
    ],
    [
      'opacity of a parent',
      page('<div class="dim"><p>Faded</p></div>', '.dim { opacity: .4 }'),
      page('<div class="dim"><p>Faded</p></div>', '.dim { opacity: .8 }'),
    ],
    [
      'oklch and placeholder',
      page('<input aria-label="Name" placeholder="Your name">', 'input { font-size: 16px } ::placeholder { color: oklch(80% 0.02 250) }'),
      page('<input aria-label="Name" placeholder="Your name">', 'input { font-size: 16px } ::placeholder { color: oklch(45% 0.02 250) }'),
    ],
    [
      'page wider than the phone',
      page(
        '<div class="row"></div><p class="t">White on blue</p><p class="u">Further down</p>',
        '.row { width: 800px; height: 900px } .t { width: 200px; padding: 20px; background: #1d4ed8; color: #fff } .u { margin-top: 300px; color: #aaa }',
      ),
      page(
        '<div class="row"></div><p class="t">White on blue</p><p class="u">Further down</p>',
        '.row { width: 800px; height: 900px } .t { width: 200px; padding: 20px; background: #1d4ed8; color: #fff } .u { margin-top: 300px }',
      ),
    ],
    [
      'large letters with an outline',
      page('<p class="t">19 May</p>', '.t { font: 800 60px sans-serif; color: #c9b98b; -webkit-text-stroke: 4px #d8c79a }'),
      page('<p class="t">19 May</p>', '.t { font: 800 60px sans-serif; color: #c9b98b; -webkit-text-stroke: 4px #3a2a1c }'),
    ],
    [
      'dark theme only',
      page('<p class="t">Text</p>', '@media (prefers-color-scheme: dark) { body { background: #111; color: #eee } .t { color: #444 } }'),
      page('<p class="t">Text</p>', '@media (prefers-color-scheme: dark) { body { background: #111; color: #eee } }'),
    ],
    [
      'text under a floating button is not judged',
      page(
        '<p class="t">August</p><button class="float"><span>Settings</span></button>',
        '.t { color: #999 } .float { position: fixed; top: 60px; left: 8px; width: 200px }',
      ),
      page(
        '<p class="t">August</p><button class="float"><span>Settings</span></button>',
        '.t { color: #222 } .float { position: fixed; top: 8px; left: 8px; width: 200px; height: 60px; background: #111; color: #fff }',
      ),
    ],
    [
      'disabled is exempt',
      page('<button class="t">Save</button>', '.t { color: #aaa; background: #eee }'),
      page('<button class="t" disabled>Save</button>', '.t { color: #aaa; background: #eee }'),
    ],
    [
      'app shell that scrolls inside',
      page(
        `<main>${'<p>Row</p>'.repeat(60)}<p class="t">Far down</p></main>`,
        'body { padding: 0 } main { height: 100dvh; overflow: auto } .t { color: #aaa }',
      ),
      page(`<main>${'<p>Row</p>'.repeat(60)}<p>Far down</p></main>`, 'body { padding: 0 } main { height: 100dvh; overflow: auto }'),
    ],
  ],
  'tiny-text': [
    [
      '10px',
      page('<p class="t">Legal text</p>', '.t { font-size: 10px }'),
      page('<p class="t">Legal text<sup>1</sup></p>', '.t { font-size: 12px }'),
    ],
  ],
  'cut-text': [
    [
      'ellipsis',
      page(`<p class="t">${words}</p>`, '.t { width: 200px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis }'),
      page(`<p class="t">${words}</p>`, '.t { width: 200px }'),
    ],
    [
      'fixed height',
      page(`<div class="t">${words}</div>`, '.t { width: 200px; height: 40px; overflow: hidden }'),
      page(`<div class="t">${words}</div>`, '.t { width: 200px; min-height: 40px; overflow: hidden }'),
    ],
    [
      'a link opens the full text',
      page(
        `<p class="t" title="${words}">${words}</p>`,
        '.t { width: 200px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis }',
      ),
      page(
        `<a href="/full"><span class="t">${words}</span></a>`,
        '.t { display: block; width: 200px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis }',
      ),
    ],
  ],
  'small-target': [
    [
      'crowded icons',
      page(
        '<div class="r"><button aria-label="A"></button><button aria-label="B"></button></div>',
        '.r { display: flex; gap: 2px } button { width: 18px; height: 18px; min-height: 0; padding: 0; border: 0 }',
      ),
      page(
        '<div class="r"><button aria-label="A"></button><button aria-label="B"></button></div>',
        '.r { display: flex; gap: 6px } button { width: 18px; height: 18px; min-height: 0; padding: 0; border: 0 }',
      ),
    ],
    [
      'links in a sentence are exempt',
      page('<nav><a href="/a">One</a><a href="/b">Two</a></nav>', 'a { display: block; line-height: 16px }'),
      page('<p>Read <a href="/a">one</a> or <a href="/b">two</a> today, it helps.</p>'),
    ],
    [
      'padding from a pseudo-element',
      page(
        '<div class="r"><button aria-label="A"></button><button aria-label="B"></button></div>',
        '.r { display: flex; gap: 4px } button { position: relative; width: 16px; height: 16px; min-height: 0; padding: 0; border: 0 }',
      ),
      page(
        '<div class="r"><button aria-label="A"></button><button aria-label="B"></button></div>',
        '.r { display: flex; gap: 20px } button { position: relative; width: 16px; height: 16px; min-height: 0; padding: 0; border: 0 } button::after { content: ""; position: absolute; inset: -8px }',
      ),
    ],
  ],
  'small-field': [
    [
      '14px field',
      page('<input aria-label="Name">', 'input { font-size: 14px }'),
      page(
        '<input aria-label="Name"> <input type="checkbox" aria-label="Agree">',
        'input { font-size: 16px } [type=checkbox] { font-size: 12px }',
      ),
    ],
  ],
  'no-name': [
    [
      'icon button',
      page('<button><svg width="16" height="16"></svg></button>'),
      page('<button aria-label="Close"><svg width="16" height="16"></svg></button>'),
    ],
    [
      'field with only a visual label',
      page('<span>Email</span> <input type="email">'),
      page('<label for="e">Email</label> <input id="e" type="email">'),
    ],
  ],
  'image-size': [
    [
      'no size',
      page('<img src="/picture.svg" alt="A"><p>Text</p>', 'img { display: block; max-width: 100% }'),
      page('<img src="/picture.svg" alt="A" width="300" height="200"><p>Text</p>', 'img { display: block; max-width: 100%; height: auto }'),
    ],
  ],
  'layout-shift': [
    [
      'late banner',
      page(
        `${cards}<script src="/late.js"></script><script>setTimeout(() => document.body.prepend(Object.assign(document.createElement('div'), { style: 'height:300px', textContent: 'Banner' })), 700)</script>`,
      ),
      page(
        `${cards}<script src="/late.js"></script><script>setTimeout(() => document.body.append(Object.assign(document.createElement('div'), { style: 'height:300px', textContent: 'Banner' })), 700)</script>`,
      ),
    ],
    [
      'late picture',
      page('<img src="/picture.svg" alt="A">' + cards, 'img { display: block; width: 100% }'),
      page('<img src="/picture.svg" alt="A">' + cards, 'img { display: block; width: 100%; aspect-ratio: 3 / 2 }'),
    ],
  ],
  focus: [
    [
      'outline removed',
      page('<button class="b">Save</button>', '.b:focus { outline: none }'),
      page('<button class="b">Save</button>', '.b:focus { outline: none } .b:focus-visible { box-shadow: 0 0 0 3px #06c }'),
    ],
    [
      'see-through ring',
      page(
        '<a class="b" href="/x">Open</a>',
        '.b { outline: none } .b:focus { outline: 2px solid transparent; box-shadow: 0 0 0 0 #06c, 0 0 0 3px rgb(0 0 0 / 0) }',
      ),
      page('<a class="b" href="/x">Open</a>', '.b:focus { outline: 2px solid #06c }'),
    ],
    [
      'closed drawer still in the Tab order',
      page('<div class="d"><a href="/x">Hidden link</a></div><p>Text</p>', '.d { position: fixed; left: -400px; width: 300px }'),
      page(
        '<div class="d" inert><a href="/x">Hidden link</a></div><a href="/y">Text</a>',
        '.d { position: fixed; left: -400px; width: 300px }',
      ),
    ],
    [
      'ring on the parent',
      page('<div class="f"><input aria-label="Agree" type="checkbox"></div>', 'input { outline: none }'),
      page(
        '<div class="f"><input aria-label="Agree" type="checkbox"></div>',
        'input { outline: none } .f:focus-within { outline: 2px solid #06c }',
      ),
    ],
  ],
  'focus-trap': [
    [
      'Tab is swallowed',
      page(
        '<button>One</button> <textarea aria-label="Code"></textarea> <button>Two</button><script>document.querySelector("textarea").addEventListener("keydown", (e) => { if (e.key === "Tab") e.preventDefault() })</script>',
      ),
      page(
        '<button>One</button> <textarea aria-label="Code"></textarea> <button>Two</button><script>let free; document.querySelector("textarea").addEventListener("keydown", (e) => { if (e.key === "Escape") free = true; if (e.key === "Tab" && !free) e.preventDefault() })</script>',
      ),
    ],
  ],
  'reduced-motion': [
    [
      'endless slide',
      page('<div class="m">Text</div>', '.m { animation: slide 2s infinite } @keyframes slide { to { transform: translateX(90px) } }'),
      page(
        '<div class="m">Text</div>',
        '.m { animation: slide 2s infinite } @keyframes slide { to { transform: translateX(90px) } } @media (prefers-reduced-motion: reduce) { .m { animation: none } }',
      ),
    ],
    [
      'a loading sign may turn',
      page(
        '<div class="m">Text</div>',
        '.m { width: 60px; height: 60px; border: 6px dotted #06c; animation: turn 1s linear infinite } @keyframes turn { to { rotate: 360deg } }',
      ),
      page(
        '<p>Orders</p><div class="m" role="status" aria-label="Loading"></div>',
        '.m { width: 60px; height: 60px; border: 6px dotted #06c; animation: turn 1s linear infinite } @keyframes turn { to { rotate: 360deg } }',
      ),
    ],
    [
      'moved by a script',
      page(
        '<div class="m">Text</div><script>const m = document.querySelector(".m"); (function step(t) { m.style.marginLeft = `${(t / 5) % 300}px`; requestAnimationFrame(step) })(0)</script>',
        '.m { width: 80px; height: 80px; background: #06c }',
      ),
      page(
        '<div class="m">Text</div><script>if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { const m = document.querySelector(".m"); (function step(t) { m.style.marginLeft = `${(t / 5) % 300}px`; requestAnimationFrame(step) })(0) }</script>',
        '.m { width: 80px; height: 80px; background: #06c }',
      ),
    ],
  ],
  'forced-colors': [
    [
      'edge made of shadow',
      page('<div class="c">Card</div>', '.c { padding: 16px; box-shadow: 0 0 0 1px #ccc }'),
      page('<div class="c">Card</div>', '.c { padding: 16px; box-shadow: 0 0 0 1px #ccc; border: 1px solid transparent }'),
    ],
  ],
  console: [['thrown error', page('<p>Text</p><script>missing.call()</script>'), page('<p>Text</p><script>console.log("fine")</script>')]],
  request: [
    [
      'missing file',
      page('<p>Text</p><img src="/gone.png" alt="A" width="20" height="20">'),
      page('<p>Text</p><img src="/picture.svg" alt="A" width="20" height="20">'),
    ],
  ],
  // Habits of a first draft
  'same-chip': [
    [
      'ten of twelve rows say Active in a chip',
      page(
        rows((i) => `<span class="chip">${i % 6 ? 'Active' : 'Overdue'}</span>`),
        CHIP,
      ),
      page(
        rows((i) => (i % 6 ? 'Active' : '<span class="chip">Overdue</span>')),
        CHIP,
      ),
    ],
    [
      'a queue with mixed states keeps its chips',
      page(
        rows(() => '<span class="chip">Paid</span>'),
        CHIP,
      ),
      page(
        rows((i) => `<span class="chip">${['New', 'Waiting', 'With legal', 'Signed'][i % 4]}</span>`),
        CHIP,
      ),
    ],
  ],
  'edge-stripe': [
    [
      'colored border',
      page('<div class="note">Your card ends in May</div>', '.note { padding: 16px; background: #fff7e0; border-left: 4px solid #e8a200 }'),
      page('<div class="note">Your card ends in May</div>', '.note { padding: 16px; background: #fff7e0; border: 1px solid #e8a200 }'),
    ],
    [
      'drawn with a pseudo element; a quote may have its line',
      page(
        '<div class="note">Your card ends in May</div>',
        '.note { position: relative; padding: 16px } .note::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: #06c }',
      ),
      page('<blockquote>Your card ends in May</blockquote>', 'blockquote { padding: 16px; border-left: 4px solid #06c }'),
    ],
  ],
  'lone-icon': [
    [
      'close button',
      page(`<div class="bar">Saved<button aria-label="Close">${CROSS}</button></div>`, `${BAR} button { padding: 4px; min-height: 0 }`),
      page(`<div class="bar">Saved<button aria-label="Close">${CROSS}</button></div>`, `${BAR} button { padding: 12px }`),
    ],
    [
      'the area may come from a pseudo element, a logo is no icon button',
      page(`<div class="bar">Saved<button aria-label="Close">${CROSS}</button></div>`, `${BAR} button { padding: 0; min-height: 0 }`),
      page(
        `<a href="/" aria-label="Home"><svg width="140" height="24"><rect width="140" height="24"/></svg></a><div class="bar">Saved<button aria-label="Close">${CROSS}</button></div>`,
        `${BAR} button { position: relative; padding: 0; min-height: 0 } button::after { content: ""; position: absolute; inset: -12px } a { display: inline-block }`,
      ),
    ],
  ],
  'bare-icons': [
    [
      'seven tools without a name',
      page(`<div class="bar">${`<button aria-label="Tool">${CROSS}</button>`.repeat(7)}</div>`, BAR),
      page(`<div class="bar"><button>${CROSS} Tools</button><button aria-label="Send">${CROSS}</button></div>`, BAR),
    ],
    [
      'signs from a font; slider dots, story pictures and links to other sites are no tools',
      page(`<div class="bar">${'<button aria-label="Tool">\u2708</button>'.repeat(5)}</div>`, BAR),
      page(
        `<div class="bar">${'<button class="dot" aria-label="Go to page"></button>'.repeat(6)}</div><div class="bar">${'<button aria-label="Watch story"><img src="/picture.svg" alt="" width="48" height="48"></button>'.repeat(5)}</div><div class="bar">${`<a href="https://example.com/us" aria-label="Us elsewhere">${CROSS}</a>`.repeat(5)}</div>`,
        `${BAR} .dot { width: 24px; height: 24px; min-height: 0; border: 0; border-radius: 50%; background: #06c }`,
      ),
    ],
  ],
  'tight-button': [
    [
      'equal room on all sides',
      page('<button class="b">Save changes</button>', '.b { padding: 10px; background: #06c; color: #fff; border: 0 }'),
      page(
        '<button class="b">Save changes</button> <button class="full">Pay</button>',
        '.b { padding: 10px 20px; background: #06c; color: #fff; border: 0 } .full { display: block; width: 100%; padding: 10px; background: #06c; color: #fff; border: 0 }',
      ),
    ],
  ],
  'far-label': [
    [
      'the same gap above and below',
      page(FORM, `${FIELD} label, input { margin-bottom: 16px }`),
      page(FORM, `${FIELD} label { margin-bottom: 6px } input { margin-bottom: 24px }`),
    ],
    [
      'help between label and field',
      page(FORM.replaceAll('</label>', '</label><small>As on your card</small>'), `${FIELD} label, input, small { margin-bottom: 12px }`),
      page(
        FORM.replaceAll('</label>', '</label><small>As on your card</small>'),
        `${FIELD} label, small { margin-bottom: 4px } input { margin-bottom: 28px }`,
      ),
    ],
  ],
};

// Nothing on this page should be reported, by any rule.
export const CLEAN = page(
  `<header><a href="/">Home</a> <a href="/pricing">Pricing</a></header><main><h1>Clean page</h1><p>Read the <a href="/guide">guide</a> before you start.</p>
<form><label for="n">Name</label> <input id="n"> <button>Save</button></form><img src="/picture.svg" alt="A" width="300" height="200"><div class="card">Card</div></main>`,
  'header { display: flex; gap: 16px } header a { padding: 8px } button { padding: 8px 16px } input { font-size: 16px; min-height: 32px } img { display: block; max-width: 100%; height: auto; margin: 16px 0 } .card { border: 1px solid #ccc; border-radius: 8px; padding: 16px } a { color: #0645ad }',
);
