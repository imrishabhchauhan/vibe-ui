# Sources: accessibility, words, landing, taste, stack-react, stack-other, stack-native

For maintainers. Not loaded by agents. All rows checked 2026-12-23. "Test" means run by the author in headless Edge 159 (Chromium) on Windows 11, or in Node 24. Other browser engines were not tested.

| file | claim | source URL or test | checked |
| --- | --- | --- | --- |
| accessibility | 2.5.8 24px target and circle rule; 2.5.7 drag; 2.4.11 focus not hidden; 1.4.10 reflow at 320px; 1.4.12 text spacing; 1.4.13 hover content; 2.5.3 label in name; 2.2.2 pause; 2.2.1 timing; 3.3.8 log-in; 2.1.4 single-key shortcuts; 2.5.2 pointer cancel; 44px is AAA (2.5.5) | https://www.w3.org/TR/WCAG22/ | 2026-12-23 |
| accessibility | A keyboard path alone does not meet 2.5.7 | https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html | 2026-12-23 |
| accessibility | Circle math for spaced small targets | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | 2026-12-23 |
| accessibility | Naming is prohibited on generic, paragraph and similar roles | https://www.w3.org/TR/wai-aria-1.2/ ; https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label | 2026-12-23 |
| accessibility | Status container exists before the message | https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22 | 2026-12-23 |
| accessibility | Alert region present first; same text twice is not announced | https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role | 2026-12-23 |
| accessibility | Menu role and arrow keys | https://www.w3.org/WAI/ARIA/apg/patterns/menubar/ | 2026-12-23 |
| accessibility | Safari drops list semantics with `list-style: none` outside `nav` | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/list-style | 2026-12-23 |
| accessibility | Scroll areas focusable by default from Chrome 130, not in every browser | https://developer.chrome.com/blog/keyboard-focusable-scrollers | 2026-12-23 |
| accessibility | Focused button that becomes `disabled` loses focus to `body`; `aria-disabled` keeps it | Test, Edge 159 | 2026-12-23 |
| accessibility | Removing the focused row sends focus to `body` | Test, Edge 159 | 2026-12-23 |
| accessibility | Tab leaves a control hidden under a fixed footer when it is already in the viewport; scroll padding fixes it | Test, Edge 159 | 2026-12-23 |
| accessibility | Open `showModal()` dialog removes outside `role="status"` from the accessibility tree | Test, Edge 159, full accessibility tree | 2026-12-23 |
| accessibility | Popover in an `inert` parent cannot take focus; modal `<dialog>` in an `inert` parent can | Test, Edge 159 | 2026-12-23 |
| accessibility | `display: contents` button cannot take focus | Test, Edge 159 | 2026-12-23 |
| accessibility | Pseudo-element enlarges the hit area; an `overflow: hidden` parent clips it | Test, Edge 159 | 2026-12-23 |
| accessibility | Changed label on a focused button is not always announced | https://base-ui.com/react/components/button | 2026-12-23 |
| words | Plural categories: Polish one, few, many for whole numbers; Arabic six | Test, Node 24 `Intl.PluralRules`, 0 to 1000 | 2026-12-23 |
| words | `03/04/2026` differs by locale; "İ" and "ß" change length with case | Test, Node 24 | 2026-12-23 |
| words | Expansion: up to 10 characters 200 to 300%, over 70 characters 130% of the English length | https://www.w3.org/International/articles/article-text-size | 2026-12-23 |
| words | Patterns for labels, errors, empty and confirmation text | Defaults. Adapted from the MIT skills credited in this repo | 2026-12-23 |
| landing | FAQ rich result not shown since May 7, 2026 | https://developers.google.com/search/updates | 2026-12-23 |
| landing | `noindex` needs crawl access | https://developers.google.com/search/docs/crawling-indexing/block-indexing | 2026-12-23 |
| landing | Canonical: self-reference, absolute URL | https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls | 2026-12-23 |
| landing | `hreflang` return links and full URLs | https://developers.google.com/search/docs/specialty/international/localized-versions | 2026-12-23 |
| landing | Self-serving reviews not eligible for stars, widgets included | https://developers.google.com/search/docs/appearance/structured-data/review-snippet | 2026-12-23 |
| landing | No special markup for AI features in Search | https://developers.google.com/search/docs/appearance/ai-features | 2026-12-23 |
| landing | Structured data must match visible content | https://developers.google.com/search/docs/appearance/structured-data/sd-policies | 2026-12-23 |
| landing | Opacity 0 elements are not LCP candidates; do not lazy-load the LCP image | https://web.dev/articles/lcp ; https://web.dev/articles/optimize-lcp | 2026-12-23 |
| landing | `og:image:alt` belongs with `og:image` | https://ogp.me/ | 2026-12-23 |
| landing | Section gaps, headline length, plan count, share image 1200 by 630 | Defaults, not facts | 2026-12-23 |
| taste | List of default looks, measuring and variant method | Defaults. Adapted from the MIT skills credited in this repo, in own words | 2026-12-23 |
| stack-react | Package versions and renames | `npm view` for each package | 2026-12-23 |
| stack-react | Form action resets uncontrolled fields, also after a returned error | https://react.dev/reference/react-dom/components/form | 2026-12-23 |
| stack-react | Transition keeps old content; `key` resets the boundary | https://react.dev/reference/react/Suspense ; https://react.dev/reference/react/useTransition | 2026-12-23 |
| stack-react | Activity hides DOM, cleans up effects, DOM side effects persist | https://react.dev/reference/react/Activity | 2026-12-23 |
| stack-react | ViewTransition does not honor reduced motion alone | https://react.dev/reference/react/ViewTransition | 2026-12-23 |
| stack-react | `loading` scope, prefetch, status 200 while streaming | https://nextjs.org/docs/app/api-reference/file-conventions/loading ; https://nextjs.org/docs/app/getting-started/linking-and-navigating ; https://nextjs.org/docs/app/api-reference/file-conventions/not-found | 2026-12-23 |
| stack-react | `useLinkStatus` delay | https://nextjs.org/docs/app/api-reference/functions/use-link-status | 2026-12-23 |
| stack-react | Shallow metadata merge, `metadataBase`, image override, `viewport` export | https://nextjs.org/docs/app/api-reference/functions/generate-metadata ; https://nextjs.org/docs/app/api-reference/functions/generate-viewport ; https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image | 2026-12-23 |
| stack-react | `error`, `global-error`, `retry()` and `reset()` | https://nextjs.org/docs/app/api-reference/file-conventions/error | 2026-12-23 |
| stack-react | Image `fill`, `sizes`, `preload`, `priority` deprecated | https://nextjs.org/docs/app/api-reference/components/image | 2026-12-23 |
| stack-react | Container sizes | https://tailwindcss.com/docs/responsive-design | 2026-12-23 |
| stack-react | Renamed utilities, `outline-none`, individual transforms, `outline-color`, dialog margin, hover | https://tailwindcss.com/docs/upgrade-guide | 2026-12-23 |
| stack-react | `@theme inline`; class names built from pieces | https://tailwindcss.com/docs/theme ; https://tailwindcss.com/docs/detecting-classes-in-source-files | 2026-12-23 |
| stack-react | Base UI origin variable, starting and ending style, `nativeButton`, isolation, iOS 26 backdrop, tooltip on touch, `openOnHover`, `keepMounted` | https://base-ui.com/react/handbook/animation ; https://base-ui.com/react/overview/quick-start ; https://base-ui.com/react/handbook/composition ; component pages for button, tooltip, popover, tabs | 2026-12-23 |
| stack-react | Radix origin variables, exit by CSS animation, `asChild`, `forceMount` | https://www.radix-ui.com/primitives/docs/guides/animation ; https://www.radix-ui.com/primitives/docs/guides/composition ; component pages | 2026-12-23 |
| stack-react | Radix dialog, 400 ms exit: with a CSS transition it was removed after 7 ms, with keyframes after 415 ms. `forceMount` on tab panels leaves the inactive panel visible | Test, Edge 159, radix-ui from npm | 2026-12-23 |
| stack-react | Form action that returns an error empties the uncontrolled field | Test, Edge 159, react from npm | 2026-12-23 |
| stack-react | shadcn `style`, `tw-animate-css`, full color variables | https://ui.shadcn.com/docs/components-json ; https://ui.shadcn.com/docs/tailwind-v4 | 2026-12-23 |
| stack-react | Motion: `reducedMotion` default, `initial` on the server, keys, layout scaling, `layoutScroll` | https://motion.dev/docs/react-motion-config ; https://motion.dev/docs/react-animate-presence ; https://motion.dev/docs/react-layout-animations | 2026-12-23 |
| stack-other | htmx ignores 4xx and 5xx; focus kept for inputs with `id`; `hx-sync`, `hx-disabled-elt` | https://htmx.org/docs/ ; https://htmx.org/attributes/hx-swap/ | 2026-12-23 |
| stack-other | Turbo cache previews, temporary and permanent elements, form status rules | https://turbo.hotwired.dev/handbook/building ; https://turbo.hotwired.dev/handbook/drive ; https://turbo.hotwired.dev/handbook/page_refreshes | 2026-12-23 |
| stack-other | Vue transition, transition group, scoped styles | https://vuejs.org/guide/built-ins/transition.html ; https://vuejs.org/guide/built-ins/transition-group.html ; https://vuejs.org/api/sfc-css-features.html | 2026-12-23 |
| stack-other | Svelte transitions ignore CSS reduced-motion rules; local by default; `prefersReducedMotion` | https://svelte.dev/docs/svelte/transition ; https://svelte.dev/docs/svelte/svelte-motion | 2026-12-23 |
| stack-other | SvelteKit announcer, focus to `body`, `data-sveltekit-reset` | https://svelte.dev/docs/kit/accessibility ; https://svelte.dev/docs/kit/link-options | 2026-12-23 |
| stack-other | Astro islands, `rootMargin`, fallback slot, scripts run once, scoped styles | https://docs.astro.build/en/reference/directives-reference/ ; https://docs.astro.build/en/guides/view-transitions/ ; https://docs.astro.build/en/guides/styling/ | 2026-12-23 |
| stack-native | React Native safe area, live region, `hitSlop`, font scaling | https://reactnative.dev/docs/safeareaview ; https://reactnative.dev/docs/accessibility ; https://reactnative.dev/docs/pressable ; https://reactnative.dev/docs/text ; https://reactnative.dev/docs/accessibilityinfo | 2026-12-23 |
| stack-native | Reanimated follows the system setting by default | https://docs.swmansion.com/react-native-reanimated/docs/guides/accessibility/ | 2026-12-23 |
| stack-native | SwiftUI custom font scaling, `ScaledMetric`, reduce motion, content shape | https://developer.apple.com/documentation/swiftui/font/custom(_:size:) ; https://developer.apple.com/documentation/swiftui/font/custom(_:fixedsize:) ; https://developer.apple.com/documentation/swiftui/scaledmetric ; https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducemotion ; https://developer.apple.com/documentation/swiftui/view/contentshape(_:eofill:) | 2026-12-23 |
| stack-native | 44 by 44 pt on iOS | https://developer.apple.com/design/human-interface-guidelines/buttons | 2026-12-23 |
| stack-native | Compose 48dp, touch expansion, `minimumInteractiveComponentSize`, merged semantics | https://developer.android.com/develop/ui/compose/accessibility/api-defaults | 2026-12-23 |
| stack-native | Edge-to-edge enforced, no opt-out at API 36; orientation locks ignored from 600dp | https://developer.android.com/about/versions/15/behavior-changes-15 ; https://developer.android.com/about/versions/16/behavior-changes-16 | 2026-12-23 |
| stack-native | `Scaffold` provides insets but does not apply them to content | https://developer.android.com/develop/ui/compose/system/material-insets | 2026-12-23 |
| stack-native | Flutter controller behavior, iOS reduce motion flag, guideline tests | https://api.flutter.dev/flutter/animation/AnimationBehavior.html ; https://api.flutter.dev/flutter/dart-ui/AccessibilityFeatures/reduceMotion.html ; https://docs.flutter.dev/ui/accessibility/accessibility-testing | 2026-12-23 |
| accessibility | Fully hidden focus fails 2.4.11, partly hidden does not; text spacing includes paragraphs at 2em; a session can be extended at least ten times; pause, stop or hide | https://www.w3.org/TR/WCAG22/ | 2026-12-23 |
| landing | Duplicates and versions with parameters point to the preferred address | https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls | 2026-12-23 |
| stack-native | Edge to edge and orientation rules hold for apps that target API 36 on Android 16, with exceptions | https://developer.android.com/about/versions/16/behavior-changes-16 | 2026-12-23 |
| words | Polish has a fourth plural form for fractions | Test, Node 24, `Intl.PluralRules` | 2026-12-23 |
| forms | A disabled fieldset does not disable the controls in its first legend | https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#attr-fe-disabled | 2026-12-23 |

## Left out or worded as a default

- SwiftUI: "an empty area in a row does not take taps" is common experience. Apple's page only defines `contentShape`, so the file says "may not".
- Screen reader speech was not tested with a real screen reader.
- Safari and Firefox behavior comes from documentation only.
