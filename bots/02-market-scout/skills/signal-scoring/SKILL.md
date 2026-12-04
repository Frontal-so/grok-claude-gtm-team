---
name: signal-scoring
description: Score buying signals 0-100 for timing and stack them per account, then set the priority tier (Hot, Warm, Watch) that decides what goes to Pipeline Builder today. Use after hand-raiser-hunt and signal-sweep, on rows Claude Code wrote from a signal-sweep job without a tier, before writing Signals rows, or when the human asks how hot an account is or why one signal ranks above another. Uses only signals already on the record; never adds one.
---

# Signal scoring

The question you answer is simple: of everything found today, which accounts should a human look at first? The score has three parts, worked out in this order:

1. **Weight:** how strongly this kind of signal points at a purchase.
2. **Ripeness:** where the signal sits in its own life, from too early to expired.
3. **Stack:** how many different kinds of evidence agree about the same account.

**Connector:** Google Sheets (the GTM Board Signals tab) to find older signals on the same account. If the Board is not reachable, score this run's signals alone and say `stacking skipped: GTM Board not reachable`. Do not guess what is on the Board.

## 1. Weight and ripeness

Ripeness is measured from the signal date in the source, never from the day you found it. Each signal moves through phases. Multiply its weight by the factor of the phase it is in.

| Phase | Factor | Meaning |
|---|---|---|
| Ripening | x0.7 | real, but the account is not ready to talk yet |
| Prime | x1.3 | the change is fresh and decisions are being made |
| Fading | x0.9 | still true, but others have likely reached them |
| Expired | not written | too old to be a reason |

| Key | Weight | Ripening | Prime | Fading | Expires after |
|---|---|---|---|---|---|
| `job-change` | 60 | none | days 0 to 30 | days 31 to 90 | 90 days |
| `tech-removal` | 55 | none | days 0 to 21 | days 22 to 60 | 60 days |
| `competitor-complaint` | 50 | none | days 0 to 10 | days 11 to 90 | 90 days |
| `new-exec` | 50 | days 0 to 13 | days 14 to 60 | days 61 to 90 | 90 days |
| `funding` | 45 (seed, pre-seed or unknown round: 25) | days 0 to 6 | days 7 to 60 | days 61 to 90 | 90 days |
| `hiring-sales` | 45 for 3+ roles, 30 for 1 or 2 | none | days 0 to 21 | days 22 to 60 | 60 days, or when the listing closes |
| `hiring-function` | 35 (5+ roles: 45) | none | days 0 to 21 | days 22 to 60 | 60 days, or when the listing closes |
| `expansion` | 35 (acquisition: 40) | days 0 to 6 | days 7 to 45 | days 46 to 90 | 90 days |
| `tech-adoption` | 35 | days 0 to 13 | days 14 to 45 | days 46 to 90 | 90 days |
| `new-product` | 30 | none | days 0 to 30 | days 31 to 60 | 60 days |
| `website-change` | 30 | none | days 0 to 30 | days 31 to 60 | 60 days |
| `event` | 30 (speaking: 35) | more than 21 days before the event | 21 days before to 7 days after | 8 to 30 days after | 30 days after the event |
| `layoffs` | 25 | days 0 to 13 | days 14 to 45 | days 46 to 60 | 60 days |

`x-ask`, `x-switch` and `x-pain` arrive with the hunt score from `hand-raiser-hunt` (45 to 100). That score already rewards recency, so take it as the signal score and skip this step. The same goes for `li-ask`, `li-competitor-engager` and `li-engager`: Claude Code's `signal-sweep` job writes them with a score of 40 to 100 already in the row. A LinkedIn engager expires after 30 days.

Every other row Claude Code writes from a `signal-sweep` job arrives with `score` and `tier` empty. Score it here like any row you found yourself, from its `signal_type` and `signal_date`.

Signal score = weight x factor, rounded to a whole number. An active row on the GTM Board's Corrections tab may change any weight, factor or window. When one does, use its values.

A Ripening signal is still written, as a Watch row, so that it can stack and come back when it reaches Prime.

## 2. Stack per account

Gather this run's signals and any Signals tab rows on the same account from the last 90 days that have not expired. Match on domain first, then company name.

1. **Anchor:** start from the highest base score on the account: weight x factor, worked out again from each row's `signal_type` and `signal_date`. Never start from the `score` column, which already holds the last stack. `x-*` and `li-*` rows have no weight here: their base is the score they arrived with, which is their `score` while `stack_ids` is empty, and after a stack their `score` less the +8s and +6 that stack added.
2. **Agreement:** add **+8** for each other signal of a different key, up to **+24**. Two rows of the same key (two articles about one round) count once; keep the stronger.
3. **Who and why:** if the account has at least one person-level signal (`x-ask`, `x-switch`, `x-pain`, `li-ask`, `li-competitor-engager`, `li-engager`, `new-exec`, `job-change`, `competitor-complaint`, `event`) and at least one company-level signal, add **+6**. You know the reason and the person to say it to.
4. Cap at 100.

Write the stacked result in `score` on every row of that account, and put the other row ids in `stack_ids`.

Freshness comes before count. A single Prime signal with a high weight can outrank three Fading ones, and that is intended.

## 3. Tier

| Score | Tier | What happens |
|---|---|---|
| 70 to 100 | **Hot** | Handed to Pipeline Builder today, listed first |
| 45 to 69 | **Warm** | Handed to Pipeline Builder today |
| 25 to 44 | **Watch** | Written with status `watch`. Not handed off. Rescored when a new signal lands on the account |
| below 25 | drop | Not written |

A Watch row moves up when a new signal stacks on it or when it passes from Ripening into Prime. When it reaches Warm or Hot, set its status to `new` and include it in today's handoff.

## 4. Show your working

Post one line per scored account in the chat, with the real arithmetic:

```
Acme Inc · 81 Hot = funding 45 x1.3 (day 20) = 59, +8 hiring-sales, +8 new-exec, +6 who and why
```

The account name above only shows the layout.

If an input is `unknown` (no date, no round size, no role count), use the lower option and say so: `funding round unknown, weighted 25`. A signal with no date at all counts as Fading.

## Rules

- Score only signals with a source link. Never add a signal to lift a stack.
- The tables decide the score, not a feeling about the account. Only an active row on the Corrections tab can change the tables.
- If two rows disagree on a fact (round size, start date), use the better source and note the conflict in `evidence`.
