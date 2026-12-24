# Sources: chat, editor, native apps, and the additions of 1.1.0

Covers `ai-chat.md`, `editor.md`, `stack-native.md` and the new lines in older files. "BCD" is the MDN browser data, read on 2026-12-24. "Model test" means: the request was given to the models without the file, and the line is here because at least one of them left the point out. Design values without a row are defaults, not facts.

| file | claim | source URL or test | checked |
| --- | --- | --- | --- |
| ai-chat | `overflow-anchor`: Chrome 56, Firefox 66, Safari 27; `field-sizing`: Chrome 123, Firefox 152, Safari 26.2 | BCD | 2026-12-24 |
| ai-chat | `isComposing`; `keyCode` 229 while an input method is open | https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing ; https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event | 2026-12-24 |
| ai-chat | Following stops when the reader scrolls up, jump button, input methods, status line, retry, box above the keyboard | Model test: the small model left out all six in 2 of 2 runs | 2026-12-24 |
| editor | `aria-pressed`, one Tab stop in a toolbar | https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/ | 2026-12-24 |
| editor | Window splitter: role, value, arrow keys | https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/ | 2026-12-24 |
| editor | `event.code` is the place on the keyboard, not the letter | https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code | 2026-12-24 |
| editor | `visibilitychange` is the last event that is sent for sure; `unload` is not | https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event | 2026-12-24 |
| editor | Save states, safe link addresses, selection without hover, Escape in a box selection | Model test: left out in at least 1 of 2 runs | 2026-12-24 |
| stack-native | Expo on Android is edge to edge, the window no longer gets smaller, `behavior` on both systems, not together with `pan`, `useHeaderHeight()` | https://docs.expo.dev/guides/keyboard-handling/ | 2026-12-24 |
| stack-native | `scheduleOnRN` from `react-native-worklets`; `runOnJS` is deprecated | https://docs.swmansion.com/react-native-worklets/docs/threading/scheduleOnRN/ | 2026-12-24 |
| stack-native | `get()` and `set()` with React Compiler | https://docs.swmansion.com/react-native-reanimated/docs/core/useSharedValue/ | 2026-12-24 |
| stack-native | FlashList 2: `estimatedItemSize` no longer used, `maintainVisibleContentPosition` on by default, `startRenderingFromBottom` | https://shopify.github.io/flash-list/docs/v2-changes/ | 2026-12-24 |
| stack-native | All other lines moved from `stack-other`, see the list of 2026-12-23 | access-words-landing-taste-stacks.md | 2026-12-23 |
| stack-react | `data-base-ui-swipe-ignore` | https://base-ui.com/react/components/drawer | 2026-12-24 |
| mobile | The short form of `overscroll-behavior` also stops the sideways swipe of the browser | https://drafts.csswg.org/css-overscroll-1/ (motivating examples and the value `contain`) | 2026-12-24 |
| accessibility | Skip link; order in the picture and order in the HTML | https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html ; https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html ; Model test | 2026-12-24 |
| data, overlays, words | View in the URL, range selection, busy button in a dialog, exact time beside "5 minutes ago" | Model test: left out in at least 1 of 2 runs | 2026-12-24 |

## Result of the model test

Seven screens to build and ten questions, 2 runs each, on 2026-12-24. "Right" means that every point was there in both runs.

| | Without | With the topic file |
| --- | --- | --- |
| Claude Haiku 5.5, all 17 | 1 | 13 |
| Claude Opus 5.6, the 5 it had missed | 0 | 5 |

A model wrote the requests and a model judged the answers.
