---
name: vibe-ui
description: "Use before writing, changing, reviewing or answering anything about a user interface, in any stack, even one button, field, table, menu, animation, error text or CSS rule that looks simple. Holds browser, keyboard, phone and wording facts that the usual answer gets wrong, and scripts that check the real page. Covers app screens, dashboards, forms, landing pages, sign-up and payment flows, motion, dark mode, accessibility and interface text; audits of how something looks, reads or moves; a screenshot, design or site to learn from; and a new product from a short wish. Also use when a feature adds something people will see and nobody mentions design. Not for slow loading or slow queries, and not for work with no visible result, such as an endpoint, a script or a rename."
license: MIT
metadata:
  author: Rishabh Chauhan
  version: "1.0.0"
---
# Vibe UI

This file is only a map. **Two steps come first, before you write or answer:**

1. **Read the rules that win over this skill:** the project's agent instructions, `DESIGN.md` and `.vibe-ui/TASTE.md`, then the user's own `~/.vibe-ui/TASTE.md`. Look in the home folder every time; no file there is fine. The project's rules win over the user's.
2. **Find the row that fits in section 4 and open its file,** also when the answer looks clear. The files hold the browser facts, values and checks that the usual answer gets wrong; this map does not. Several rows fit almost any screen: take the one for the fault you were told about or the part most likely to go wrong, at most three. Come back when a check fails. A name such as `states` means `references/states.md`.

## 1. Pick the mode from the user's words

| They ask | Do | End with |
| --- | --- | --- |
| Review, audit, "what is wrong", a screenshot or a link with no order to change it | **Audit.** Change no files. Open `review` | Findings by harm, then ask which to fix |
| Fix, improve, clean up, polish, redesign | **Improve.** Short audit, then fix in the order below | Changed screens with proof |
| A complaint: "the menu closes", "dark mode looks washed out" | **Improve** that one thing: find the cause, fix it | The fixed screen |
| Add a screen or part to an existing product | **Build.** Copy the nearest finished screen: its parts, spacing, words | Every state of it working |
| A new product, or a page with no look yet | **New.** Section 3 | A brief and a yes, then one finished screen, then the rest |

A small change that was asked for (one text, one color, one spacing, one control that changes no data) needs no report: open the one file that fits, change it, look at it, done. With the exact text or value given, open none: change it, search for it elsewhere, also in labels for screen readers and translations, and look once. A shared token, or a button that deletes, sends or pays, is not a small job.

## 2. Before you change anything

- **Reuse first.** Look for the component, token or text that already does this. A second version of an existing button is a fault.
- **See it running.** Start the app and look at the real screen at phone and laptop width. If you cannot, say so. On a live system stop before anything sends, pays, deletes or changes real data, and report that step as not tested.

**Ask** only when the answer changes what you build and you cannot find it in the code, the screen or the notes: who it is for, the one thing people must be able to do, the look, a brand color that fails contrast, removing something people use. Ask everything at once: 1 to 4 questions, your recommendation first, with the question tool if you have one. Go on with what does not depend on it. Decide the rest and list those choices at the end.

## 3. New product or page

**A whole product from a short wish** ("make a platform for X"): your first answer is a brief, not code. This also holds when you run without a chat: a wrong guess costs days.
1. Write the brief in about 10 lines: who uses it and where, the main job, the first screen, what is left out, what content is real. Use the product document if there is one.
2. Add 2 to 5 questions on what would change the product (money, trust and safety, the law, sign-in, the look), each with your suggested answer. **Stop there: no files and no project setup until a yes.**
3. The user said "no questions" or "just build it"? That is the yes: write the brief with your assumptions marked, then go on.

**One page whose purpose and content are given**: state the direction in two lines and go on.

For both: choose the direction (open `taste`), list the screens with their states, finish one screen with believable data, show it, and build the rest from its parts.

## 4. Map

