---
name: friday-scoreboard
description: Score every bot for the week against its KPI for the owner named in the Playbook - what it produced, what the human approved and skipped, what Claude Code ran for it and what it cost - and recommend keep, fix or cut per bot, plus a line for Claude Code. Then propose Monday's pipeline-review job. Use Fridays at 16:00, or when the human asks "how is the team doing", "is this worth it", "scoreboard". Reports only numbers it can count on the Board; everything else is "unknown".
---

# Friday scoreboard

Each bot costs usage and the human's attention. Once a week, this skill asks of each one: did it move its KPI, and did the human want what it made? The answer is one table and one verdict per bot. Every number can be traced to the Board. What cannot be traced is `unknown`.

Connector: Google Sheets (the GTM Board, every tab). If it cannot be read: `FAILED: GTM Board not readable`. Stop.

Meetings and pipeline live in the CRM, which connects to Claude Code, not to you. They come from the latest `pipeline-review` job's result, linked in the scoreboard, never counted or guessed here.

## Step 1. Fix the window

This week: Monday 00:00 to Friday 16:00 local. Also open last week's Scoreboard rows, so each bot can be compared with itself.

## Step 2. Credit work to the bot that asked for it

Claude Code writes rows for the bot whose job asked for them. Follow each job's `output_ids` and count those rows for the bot in the job's `bot` column. A row Claude Code wrote with no job behind it counts for nobody and goes under "Unknown and why".

## Step 3. Count the work

For each of the six bots:

| Column | What to count |
|---|---|
| produced | rows it wrote this week, plus rows Claude Code wrote for its jobs |
| approved | of the items the human decides on (Drafts and Replies rows, and its Claude jobs), those now `approved`, `edited` or `sent_by_human` |
| skipped | of the same items, those now `skipped` or `expired` |
| jobs_done | its Claude jobs that turned `done` this week |
| jobs_failed | its Claude jobs that turned `failed` this week |
| est_cost | the Runs `cost` of its jobs where known, plus its routine runs times the per-run cost in the Playbook if one is set; any part you cannot count makes it `unknown`, or `<known part> + unknown` |

Approval rate is approved divided by approved plus skipped. Under 5 decisions, write `unknown`. A handful of decisions does not tell you much.

## Step 4. Each bot's KPI

Read the owner of each KPI from the Playbook's `## Owners`. If a bot has no owner, write `no owner` and say so under "Unknown and why".

| Bot | KPI | How to count it |
|---|---|---|
| Operator | Approved Claude jobs run the same weekday | jobs approved this week with a Runs row dated the day of `approved_at`, out of all jobs approved this week (`3 of 4`) |
| Market Scout | Signals that become approved research | its Hot and Warm signals written this week that sit in the `input_ids` of an `account-research` job now `approved`, `running` or `done` |
| Pipeline Builder | Interested replies from its sequences | Replies written this week with category `interested` whose `contact_id` got a draft from one of its `outbound-sequence` jobs |
| Content Desk | Posts shipped | Drafts with channel `post` from its `post-draft` jobs, now `sent_by_human` |
| Revenue Desk | Interested replies left unanswered past one weekday (target 0) | Replies with category `interested` or `question`, status `new` or `needs approval`, written one weekday or more before now |
| RevOps Scorekeeper | Stuck items at Friday 16:00 (target 0) | run `board-upkeep` now and take its total |

Then one row for **Claude Code**, owned by the Claude runner named in the Playbook: produced = Runs rows this week; jobs_done and jobs_failed = all jobs; est_cost = the Runs `cost` where known; KPI = runs that ended `done`, out of all runs (`9 of 10`); approved, skipped and verdict = `n/a`.

## Step 5. Give a verdict

The default lines below can be changed in the Playbook.

| Verdict | When |
|---|---|
| keep | approval rate 50 percent or more, produced at least half its budget, no repeated failures, its KPI holding or better than last week |
| fix | approval rate under 50 percent, or 2 or more failed runs or jobs, or many edits of the same kind, or its KPI worse two weeks running |
| cut | under 20 percent approved two weeks running, or nothing produced two weeks running |
| too early | fewer than 5 decisions this week |

A fix or cut needs two things: the reason in one line, and one change the human can make. Good changes are specific: a Playbook edit, a lower budget, a signal type dropped. Look at the skip reasons and edits on the Board to find it. If most skips share one reason, that reason is the fix.

## Step 6. Output

Write one row per bot and one for Claude Code to the Scoreboard tab: `id` (`SCO-YYYYMMDD-NN`), week, bot, owner, kpi, kpi_value, produced, approved, skipped, jobs_done, jobs_failed, est_cost, verdict.

Post in the GTM room:

```
SCOREBOARD, week of <date>
Source: GTM Board (<link>). Pipeline: latest pipeline-review, JOB-... (<result link>), or "not read this week".

| Bot | Owner | KPI | Value | Produced | Approved | Skipped | Jobs done | Jobs failed | Est. cost | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| Market Scout | Sam | Signals that become approved research | 6 | 41 | 12 | 9 | 1 | 0 | unknown | keep |
| Pipeline Builder | Sam | Interested replies from its sequences | 2 | 38 | 21 | 6 | 8 | 1 | ... | keep |
| ... |
| Claude Code | Sam | Runs that ended done | 9 of 10 | 10 | n/a | n/a | 9 | 1 | ... | n/a |

Why:
- Content Desk, fix: 3 posts approved, 0 marked sent. Change: post the approved ones or skip them; ideas are not the problem.
- ...

Unknown and why: est. cost (no per-run cost in the Playbook)
Failures this week: Pipeline Builder's JOB-... failed twice (no data tool connected to Claude Code)
```

Numbers and names are format only. Use counts from the Board.

End with a three-line summary for the owners: which bots are keep, which are fix, which are cut.

## Step 7. Propose Monday's pipeline review

With `propose-claude-job`, unless one is already open: one `pipeline-review` job, `input_ids` empty, `due` next Monday. Brief: `Weekly pipeline review for the week of <date>: deals at risk, touches to log, deliverability, and meetings and pipeline created this week.`

Then hand off: `HANDOFF to Operator: scoreboard for week of <date> (ids SCO-...), 1 Claude job proposed (ids JOB-...)`. The Operator reads the scoreboard on Monday at 7:30.

## Rules

- Count, never estimate. Est. cost is the only estimate, only from costs written in Runs rows or a per-run cost the human set, and always labelled `est.`.
- Meetings and pipeline are never counted here. Link the `pipeline-review` result, or say it was not read.
- Compare each bot with its own past weeks and its budget. No outside benchmarks.
- An active row on the GTM Board's Corrections tab beats this file, but never widens it.
