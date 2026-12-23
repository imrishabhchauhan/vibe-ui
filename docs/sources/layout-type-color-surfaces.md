# Sources: layout, type, color, surfaces

For maintainers. Agents do not load this file.

**How the tests ran.** Playwright-core 1.64.1 on Windows, headless, Chromium 160.0.8195.19 and Playwright WebKit 27.2. "Test (both)" means both engines gave the same result. "Test (C)" means Chromium only. Nothing was tested in Firefox, on a real phone, or in a real Windows contrast theme (forced colors were emulated in Chromium).

**Support numbers** come from MDN browser-compat-data 8.1.14 (17 Dec 2026): https://unpkg.com/@mdn/browser-compat-data/data.json, called "BCD" below.

**Contrast numbers** were computed with the WCAG 2.2 relative luminance formula from the hex or OKLCH values in the default theme of Tailwind 4.3.5: https://unpkg.com/tailwindcss@4/theme.css, converted to sRGB. Called "computed" below.

| File | Claim | Source URL or test | Checked |
| --- | --- | --- | --- |
| layout | Truncated text or a scroller needs `min-width: 0` on each flex or grid level; an ellipsis on the item itself works without it | Test (both): nested one level it overflowed by 132px, 0 with `min-width: 0`; directly on the item it truncated | 2026-12-23 |
| layout | A 32px `div` avatar shrinks to 17px and a 16px inline SVG to 9px; `img` with a width holds | Test (both): 17.3px, 9px, 32px | 2026-12-23 |
| layout | `1fr` and a bare grid keep the content floor; `minmax(0, 1fr)` removes it | Test (both) | 2026-12-23 |
| layout | `minmax(280px, 1fr)` overflows a narrow container; `min(280px, 100%)` does not | Test (both): 80px of overflow in a 200px box, then 0 | 2026-12-23 |
| layout | `overflow-wrap: break-word` does not lower min-content, `anywhere` does | Test (both): 335px of overflow in flex and grid, 341px in a table, then 0. Also https://drafts.csswg.org/css-text-3/ | 2026-12-23 |
| layout | `fieldset` and `input` need `min-width: 0` in a tight row | Test (both): input in a 150px row overflowed; fieldset with an inner scroller grew past 600px | 2026-12-23 |
| layout | Ellipsis in a `td` needs `table-layout: fixed` or `max-width: 0` | Test (both): cell 651px without, 200px table with | 2026-12-23 |
| layout | A scroll pane in a column flex needs `min-height: 0` above it | Test (both): 150px with it. Without it 900px in Chromium, 200px in WebKit | 2026-12-23 |
| layout | `overflow-x: auto` or `hidden` turns `overflow-y` into `auto`; `clip` does not | Test (both), computed style | 2026-12-23 |
| layout | A sideways scroller cuts focus rings | Test (C), screenshot | 2026-12-23 |
| layout | Sticky fails under `overflow: hidden` ancestors and works under `clip`; hidden on both `html` and `body` breaks it, on `html` alone it works | Test (both) | 2026-12-23 |
| layout | A stretched flex child does not stick; `align-self: start` fixes it | Test (both) | 2026-12-23 |
| layout | `justify-content: center` can make the first items unreachable; `safe center` does not | Test: unreachable in Chromium, reachable in WebKit, `safe center` fine in both. The text says "can" for this reason | 2026-12-23 |
| layout | `scroll-padding` and `scroll-margin` add up; keyboard focus uses `scroll-padding` too | Test (both): 80 and 80 landed at 160. https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding | 2026-12-23 |
| layout | `100vw` includes a classic scrollbar, about 15px on Windows | Test (C): 1000 against 985. Rule: https://drafts.csswg.org/css-values-4/ (when `overflow` or a stable gutter is set on the root, `100vw` leaves the scrollbar out; test agreed) | 2026-12-23 |
| layout | List of properties that size a fixed child | Test (both), one property at a time. `container-type: inline-size`, `opacity`, sticky, `mask` and `view-transition-name` did not trap it | 2026-12-23 |
| layout | List of properties that create a stacking context | Test (both) | 2026-12-23 |
| layout | A sticky header with no `z-index` goes under later positioned or see-through content | Test (C), hit test | 2026-12-23 |
| layout | `container-type: inline-size` collapses a shrink-to-fit box; a query does not style its own container | Test (both): width 0. https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-type | 2026-12-23 |
| layout | `rem` in a media query uses the initial size; in a container query the root size | Test (both) with a 20px root. https://drafts.csswg.org/mediaqueries-4/ | 2026-12-23 |
| layout | `max-width: 767px` and `min-width: 768px` leave a gap at fractional widths | https://drafts.csswg.org/mediaqueries-4/ (its example uses 320 and 321px and recommends range syntax) | 2026-12-23 |
| layout | Labels stacked in one grid cell keep the button width | Test (C): 124 and 124px | 2026-12-23 |
| layout | Hidden bold copy reserves the width | Test (both): 66 and 66px | 2026-12-23 |
| layout | `scrollbar-gutter: stable` on `html` stops the jump | Test (C): 985 to 1000 without it, 985 with it; on `body` it does not help. No effect with overlay scrollbars: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-gutter. BCD: Chrome 94, Firefox 97, Safari 18.2 | 2026-12-23 |
| layout | Scroll anchoring does nothing at position 0 | Test (both): content moved 100px at 0, 0px at 1 and at 300. BCD: `overflow-anchor` in Safari from 27 | 2026-12-23 |
| layout | Layout shift entries: Chromium only, transforms are not counted, 500ms input window | https://web.dev/articles/cls and BCD | 2026-12-23 |
| layout | Both snippets in Prove work | Test: the finder named the 700px box, ignored content in a scroller, returned an empty list on a clean page (both). The observer logged a late shift (C) | 2026-12-23 |
| type | `65ch` gives 79 to 90 characters; `50ch` to `55ch` gives about 60 to 75 | Test (C): average characters per full line. 65ch: Arial 81, Georgia 90, Segoe UI 79, Verdana 79, Inter 87. 50ch: 60 to 68. 55ch: 66 to 75. Definition of `ch`: https://drafts.csswg.org/css-values-4/ | 2026-12-23 |
| type | `balance` stops after 6 lines in Chromium, 10 in Firefox | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap-style. Test (C) agreed on 6. Firefox not tested | 2026-12-23 |
| type | A balanced box does not shrink to its lines | Test (C): 200px box, 145px text | 2026-12-23 |
| type | `pretty` has no Firefox support | BCD: Chrome 117, Safari 26, Firefox none | 2026-12-23 |
| type | Middle cut recipe | Test (both): 160px row = 114px head + 46px tail, ellipsis shown | 2026-12-23 |
| type | Bottom padding on a clamped element shows the next line | Test (both), screenshot | 2026-12-23 |
| type | `line-height: 1` with `overflow: hidden` cuts letter tails; 1.2 does not | Test (both): 1.1 still cut Inter 600 slightly | 2026-12-23 |
| type | Hindi, Vietnamese and Arabic lose ink at 1.2 | Test (C), painted pixels lost: Hindi 11.6%, Arabic 6.9%, Vietnamese 3.0%; near 0 at 1.5. Windows system fonts. Thai, Tamil and Japanese were fine at 1.2 | 2026-12-23 |
| type | `text-box` support | BCD: Chrome 133, Safari 18.2, Firefox 154 | 2026-12-23 |
| type | `b`, `strong`, `th` and headings are 700 inside a 500 parent | Test (both), computed style | 2026-12-23 |
| type | `font-variation-settings` on a child replaces the inherited list | Test (both), computed style | 2026-12-23 |
| type | Letter spacing on Arabic | Test: WebKit widened the word from 60.3 to 68.3px, Chromium ignored it. https://drafts.csswg.org/css-text-3/ (cursive scripts) | 2026-12-23 |
| type | Max at most 2.5 times min for fluid text | Own derivation: at 500% zoom the text is at least 5 x min, and it must reach 2 x max. Background: https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type/ (the 2.5 figure is not in the text we read). Rule: https://www.w3.org/TR/WCAG22/ (1.4.4) | 2026-12-23 |
| type | Metric overrides: Safari before 27.3 applies only `size-adjust` | BCD: `size-adjust` Safari 17; ascent, descent and line-gap overrides Safari 27.3 | 2026-12-23 |
| type | Android has no Arial; use Roboto with its own numbers | https://developer.chrome.com/blog/font-fallbacks | 2026-12-23 |
| type | Snippet in Prove works | Test (both): reported weights 400 and 700 used, 400 loaded | 2026-12-23 |
| color | Large text is 18pt, or 14pt bold; no rounding | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html. It says "approximately 18.5px and 24px"; 14pt is exactly 18.67px | 2026-12-23 |
| color | Bold means 700 in the automated check | https://raw.githubusercontent.com/dequelabs/axe-core/develop/lib/checks/color/color-contrast.json | 2026-12-23 |
| color | 3:1 for controls and icons; a button edge is not needed when its text identifies it; disabled controls are exempt | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html | 2026-12-23 |
| color | All ratios in the "look fine and fail" table | Computed | 2026-12-23 |
| color | Black or white reaches at least 4.58 on any color; `#111827` or white at least 4.21 | Computed over the sRGB range: 4.583 and 4.212 | 2026-12-23 |
| color | White on blue 400 is 2.64, black 7.96 | Computed: 2.638 and 7.962 | 2026-12-23 |
| color | APCA is not a WCAG 2 result | https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell | 2026-12-23 |
| color | An alias on `:root` keeps its value inside a nested theme | Test (both) | 2026-12-23 |
| color | `light-dark()` follows `color-scheme`, not a class | Test (both). BCD: Chrome 123, Safari 17.5, Firefox 120 | 2026-12-23 |
| color | Forced colors remove shadows and gradients, and flatten backgrounds | https://drafts.csswg.org/css-color-adjust-1/ . Test (C, emulated) agreed | 2026-12-23 |
| color | Transparent borders and outlines are painted; a hard-coded SVG fill stays; `forced-color-adjust: none` keeps a color | Test (C, emulated), screenshot. BCD: `forced-colors` Chrome 89, Firefox 89, Safari 16; `forced-color-adjust` not in Safari | 2026-12-23 |
| color | `oklch(0.6 0.35 200)` paints as about `oklch(0.69 0.13 220)` | Test (both), painted pixel: rgb(0, 173, 209) | 2026-12-23 |
| color | Mainland China and Taiwan show gains in red | https://lists.w3.org/Archives/Public/www-international/2005JulSep/0189.html plus search results. Japan and Korea not confirmed, so left out | 2026-12-23 |
| surfaces | Child radius = outer radius - border - padding | Geometry of concentric corners. The snippet in Prove accepted 20 - 1 - 8 = 11px (both). No official page opened | 2026-12-23 |
| surfaces | Inset shadow does not show on an `img` or under a filled child; a negative-offset outline does | Test (both), painted pixels | 2026-12-23 |
| surfaces | Outline follows the radius | BCD: Chrome 94, Safari 16.4 | 2026-12-23 |
| surfaces | A see-through border is painted over the element's own background; `padding-box` changes it | Test (both), painted pixels | 2026-12-23 |
| surfaces | 2px stroke on a 24px grid is 1.33px at 16px and 2.67px at 32px | Arithmetic: 2 x 16 / 24 and 2 x 32 / 24 | 2026-12-23 |
| surfaces | Opposite hues go gray in sRGB and `oklab`, not in `oklch` | Test (both), midpoint chroma of #3b82f6 to #f59e0b: 0.024, 0.019, 0.176. BCD: interpolation keyword Chrome 111, Safari 16.2, Firefox 127 | 2026-12-23 |
| surfaces | Snippet in Prove works | Test (both): reported "has 12, wants 4", accepted the correct 11px child | 2026-12-23 |

## Defaults, not facts
These are design choices. Change them by taste, not by proof: spacing steps, type scale, radius and shadow values, button sizes, painted icon stroke per text weight, ramp step sizes, the 0.03 lightness step, the 15 degree hue rule, the 2 to 4px icon-side padding, the 1 to 2px play triangle shift.

## Adapted from (MIT, reworded)
- Jakub Krehel: better-layout, better-typography, better-colors, better-ui, better-interface, viewport-audit.
- Emil Kowalski: fix-layout-shift, emil-design-eng.
- The earlier version of this skill.
- Also read for ideas: the outtrue lint rule list. Its license was not checked here.

## Where a test disagreed with a source skill
- An ellipsis set directly on a flex item works without `min-width: 0`. The nested case is the one that fails.
- `img` avatars with a set width do not get squeezed. `div` avatars and inline SVG icons do.
- Safari now supports `overflow-anchor` (27) and the font metric overrides (27.3).
- `in oklab` does not stop a gradient between opposite hues from going gray.
- `65ch` is not 65 characters.
