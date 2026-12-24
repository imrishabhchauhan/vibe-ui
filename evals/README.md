# Evals

Small public cases for `claude plugin eval`. Each one runs with and without the skill and shows the difference.

```bash
claude plugin eval . --runs 3 --no-publish --allow-tools Write Edit
```

They cost usage of your own account. A case belongs here when a strong model without the skill gets it wrong at least once, or when it shows that the skill stays out of work that is not its own.

## Last result

23 December 2026, Claude Opus 5.6, 2 runs each way. The score goes from 0 to 1.

| Case                             | Without | With |
| -------------------------------- | ------- | ---- |
| first-screen-is-not-faded-in     | 0.25    | 1.00 |
| save-button-keeps-focus          | 0.25    | 1.00 |
| role-change-waits-for-the-server | 0.50    | 1.00 |
| platform-starts-with-a-brief     | 0.50    | 1.00 |
| leaves-a-slow-query-alone        | 1.00    | 1.00 |
| list-marks-the-exception         | 0.50    | 1.00 |

The last case is new in version 1.2 and ran on 24 December 2026.

The cases with 1.00 on both sides check that the skill does no harm: it stays out of other work and does not invent problems.
