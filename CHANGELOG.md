# Changelog

## 1.5.1

- Lists with Add and Remove: a double click counts once. Before, the second click often removed the next row, or showed an error under a form that was just emptied.
- Tested blind on 20 new build jobs, two models, two judges, with today's version run twice as a control: better in all 40 comparisons, +1.8 of 10 with Claude Opus 5.6 and +1.6 with Claude Sonnet 5.6. Real double clicks in a browser: 25 of 40 pages lost two or more rows before, 0 of 20 now. An answer costs about 7% more with Opus and 2% more with Sonnet, for the lines of code that do it.
- Tried and thrown away: a rule against invented promises around a form. It made the answers of Claude Sonnet 5.6 weaker.

## 1.5.0

- After a build the agent lists the 2 to 5 decisions that it took alone, numbered, each with the option it did not take, so that "1b" is a full answer. Idea: a prompt that Thariq Shihipar shared on X. Colors and sizes stay out of the list.
- A price, limit or contact that the code also uses stands once, in the settings or in a marked block at the top of the script, and the sentence on the page is filled from there.
- Colors: why one transparent layer for every hover makes a light button disappear on a tinted page, and what to use in its place.
- Tested blind on 22 new build jobs, two models, two judges. The list with other options: 0 or 1 of 22 before, 21 of 22 now with Claude Opus 5.6 and 22 of 22 with Claude Sonnet 5.6. Score on the last 12 jobs: +0.7 to +0.9 of 10. No difference on 20 ordinary questions, same cost.
- Tried and thrown away: a rule for product and price cards. The models already do this well without it.

## 1.4.1

- A joint check with the other skills lists every fault once again. The shorter text of 1.4.0 had lost these words, and a new check now holds them.

## 1.4.0

- A table on a phone starts with the job done there: one job on a list (pack, deliver, approve) gets its own view with one button that finishes it.
- Native apps: how long and how large daily motion may be, when `.transition` in SwiftUI does nothing, and which version each kind of screen transition needs.
- Forms: consent to marketing stands apart from the terms and says who writes, what, how often and how to stop.
- `SKILL.md` is 7% shorter (10,748 to 9,997 bytes). For a question the agent opens the topic of the fault and a second one that fits, three at most.
- Tested blind against 1.3.1. Hard questions (20 with Claude Opus 5.6, 50 with Claude Sonnet 5.6): no measurable difference. Ten new screens: 8.0 against 7.9 of 10 with Opus (second judge 8.1 against 7.8), 7.6 against 7.7 with Sonnet, which is inside the noise. A screen with Opus took 14% less time; the cost stayed about the same.

## 1.3.1

- Names the new sister skill Vibe Marketing and says what it does.
- A button that waits keeps its size. A spinner that adds to or replaces the label moves the next button, so a second click can hit "Cancel".

## 1.3.0

- New script `interrupt.mjs`: opens and closes menus, dialogs and accordions like a person who changes their mind halfway, and measures every frame. It finds panels that jump, clicks that are ignored, and layers that still block the page while they close. The idea comes from the skill `interrupt-ui` by Emil Kowalski.

## 1.2.2

- Names the new sister skill Vibe Researcher and says what it does.

## 1.2.1

- `look.mjs` no longer lists slider dots, story pictures and logos of other sites as icons without names.

## 1.2.0

- New topic file `second-look`: after the first draft of a screen the agent goes once through a dozen habits that make it look generated, each with the limit where the rule stops. Examples: the same chip on every row, a greeting as a title, tiles that count the list below them, a row with only a small "View", a tiny close button, seven icons without names, a total far from its button, a dialog that opens a dialog, a loading form shorter than the result.
- `look.mjs` lists six of these habits under "Look again". They are not faults and do not change the exit code.
- Buttons get about twice as much space at the sides as at top and bottom. Labels stand closer to their own field.
- Tested on 10 new screens: 80% to 95% of the points with Claude Opus 5.6, 76% to 86% with Claude Sonnet 5.6. The README has the details and what is not solved.

## 1.1.3

- Screens are built for a million users and twenty years: tried with 3 entries and with 300,000, with long names, five roles and longer languages. Search and pages come from the server, and the place of the main action, its word and the address stay.

## 1.1.2

- Names all four sister skills, says what each of them decides, and in which order they work on one job. Asked to check everything, it starts each one that fits and gives one list.
- For a page that people find through search, the brief of Vibe SEO comes first. Labels and errors follow the names and forbidden words in `VOICE.md`.
- The README shows how the skills work together. A check on every change finds a missing or wrong reference.

## 1.1.1

- Says where this skill ends and Vibe SEO begins. The rules on bots, languages and structured data moved there.

## 1.1.0

- New topic files: `ai-chat` (scroll position while text streams, stop and retry, message box), `editor` (rich text, photo grids, box selection, resizable panels) and `stack-native` (Expo, React Native, SwiftUI, Compose, Flutter).
- New in the older files: skip link, range selection in tables, relative times, focus on load on phones, swipe back beside a scrolling list, sliders in a Base UI drawer.
- Says where this skill ends and Vibe Security and Vibe Copywriting begin.

## 1.0.1

- Says where this skill ends and Vibe Performance begins, so that one job starts one skill.

## 1.0.0

- One short map and 21 topic files. Each rule has one home, and a check keeps it that way.
- Audit and improve as separate modes. An audit changes no files.
- `look.mjs` opens the real page and measures overflow, contrast, focus, targets, layout shift, reduced motion and forced colors.
- `scan.mjs`, `contrast.mjs` and `measure.mjs` cover source code, color pairs and reference sites.
- Works with React, Next.js, Vue, Svelte, Astro, server-rendered templates and native apps.
