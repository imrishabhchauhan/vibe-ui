---
name: stack-other
owns: [server-rendered templates, plain CSS, htmx, Turbo, Vue, Svelte, Astro, React Native, SwiftUI, Compose and Flutter behavior that changes the interface, limits of the scripts per stack]
open_when: "the project does not use React on the web: templates such as Blade, ERB, Twig or Jinja, Vue, Svelte, Astro, or a native mobile app"
not_here: {React or Next.js or Tailwind: stack-react}
---
# Other stacks
## Decide
1. The topic files are written in platform terms and apply to every web stack. Only the place of the code changes. Look for the project's own partial, component or macro before you write markup.
2. Know what the checks can see:

| Project | Browser checks | Source scan |
| --- | --- | --- |
| Any web stack with a running URL | Full | Only file types the script lists; read its "skipped" line |
| Templates (Blade, ERB, Twig, Jinja, Astro, HTML) | Full | Partly or not at all: use the search patterns in each file's Prove section |
| React Native, Flutter on the web target | Layout only; touch, fonts and accessibility differ from the app | No |
| SwiftUI, Compose, native targets | None | None |

   For native apps no script in this skill measures anything. Use simulator screenshots and the platform's own accessibility tools, and say in the report which checks you did not run.

## Traps
### Server-rendered templates and plain CSS
- Tabs, accordions and menus start open or as links in the markup, and collapse when the script runs. Otherwise a failed script hides content.
- Prefer platform features to a new library: `<dialog>`, `popover`, `<details name>` for one-open-at-a-time, `:user-invalid`, `:has()`. Check the project's browser list first.
- After a failed POST, render the form again with typed values and errors and status 422. After success, redirect with 303, or reload sends it twice.
- One partial per component, states as parameters. A copied block drifts in its next edit.

### htmx and Turbo
- htmx ignores 4xx and 5xx bodies by default, so a 422 form with errors never appears. Allow it in `responseHandling`.
- htmx keeps focus across a swap only for inputs with an `id`. A swapped button loses focus: place it yourself, or use a morph swap.
- A swap announces nothing. Put a status region outside the swapped part (see accessibility).
- Fast typing and submit race each other. Use `hx-sync`, and `hx-disabled-elt` for double clicks.
- Turbo shows a cached copy first. Open menus, toasts and half-filled forms come back: close them on `turbo:before-cache` and mark flash messages `data-turbo-temporary`.
- Turbo renders a form response only with a redirect or a 4xx/5xx status. A 200 with errors shows nothing.
- With morphing, mark open popovers and players `data-turbo-permanent`, and give them an `id`.

### Vue
- `<Transition>` needs one root element. Swapping two views shows both at once unless `mode="out-in"`, which waits for the exit. To avoid the wait, put both in one grid cell and let them overlap.
- In `<TransitionGroup>` neighbors jump on removal unless the leaving item is `position: absolute` and the moving class has a transition.
- Scoped styles reach a child component's root only. Use `:deep()` for its inside and for `v-html`, `:slotted()` for slot content.

### Svelte
- Transitions run through the Web Animations API, so a global reduced-motion CSS rule does not stop them. Read `prefersReducedMotion` from `svelte/motion` and set the duration to 0.
- Transitions are local: they do not play when a parent block appears or goes. Add `|global` only when wanted.
- SvelteKit announces a new page from its `<title>` and moves focus to `body`. Every page needs its own title. A filter form or tab that only changes the URL should keep focus and scroll: `data-sveltekit-reset="false"` (older versions: `noscroll` and `keepfocus`).

### Astro
- A `client:visible` or `client:idle` island looks ready but does nothing until it loads. Use `client:load` for controls on the first screen, or a `rootMargin` to load earlier.
- With `<ClientRouter />`, bundled scripts run once. Handlers are gone after navigation unless set on `astro:page-load`.
- `client:only` renders nothing on the server. Give it a `slot="fallback"` of the same size.
- Scoped styles do not reach child components. Pass `class` down.

### Native mobile, all toolkits
- The platform's own navigation, sheets, pickers, back gesture and haptics are the default look. A web-style modal or a custom back button feels wrong.
- Text follows the system size. Test at the largest setting; let rows grow and stack instead of fixing heights. Do not turn scaling off.
- Sizes are points (iOS, 44 minimum) and dp (Android, 48 minimum), not pixels.

### React Native
- `SafeAreaView` from `react-native` is deprecated and only for iOS. Use `react-native-safe-area-context`.
- `accessibilityLiveRegion` works on Android only. On iOS call `AccessibilityInfo.announceForAccessibility()`.
- `hitSlop` cannot extend past the parent's bounds, and a sibling on top takes the touch.
- Limit growth with `maxFontSizeMultiplier` on tight labels; do not set `allowFontScaling={false}`.
- Reanimated follows the system's reduced-motion setting by default; `Animated` needs `isReduceMotionEnabled()`.

### SwiftUI
- `.font(.custom(name, size:))` scales with Dynamic Type; `fixedSize:` does not. Scale icons and paddings with `@ScaledMetric`.
- Read `accessibilityReduceMotion` and replace large movement with a fade.
- Empty space in a row may not take taps. Set `.contentShape(Rectangle())` on the label.

### Compose
- An app that targets Android 16 (API 36) always draws behind the system bars on Android 16; the opt-out works only on Android 15. Apply window insets; Material 3 `Scaffold` only hands you `innerPadding`; you apply it.
- For such an app, Android 16 ignores a locked orientation on displays whose smallest width is 600dp or more (games excepted). Design the wide layout.
- Compose expands small touch targets beyond the drawn size, so close neighbors overlap. `minimumInteractiveComponentSize()` reserves 48dp.
- `clickable` merges the text inside it into one name. Give decorative icons `contentDescription = null`.

### Flutter
- `AnimationController` shortens itself when the system disables animations, but `repeat()` keeps running. iOS Reduce Motion is a separate flag: also read `PlatformDispatcher.instance.accessibilityFeatures.reduceMotion`.
- Widget tests can check `androidTapTargetGuideline`, `iOSTapTargetGuideline`, `labeledTapTargetGuideline` and `textContrastGuideline`.

## Prove
- Web: turn scripts off and complete the main form. Fail: a dead control with no explanation.
- htmx or Turbo: submit an invalid form, press Back, submit twice. Fail: no errors, an old toast, two records.
- Vue, Svelte, Astro: navigate away and back, then use every control on the page. Fail: a control stops working.
- Native: largest text, dark theme, screen reader on, smallest and widest device. Fail: cut text, content under a system bar, an unnamed control.
- Report per check: passed, failed, or not run and why.
