# Sources: product screens

Covers `states.md`, `forms.md`, `overlays.md`, `app-screens.md`, `data.md`, `flows.md` and `second-look.md`.

- "Test" means a small page run on 2026-12-23 in Chromium 161.0.8219.4 and WebKit 27.2 on Windows. Both gave the same result unless the row says otherwise.
- MDN rows were read in the text of the page in the public `mdn/content` repository.
- Rules without a row are design judgment. They have no outside source.

## Facts

| file | claim | source URL or test | checked |
| --- | --- | --- | --- |
| states | Over about 10 seconds show progress; below 1 second show nothing | https://www.nngroup.com/articles/response-times-3-important-limits/ and https://www.nngroup.com/articles/progress-indicators/ | 2026-12-23 |
| states | Skeletons suit a full page load, not a single small part | https://www.nngroup.com/articles/skeleton-screens/ | 2026-12-23 |
| states | Running reads can overwrite an optimistic value, so cancel them first | https://raw.githubusercontent.com/TanStack/query/main/docs/framework/react/guides/optimistic-updates.md | 2026-12-23 |
| states | A delayed loading sign that is not cleared on failure covers the error | Seen in a test run: a fetch answered 500 at once, and 900 ms later the page still said "Loading" | 2026-12-23 |
| states | `navigator.onLine` is unreliable | https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine | 2026-12-23 |
| forms | Do not ask for the same information twice in one process | https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html | 2026-12-23 |
| forms | Typed day, month and year for a known date | https://design-system.service.gov.uk/patterns/dates/ | 2026-12-23 |
| forms | Text field with `inputmode="numeric"` for codes made of digits | https://design-system.service.gov.uk/components/text-input/ | 2026-12-23 |
| forms | Validate on submit; accept extra characters and formats | https://design-system.service.gov.uk/patterns/validation/ | 2026-12-23 |
| forms | Names need every character people use | https://design-system.service.gov.uk/patterns/names/ | 2026-12-23 |
| forms | Enter activates the first submit button in tree order | https://html.spec.whatwg.org/multipage/form-control-infrastructure.html (implicit submission) and test: Enter fired a "Remove row" button without `type` | 2026-12-23 |
| forms | A disabled first submit button blocks Enter; two text fields without a submit button do nothing | Same section and test | 2026-12-23 |
| forms | `type="number"`: the wheel changes a focused value | Test: yes in Chromium, no in WebKit | 2026-12-23 |
| forms | `type="number"`: "1e" reads back as an empty string | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/number and test | 2026-12-23 |
| forms | `maxlength` cuts inserted text silently | Test: "123456789" became "12345" | 2026-12-23 |
| forms | Disabled fields and fieldsets are missing from `FormData`; read-only fields are kept | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled and test | 2026-12-23 |
| forms | `readonly` does nothing on select, checkbox and radio | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/readonly | 2026-12-23 |
| forms | A select set to an unknown value shows blank, or the first option in React | Test (value "", index -1) and https://raw.githubusercontent.com/facebook/react/main/packages/react-dom-bindings/src/client/ReactDOMSelect.js | 2026-12-23 |
| forms | Enter during text composition: `isComposing` or `keyCode` 229 | https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event (not tested with a real input method) | 2026-12-23 |
| forms | The date input shows the browser's own format | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/date | 2026-12-23 |
| forms | `beforeunload` limits; `visibilitychange` for drafts | https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event | 2026-12-23 |
| forms | `accept` is only a hint | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/accept | 2026-12-23 |
| forms | Picking the same file again fires `cancel` | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file | 2026-12-23 |
| forms | Upload progress events | https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest/upload | 2026-12-23 |
| forms | An error summary takes focus and links to the fields | https://design-system.service.gov.uk/components/error-summary/ | 2026-12-23 |
| forms | Review page with Change links; Back keeps answers | https://design-system.service.gov.uk/patterns/check-answers/ and https://design-system.service.gov.uk/patterns/question-pages/ | 2026-12-23 |
| overlays | `showModal()` makes the rest inert, a later popover outside it included | https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal and test: a toast outside got 0 clicks, inside it worked | 2026-12-23 |
| overlays | The page behind a modal dialog still scrolls | Test: the wheel moved the page 400 px | 2026-12-23 |
| overlays | Focus returns to the element focused before; if it is gone, focus is on `body` | https://html.spec.whatwg.org/multipage/interactive-elements.html and test with a removed trigger and a closed menu item | 2026-12-23 |
| overlays | A text selection that ends on the backdrop closes a dialog with the simple target check; `closedby="any"` does not close | Test | 2026-12-23 |
| overlays | `closedby` support: Chrome 134, Firefox 141, Safari 27.3 | https://github.com/mdn/browser-compat-data/blob/main/html/elements/dialog.json (the property also worked in the WebKit 27.2 test build) | 2026-12-23 |
| overlays | `closedby="none"`: Esc does nothing | Test | 2026-12-23 |
| overlays | Android Back is a close request; with no active close watcher it may go back in history | https://html.spec.whatwg.org/multipage/interaction.html (close requests; not tested on a phone) | 2026-12-23 |
| overlays | Handling `cancel` keeps the dialog open on Esc | Test: three Esc presses in a row | 2026-12-23 |
| overlays | `display: flex` on a closed dialog shows it | Test | 2026-12-23 |
| overlays | A popover is not clipped by an ancestor with `overflow: hidden` | Test | 2026-12-23 |
| overlays | An auto popover closes other auto popovers; `hint` and `manual` do not | https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using | 2026-12-23 |
| overlays | `popover="hint"`: Chrome 151, Firefox 153, Safari 27.3. Anchor positioning: Chrome 125, Firefox 147, Safari 26 | https://github.com/mdn/browser-compat-data/blob/main/html/global_attributes.json and https://github.com/mdn/browser-compat-data/blob/main/css/properties/anchor-name.json | 2026-12-23 |
| overlays | Hover text: dismissible, hoverable, persistent | https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html | 2026-12-23 |
| overlays | `title` fails touch and keyboard users | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title | 2026-12-23 |
| overlays | A disabled button takes no focus, but the mouse can still trigger hover events | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled and test: `pointerenter` and `mouseenter` fired | 2026-12-23 |
| overlays | First focus: safe button for a destructive action, a static element with `tabindex="-1"` for long text | https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ | 2026-12-23 |
| overlays | Undo beats confirmation; be specific; not for routine actions | https://www.nngroup.com/articles/confirmation-dialog/ | 2026-12-23 |
| overlays | A timed message is fine only if the information is also available elsewhere | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html | 2026-12-23 |
| app-screens | `:focus-within` stays on after a mouse click; `:has(:focus-visible)` does not match | Test | 2026-12-23 |
| data | `Number(null)` and `Number("")` are 0 | Test in Node | 2026-12-23 |
| data | A date-only string is read as midnight UTC | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse and test: 2/28/2026 in New York | 2026-12-23 |
| data | Pages need a unique order | https://www.postgresql.org/docs/current/queries-limit.html | 2026-12-23 |
| data | Nulls come first in descending order | https://www.postgresql.org/docs/current/queries-order.html | 2026-12-23 |
| data | `aria-sort` on one header at a time, with a button inside | https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-sort and https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/ | 2026-12-23 |
| data | Sticky header cells lose borders with `border-collapse: collapse` | Test: 4 px border gone after scrolling, kept with `separate` | 2026-12-23 |
| data | Bars start at zero; a line may start higher when its values never come near zero | https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/ | 2026-12-23 |
| data | Monotone curves add no false peaks | https://raw.githubusercontent.com/d3/d3/main/docs/d3-shape/curve.md | 2026-12-23 |
| data | Missing points make a gap unless "connect gaps" is on | https://raw.githubusercontent.com/chartjs/Chart.js/master/docs/charts/line.md and https://raw.githubusercontent.com/d3/d3/main/docs/d3-shape/line.md | 2026-12-23 |
| data | Cells that can run as formulas | https://owasp.org/www-community/attacks/CSV_Injection | 2026-12-23 |
| data | UTF-8 CSV needs a byte order mark in Excel | https://support.microsoft.com/en-us/office/opening-csv-utf-8-files-correctly-in-excel-8a935af5-3416-4edd-ba7e-3dfd2bc4a032 | 2026-12-23 |
| data | Excel drops leading zeros and keeps 15 digits | https://support.microsoft.com/en-us/office/keeping-leading-zeros-and-large-numbers-1bf7b935-36e1-4985-842f-5dfa51f85fe7 | 2026-12-23 |
| flows | Mail scanners open links and spend one-time tokens | https://supabase.com/docs/guides/auth/auth-email-templates and https://learn.microsoft.com/en-us/defender-office-365/safe-links-about | 2026-12-23 |
| flows | A PKCE link works only in the browser that asked for it | https://supabase.com/docs/guides/auth/sessions/pkce-flow | 2026-12-23 |
| flows | `username`, `current-password`, `new-password`; no second password field | https://web.dev/articles/sign-in-form-best-practices and https://web.dev/articles/sign-up-form-best-practices | 2026-12-23 |
| flows | Allow paste and password managers | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html | 2026-12-23 |
| flows | Password length 15 or 8, no symbol rules, no regular change, blocklist | https://pages.nist.gov/800-63-4/sp800-63b.html | 2026-12-23 |
| flows | One-time code field and the last line of the SMS | https://web.dev/articles/sms-otp-form and https://design-system.service.gov.uk/patterns/confirm-a-phone-number/ | 2026-12-23 |
| flows | Same answer and same time whether or not an account exists | https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html | 2026-12-23 |
| flows | Open redirects after log-in | https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html | 2026-12-23 |
| flows | A refused permission does not show the prompt again | https://www.w3.org/TR/permissions/ and https://notifications.spec.whatwg.org/ | 2026-12-23 |
| flows | Time zone from the browser | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions and test | 2026-12-23 |
| second-look | The finished state is plain text without a background, so that attention goes to what needs action | https://design-system.service.gov.uk/patterns/complete-multiple-tasks/ | 2026-12-24 |
| second-look | Icons need a visible name; one that shows only on hover does not help on touch screens | https://www.nngroup.com/articles/icon-usability/ | 2026-12-24 |
| second-look | What people need often stays outside, the rest behind one clearly named step, at most two levels | https://www.nngroup.com/articles/progressive-disclosure/ | 2026-12-24 |
| second-look | A dialog on a dialog confuses; use steps or a page | https://www.nngroup.com/articles/overlay-overload/ and https://www.nngroup.com/articles/overuse-of-overlays/ | 2026-12-24 |
| second-look | A larger area is hit faster and with fewer errors, also around a small drawing | https://www.nngroup.com/articles/fitts-law/ | 2026-12-24 |
| second-look | A label stands closer to its own field than to any other | https://www.nngroup.com/articles/form-design-white-space/ | 2026-12-24 |
| second-look | A card opens as a whole through its title link, stretched with a pseudo element or followed by a script | https://inclusive-components.design/cards/ | 2026-12-24 |
| second-look | Side padding 24 for a button 40 high was the rule, now 16 is recommended | https://m3.material.io/components/buttons/specs | 2026-12-24 |
| second-look | The list of habits, what a strong model does without help, and where a rule goes too far | Test: 26 open tasks built with and without the text, judged blind (see README) | 2026-12-24 |

## Left out because it was not confirmed

| claim | why |
| --- | --- |
| A second Esc press closes a dialog that blocks `cancel` | Did not happen in the test |
| `display: block` or `grid` on a table removes its roles | Roles stayed in Chromium 161; https://adrianroselli.com/2018/02/tables-css-display-properties-and-aria.html reports Safari fixed it |
| Rules on rewards for children from a regulator | The page answered 403 and was not read |

## Not tested

Firefox, real phones, screen readers, a real input method for Chinese, Japanese or Korean.

## Ideas

Some design ideas come from MIT-licensed skills by Emil Kowalski, Jakub Krehel and Julien Thibeaut, and are rewritten here in our own words.

The list in `second-look` began with short public videos and pictures by @gkurttech ("How to unslop your UI", https://x.com/gkurttech/status/2136014514784989589) and @rxhul_9 (https://x.com/rxhul_9/status/2135791586336469305). We tested each idea, added its limit where it goes too far, and wrote it in our own words.