| When | Open |
| --- | --- |
| The user wants an audit, a review, a second opinion or a list of problems, or a change is about to be merged | `references/review.md` |
| New work has no set look, a result looks generic, the user shows a reference or design file, asks for options, or corrects the look | `references/taste.md` |
| A screen is built or rearranged, or something overflows, gets clipped, jumps while loading, or breaks between two widths | `references/layout.md` |
| Text looks heavy, cut or uneven, its lines sit too close, a type scale or font is chosen, numbers jitter, or text moves when the font arrives | `references/type.md` |
| Colors are chosen, changed or checked, a token or theme is added, dark mode looks wrong, or text is hard to read | `references/color.md` |
| Cards, buttons, icons or images look slightly off, flat, heavy or mismatched, or a depth or corner style is chosen | `references/surfaces.md` |
| Anything moves, should move, or feels slow or janky while moving | `references/motion.md` |
| A person drags, swipes, throws, pulls or reorders something with a finger or pointer | `references/gestures.md` |
| A page shows the product working by itself, plays a Lottie or vector file, or moves with the scroll | `references/product-motion.md` |
| A screen runs on a phone or tablet, or something is cut off, covered, zoomed or stuck on touch | `references/mobile.md` |
| A screen fetches, saves, streams, or can be empty, slow, wrong or blocked | `references/states.md` |
| A person types, picks, uploads, changes settings or saves | `references/forms.md` |
| Something opens on top of the page (menu, tooltip, dialog, sheet, toast, command palette), or an action deletes, sends or cannot be undone | `references/overlays.md` |
| A signed-in screen: dashboard, admin page, record page, calendar, notifications and their counts, the navigation around them, or people cannot find something | `references/app-screens.md` |
| The screen lists records or shows numbers, totals, trends or charts, also a table on a phone | `references/data.md` |
| Someone joins, logs in, is invited, sets up, pays, leaves, earns rewards, or talks to a built-in assistant | `references/flows.md` |
| Custom controls, icon buttons, status messages, shortcuts, drag, or any claim that a screen is accessible | `references/accessibility.md` |
| You write or change any text a person reads in the interface | `references/words.md` |
| A public page must sell, explain or collect sign-ups, or needs a title, description, share image or search settings | `references/landing.md` |
| The project uses React, Next.js, Tailwind, Base UI, Radix, shadcn or Motion | `references/stack-react.md` |
| The project does not use React on the web: templates such as Blade, ERB, Twig or Jinja, Vue, Svelte, Astro, or a native mobile app | `references/stack-other.md` |

## 5. Easy to miss on any screen

- Real data is long, missing, zero or ten times more. Feed it the worst case, not the demo row (`states`).
- A failed request must not look like an empty list, and "Saved" must be true (`states`).
- After a dialog closes, a row is deleted or a page changes, focus has a place to go (`overlays`, `accessibility`).
- On a phone: hover that sticks, zoom on small fields, a bar under the keyboard (`mobile`).
- Text on the screen speaks to the person using it. It does not describe the design, the request or the code (`words`).
- Numbers, names, logos and quotes are real, or marked as missing (`landing`).
- Work screens stand still when they open. Motion answers something the person did (`motion`).

## 6. Order of work, inside what was asked

1. Tasks that fail, false information, lost work, people locked out
2. Missing states, keyboard and phone
3. What leads the screen: order, grouping, one main action
4. Consistency: type, space, color, words
5. Depth, icons, motion

Delete before you add, and correct a shared part before its copies. Keep to what was asked; name other faults, do not fix them unasked.

## 7. Check with your eyes and with the scripts

They are in this skill's folder, not in the project: run `node <folder of this file>/scripts/look.mjs`. They need Node 22 and Chrome, Edge or Chromium, and install nothing.

| Command | Use |
| --- | --- |
| `node scripts/look.mjs <url or file.html>` | After any visual change. Pictures at phone and laptop width, and checks: overflow, contrast, targets, focus, shift, motion, console |
| `node scripts/scan.mjs <changed files or folder>` | Source patterns that break later, in most web stacks |
| `node scripts/contrast.mjs "#777 on #fff"` | One color pair |
| `node scripts/measure.mjs <url>` | The type, color and spacing a page really uses |

- Open the pictures and judge them before you read the numbers: what leads, what is crowded, what looks unfinished. Fix, look again. For looks, two rounds, then report what is still weak. A task that fails is not finished after two rounds.
- Confirm a finding on the screen. A clean run proves only its own rules, and exit code 2 means not checked.
- Pages behind a log-in: `--storage` or `--header`, see `--help`. Never type a secret into a command, and delete pictures of signed-in pages after the job.

## 8. Done

- The main task works with real, worst-case and no data, by keyboard, at 390 and 1440, in each theme the product has.
- Every state you added was seen on the screen, not only written.
- A fault that could come back gets a check of a kind the project already has, at the highest level that holds it: the shared component, a type, a lint rule, a test. Show that it fails on the old code. A new kind of check is a suggestion in the report.
- The report is short: what changed for the person using it, pictures before and after, choices you made, what you did not check.
