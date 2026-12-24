# Sources: motion, gestures, product-motion, mobile

"Test" means our own test in Microsoft Edge 159.0.4402.72 on Windows, driven by Playwright, unless the row says otherwise. Values from the three MIT skills (Emil Kowalski, Jakub Krehel, Julien Thibeaut) are taste defaults, not facts. BCD is `@mdn/browser-compat-data` 8.1.14 of 17 December 2026.

| file | claim | source URL or test | checked |
| --- | --- | --- | --- |
| motion | A fade from `opacity: 0` delays LCP (308 to 844 ms with a transition) or removes the heading from the metric (keyframes); a slide without fade does not | Test: `PerformanceObserver` on a heading, 800 ms fade; https://web.dev/articles/lcp (elements with opacity 0 are left out) | 2026-12-23 |
| motion | `@starting-style` runs on first render; it has no effect when it comes before the rule it starts | Test: opacity read at load, and 60 ms after a class change in both orders | 2026-12-23 |
| motion | Fill mode `forwards` or `both` ending on a transform traps fixed children and overrides `:hover` and `:active` transforms; `backwards` does not; `will-change: transform` traps too | Test: a fixed full-screen child measured 884 by 0 instead of 900 by 700 | 2026-12-23 |
| motion | `0fr` row needs a child with `min-height: 0`, `overflow: hidden`, no padding or border | Test: 16 px padding left 32 px, border left 2 px | 2026-12-23 |
| motion | `interpolate-size` is Chromium only; Firefox does not transition `display` | BCD | 2026-12-23 |
| motion | Keyframes restart at their first frame when a menu is closed halfway: 41% open to 100% open in one frame. The same on two public component sites | Test: `interrupt.mjs`; the test cases follow `interrupt-ui` by Emil Kowalski (MIT, https://github.com/emilkowalski/skills) | 2026-12-24 |
| motion | A redirected transition starts from zero speed; so does a `linear()` spring | Test: position per frame after a new target at one third | 2026-12-23 |
| motion | `animation: none` never fires `animationend`; 0.01 ms does | Test | 2026-12-23 |
| motion | A CSS reset does not stop Web Animations, GSAP or Motion | Test; https://gsap.com/resources/a11y | 2026-12-23 |
| motion | View transitions run under reduced motion | Test; https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using | 2026-12-23 |
| motion | Motion ignores the setting by default; `reducedMotion="user"` stops `x` and `height` but not `filter`, `clipPath` and whole `transform` strings | Test with Motion 15.0.3; https://motion.dev/docs/react-motion-config | 2026-12-23 |
| motion | A key in `initial` that is missing in `animate` stays as it is | Test with Motion 15.0.3: opacity stayed 0.001 | 2026-12-23 |
| motion | Motion runs `x`, `y`, `scale` off the main thread from 14.2; `background-color` moved back in 14.7; CSS variables and layout are not accelerated | https://github.com/motiondivision/motion/blob/main/CHANGELOG.md ; https://motion.dev/docs/performance | 2026-12-23 |
| motion | From Motion 15 an exiting child gets `inert` | Motion changelog 15.0.0; test with 15.0.3 | 2026-12-23 |
| motion | During a view transition clicks land on `html`; `:root { view-transition-name: none }` with `::view-transition { pointer-events: none }` lets them through (either one alone does not) | Test: click target during a 1.5 s transition, four variants | 2026-12-23 |
| motion | Page freezes while the update callback waits; abort after 4 s; equal names cancel it; a second transition jumps to the end of the first | Test: `TimeoutError` at 4,016 ms, `InvalidStateError`, screenshots; https://drafts.csswg.org/css-view-transitions-1/ | 2026-12-23 |
| motion | On the compositor: `opacity`, `transform`, `translate`, `scale`, `backdrop-filter`. Not: `filter: blur()`, `drop-shadow()`, `clip-path`, colors, `box-shadow`, sizes, custom properties | Test: trace field `compositeFailed`; Chromium source `compositor_animations.h` | 2026-12-23 |
| motion | Inherited variable over 3,000 rows: 5.8 ms style work per frame; 0.15 ms with `inherits: false` or a direct transform | Test: trace of style recalculation | 2026-12-23 |
| motion | A fixed step per frame depends on the refresh rate; `1 - exp(-k dt)` does not | Test: 0.794 at 60 Hz and 0.958 at 120 Hz after 250 ms; 0.793 at both | 2026-12-23 |
| motion | Durations, curves, scales, stagger and origin values | Defaults adapted from the MIT skills | 2026-12-23 |
| motion | CPU throttling does not slow the GPU | Defaults adapted from the MIT skills; not tested by us | 2026-12-23 |
| gestures | `touch-action` values, `pointercancel` after about two moves, and "too late in `pointerdown`" | Test with touch events sent by the debugging protocol; https://www.w3.org/TR/pointerevents3/ | 2026-12-23 |
| gestures | Capture on `pointerdown` sends the click to the parent; `click` fires after a drag; images start a native drag | Test | 2026-12-23 |
| gestures | Reading the computed transform and stopping the animation gives no jump | Test: value before and after was the same | 2026-12-23 |
| gestures | A Motion spring with `duration` ignores velocity; `visualDuration` keeps it | https://motion.dev/docs/react-transitions ; test with Motion 15.0.3: same curve for 0 and 3,000 px/s | 2026-12-23 |
| gestures | `dragMomentum` true and `dragElastic` 0.5 by default | https://motion.dev/docs/react-motion-component | 2026-12-23 |
| gestures | Projection and rubber-band formulas, spring values | Adapted from the Emil Kowalski skill (MIT). Not found on an Apple page we could open; the idea (project from release speed, bounce only with momentum, 10 pt threshold) is in https://developer.apple.com/videos/play/wwdc2018/803/ | 2026-12-23 |
| gestures | Distances for a `d` of 0.998 and 0.99 | Calculated from the formula: 499 and 99 px at 1,000 px/s | 2026-12-23 |
| gestures | Dismiss limits 500 px/s, 110 px/s, 40 to 50% | Defaults adapted from the MIT skills | 2026-12-23 |
| gestures | Safari has no `navigator.vibrate` | BCD | 2026-12-23 |
| product-motion | Player sizes, gzip | Measured from the npm packages: lottie-web 5.13.0, dotlottie-web 0.85.0 (33 KB script, 494 KB wasm), @rive-app/canvas 2.61.0 (159 KB script, 1,015 KB wasm) | 2026-12-23 |
| product-motion | `lottie_light` has no expressions and no effects | Source of lottie-web 5.13.0: only the SVG and full builds register them | 2026-12-23 |
| product-motion | Loops over 5 s need a pause control | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html | 2026-12-23 |
| product-motion | A step that throws before its first wait hangs the tab in an endless loop | Test with `assets/live-demo/demo-kit.js` | 2026-12-23 |
| product-motion | `animation-timeline` after the shorthand | Test; https://developer.chrome.com/docs/css-ui/scroll-driven-animations | 2026-12-23 |
| product-motion | The default `view()` range leaves the last section at 0.22 opacity; `entry 0% entry 60%` finishes; the guarded pattern shows everything under reduced motion | Test: computed opacity at the page end | 2026-12-23 |
| product-motion | Story, cursor and step timings, Lottie budgets | Defaults from the former Vibe UI references | 2026-12-23 |
| mobile | `dvh` does not react to the keyboard; the default is `resizes-visual`; `resizes-content` resizes units and fixed bars | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport ; https://drafts.csswg.org/css-values-4/ ; https://developer.chrome.com/blog/viewport-resize-behavior | 2026-12-23 |
| mobile | `interactive-widget`: Chrome Android 108, Firefox Android 133, Safari on iOS 27.3 | BCD; Safari 27.3 release notes. Not tried on a device | 2026-12-23 |
| mobile | Lift the bar by `innerHeight - visualViewport.height - visualViewport.offsetTop` | Follows from the definitions of `visualViewport` on MDN. Not tried on a device | 2026-12-23 |
| mobile | Bottom bar with `safe-area-max-inset-bottom` and a 36 px fallback, Chrome Android 135 | https://developer.chrome.com/docs/css-ui/edge-to-edge | 2026-12-23 |
| mobile | Input zoom under 16 px; iPhone ignores `maximum-scale` | WebKit source `WKWebViewIOS.mm` (standard size 16); MDN viewport page | 2026-12-23 |
| mobile | `:active` needs a touch listener on iPhone | BCD note on `:active`; https://bugs.webkit.org/show_bug.cgi?id=138816 | 2026-12-23 |
| mobile | `overscroll-behavior` has no effect without overflow in Safari and in Chrome before 144 | BCD | 2026-12-23 |
| mobile | `theme-color` in Safari 26 and later only for installed apps | BCD note | 2026-12-23 |
| mobile | In a tab, Safari 26 and later takes the color of a fixed or sticky element at the edge, else of `body` | benfrain.com/ios26-safari-theme-color-tab-tinting-with-fixed-position-elements, 1ar.io/updates/safari-26-liquid-glass-web | 2026-12-23 |
| mobile | Low power mode limits script animation to 30 frames a second | https://bugs.webkit.org/show_bug.cgi?id=168837 | 2026-12-23 |
| mobile | `touch-action: manipulation` removes double-tap zoom and tap delay | https://webkit.org/blog/5610/more-responsive-tapping-on-ios/ | 2026-12-23 |
| mobile | `user-select` without a prefix only from Safari 27.3 | BCD | 2026-12-23 |
| gestures | `touch-action: none` also stops zoom with two fingers; `pinch-zoom` can be combined with one axis | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action | 2026-12-23 |
| mobile | `pointer` describes the main input, `any-pointer` every input | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/any-pointer | 2026-12-23 |
