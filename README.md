# Vibe UI

A skill that helps AI coding agents design, review and improve user interfaces: app screens, dashboards, forms, landing pages, phone layouts, motion and interface text.

The agent gets a short map, 25 topic files with the details that are easy to get wrong, and scripts that open the real page and measure it. It works in Claude Code, Codex and other agents that read the [Agent Skills](https://agentskills.io) format, with any web stack and with native apps.

## Install

**The easy way.** Paste this into your AI agent (Claude Code, Codex, Cursor or another one that can run commands):

```text
Install the skill from https://github.com/imrishabhchauhan/vibe-ui for all my projects.
Then tell me in three lines how to use it.
```

**With one command.** `-g` means all your projects. Leave it out to install in the current project only.

```bash
npx skills add imrishabhchauhan/vibe-ui -g
```

**As a Claude Code plugin.**

```bash
claude plugin install vibe-ui --marketplace imrishabhchauhan/vibe-ui
```

**In the Claude app, without a terminal.** Download `vibe-ui.zip` from the [latest release](https://github.com/imrishabhchauhan/vibe-ui/releases/latest). In Claude, open Plugins, then Add, then Upload skill (or Upload plugin), and choose the file.

**The whole family with one command.** See [Vibe Skills](https://github.com/imrishabhchauhan/vibe-skills).

Start a new session after the install. The scripts need Node 22 or later and an installed Chrome, Edge or Chromium. They install nothing. Without them the agent still has all the topic files.

<details>
<summary>Update, remove, and notes for agents</summary>

|                    | Update                                 | Remove                                    |
| ------------------ | -------------------------------------- | ----------------------------------------- |
| `npx skills`       | `npx skills update vibe-ui -g`         | `npx skills remove vibe-ui -g`            |
| Claude Code plugin | `claude plugin update vibe-ui@vibe-ui` | `claude plugin uninstall vibe-ui@vibe-ui` |
| Claude app         | Upload the new zip                     | Remove it in Plugins                      |

If you are an agent that installs this for a user, run `npx -y skills add imrishabhchauhan/vibe-ui -g -y`. It asks no questions. Then check that `SKILL.md` is in the folder that the command prints, and tell the user to start a new session.

</details>

## Use

Ask in your own words. The skill starts when the work has something that people will see.

| You say                                 | The agent does                                                                                      |
| --------------------------------------- | --------------------------------------------------------------------------------------------------- |
| "What is wrong with this pricing page?" | Looks at the real page and lists the faults, worst first. It changes no files                       |
| "Clean up the orders table on phones."  | Fixes what was asked and shows the result                                                           |
| "Add a page to invite team members."    | Builds it from the parts your product already has, with its empty, slow and failed states           |
| "Build me a platform to share tools."   | Writes a short brief with questions and waits for your yes. Then one finished screen, then the rest |

To call it by name, type `/vibe-ui` in Claude Code or `$vibe-ui` in Codex. Do this with small models: they often do not start a skill by themselves.

## The family

Each skill has one job. It says where that job ends and which skill goes on. A job with several sides starts several of them. Each one also works alone.

| You say                                                                                          | Skill                                                                    |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| "The menu stutters when it opens." "The home page looks dated." "Name this button."              | Vibe UI                                                                  |
| "The page takes 6 seconds to open." "Typing lags with 5,000 rows." "Our bill doubled."           | [Vibe Performance](https://github.com/imrishabhchauhan/vibe-performance) |
| "Can other customers open this?" "Our key leaked." "Add coupon codes."                           | [Vibe Security](https://github.com/imrishabhchauhan/vibe-security)       |
| "Write the sales page." "Shorten this email." "This sounds like AI."                             | [Vibe Copywriting](https://github.com/imrishabhchauhan/vibe-copywriting) |
| "Why are we not on Google?" "We change our domain." "ChatGPT never names us."                    | [Vibe SEO](https://github.com/imrishabhchauhan/vibe-seo)                 |
| "What do people say about this tool?" "Read this post with all its comments."                    | [Vibe Researcher](https://github.com/imrishabhchauhan/vibe-researcher)   |
| "Plan my posts for this month." "People say it is too expensive." "What works in these numbers?" | [Vibe Marketing](https://github.com/imrishabhchauhan/vibe-marketing)     |

All seven with one command: [Vibe Skills](https://github.com/imrishabhchauhan/vibe-skills).

**How Vibe UI works with the others:**

- **A public page:** Vibe SEO says first what people search and what the page must answer. Vibe Copywriting writes the sentences. Vibe UI decides the order, the look, the pictures and the form.
- **Words on the screen,** such as buttons and errors, belong to Vibe UI. They follow the names, the spelling and the forbidden words in your voice file for Vibe Copywriting, if you have one.
- **Sign-in, uploads, payments:** Vibe Security decides what is allowed and what a message may reveal. Vibe UI decides how the screen looks and reads.
- **Something is slow:** a page that loads slowly belongs to Vibe Performance. A menu that stutters stays here.
- **A full check** with several of them gives one list: each fault once, the worst first.

## Scripts

They also work without an agent. Run any of them with `--help`.

| Script                                    | What it does                                                                                                                                                                                                                                                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `look.mjs`                                | Opens a page at phone and laptop size, takes pictures, and checks overflow, contrast, tap targets, keyboard focus, layout shift, reduced motion, forced colors and console errors. Lists habits of a first draft apart from the faults: the same chip on every row, colored edges, tiny close buttons, rows of bare icons |
| `interrupt.mjs`                           | Opens and closes menus, dialogs and accordions, changes its mind halfway, and finds jumps, ignored clicks and layers that block the page while they close                                                                                                                                                                 |
| `scan.mjs`                                | Finds source patterns that break later, in most web stacks                                                                                                                                                                                                                                                                |
| `contrast.mjs`                            | Checks one color pair and suggests the nearest one that passes                                                                                                                                                                                                                                                            |
| `measure.mjs`                             | Lists the type, colors and spacing that a page really uses                                                                                                                                                                                                                                                                |
| `lottie-inspect.mjs`, `lottie-render.mjs` | Check and draw Lottie files                                                                                                                                                                                                                                                                                               |

```
$ node look.mjs pricing.html

overflow (1): page is wider than the screen. Needs: no sideways scroll from 320 to 1920px. See layout.
  320-722  section.plan:nth-of-type(2) "Team $24 a month Start with Team"  404px too wide at 320

contrast (1): text is hard to read. Needs: 4.5, or 3 for text of 24px, or 18.67px bold. See color.
  1440, 390  p.note "Billed yearly. Cancel any time."  2.50 (needs 4.5)  #9aa5b1 on #ffffff, 14px/400

focus (1): keyboard focus cannot be seen. Needs: a visible change on focus. See accessibility.
  1440  button.close  nothing changes on focus

Not checked: hover, menus, dialogs and anything behind a click; other states and data; a real phone;
how it sounds in a screen reader; if it looks good.
```

The report of `look.mjs` says what was not checked. The scripts find faults; the agent still has to look at the pictures and judge.

## What it covers

Reviews, a second look at every draft, taste and direction, layout, type, color, surfaces, motion, gestures, product demos, phones, states, forms, overlays, app screens, data and charts, sign-up and payment flows, accessibility, words, landing pages, AI chat, text editors and galleries, phone apps, and notes for React, Next.js, Tailwind, Vue, Svelte, Astro, server templates, Expo, SwiftUI, Compose and Flutter.

An agent opens one to three of these files for a normal job, not all of them. For a screen it opens one more after the first draft: `second-look`, a list of a dozen habits that make a screen look generated, each with its limit.

## Your own taste

Rules in your project always win. The agent reads your agent instructions file and `DESIGN.md`. For your taste in all your projects, write `~/.vibe-ui/TASTE.md`: colors you never want, button shapes, the tone of texts. Your rules come before the defaults of the skill.

## Does it help?

We measured it on 23 December 2026 with 168 short work requests, eight for each topic file. Each one tests one rule and does not hint at it.

| Right answers    | Without | With the topic file |
| ---------------- | ------- | ------------------- |
| Claude Opus 5.6  | 92%     | 99.7%               |
| Claude Haiku 5.5 | 65%     | 97%                 |

We also gave Opus 46 of these requests with the skill installed and never named: 22 that it had missed at least once and 24 that it had passed. It went from 74% to 92%.

For version 1.1 we added 17 requests on 24 December 2026: a chat screen, a photo gallery, an editor, a phone form, a table and others. All points right in every run: Haiku 1 of 17 without the topic file and 13 with it. Opus had missed five of them, and got all five with it.

For version 1.2 we tested whole screens on 24 December 2026: 10 open requests such as "build the page for our calibration certificates", none of them seen while we wrote the text. Another model wrote five points for each. A judge saw the pictures, measurements and code, and did not know which version it judged.

| Points reached on 10 new screens | Without | Version 1.1 | Version 1.2 |
| -------------------------------- | ------- | ----------- | ----------- |
| Claude Opus 5.6, 2 runs          | 83%     | 80%         | 95%         |
| Claude Sonnet 5.6, 1 run         | -       | 76%         | 86%         |

Version 1.1 did not help on these points at all; that is why `second-look` exists. A strong model already avoids nested dialogs, colored edges and slogans when it builds. It still puts a chip on every row, makes rows without a real link and keeps close buttons tiny. After this test we added one line on the height of a loading form: on the three screens that load data, Sonnet went from 76% to 96% (3 runs each). Facts that nobody gave ("each request covers one type of part") are not solved: 7 in 20 screens with the skill, 6 without.

Limits of these tests:

- A model wrote the requests from the rules of the skill, and a model judged the answers. For the screens a second model judged 200 of the same points; both agreed on 193.
- In nine whole tasks, one run each, Opus did about as well without the skill in eight. The ninth was "build me a platform": with the skill the agent wrote a brief and asked first ($0.13), without it the agent built at once ($2.75).
- Small models often do not start a skill by themselves. On the 32 hardest requests for this skill and [Vibe Performance](https://github.com/imrishabhchauhan/vibe-performance), Haiku got 23% alone, 39% with the skills installed and 67% when we called them by name.

You can run the public cases in [`evals`](evals) yourself.

## Contributing

Issues and pull requests are welcome. Each fact lives in one file and has a source or a test in [`docs/sources`](docs/sources). A new line must say something that a strong model gets wrong without it.

```bash
npm install
npm run check   # structure, sizes, one home per topic
npm test        # opens real pages, needs Chrome, Edge or Chromium
```

## Credits

Some rules come from the open skills of [Emil Kowalski](https://github.com/emilkowalski/skills), [Jakub Krehel](https://github.com/jakubkrehel/skills) and [Julien Thibeaut](https://github.com/ibelick/skills), used under the MIT License. The habit of proving a claim before you write it down owes much to the writing of [Lauren Tan](https://github.com/poteto).

## License

[MIT](LICENSE) © Rishabh Chauhan. The skill folder has its own [license file](skills/vibe-ui/LICENSE.txt) with the notices of the authors above.
