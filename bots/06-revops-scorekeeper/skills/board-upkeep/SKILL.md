---
name: board-upkeep
description: Find everything stuck on the GTM Board (items waiting for a decision past their time, approved drafts not marked sent, Claude jobs approved and not run, runs left halfway, failures nobody answered, rows missing their source) and post each with the one answer that unsticks it. Use on weekdays at 18:00, or when the human asks "what's stuck", "is the board clean" or "what did we forget". Changes nothing on the Board.
---

# Board upkeep

A team of bots fails quietly: a draft nobody approved, an approved one nobody sent, a job nobody started. Every evening you find those items and name them, each with the answer that moves it.

Connector: Google Sheets (the GTM Board). If it cannot be read, post `FAILED: GTM Board not readable` and stop. Never report a failed read as a clean board.

## 1. What counts as stuck

"Weekdays" skips Saturday and Sunday. Ages count from when a row was written (`timestamp`), except where a line below says `decided_at` or `approved_at` (when the human answered).

| Tab | Stuck when | The answer that unsticks it |
|---|---|---|
| Drafts, Replies | `needs approval`, written 2 weekdays ago or more | the Operator's list; `approve`, `edit` or `skip` |
| Drafts, Replies | `approved` or `edited`, decided (`decided_at`) 3 weekdays ago or more, and not `sent_by_human` | `sent <id>` to the Operator if it went out, or `skip <id>` if it never will |
| Claude Jobs | `approved`, no Runs row, and the Playbook's run-by time on the day of `approved_at` has passed | open Claude Code and say `run approved jobs` |
| Claude Jobs | `running` for more than a day | the run stopped halfway; Claude Code marks it `failed` at its next start |
| Claude Jobs | `failed` or `needs input`, unanswered for 1 weekday or more | `retry F<n>`, `edit F<n>: ...` or `skip F<n>` on the Operator's list |
| any tab | a row with no `id` or no `source_link` | tell the bot that wrote it (the `bot` column) |
| Signals | two rows on the same account and key within 30 days | tell Market Scout which ids |

Count each stuck item once, under its first matching line. The total is the KPI value for the day.

## 2. Post

```
BOARD UPKEEP, <date>: 5 stuck

Waiting for your decision:
- DRF-20261201-04, DRF-20261201-05: written Mon, still need a decision. On tomorrow's list.
Approved, not marked sent:
- DRF-20261128-02 (written Fri): did it go out? "sent DRF-20261128-02", or "skip DRF-20261128-02".
Claude jobs:
- JOB-20261203-01 approved this morning, not run: open Claude Code and say "run approved jobs".
- JOB-20261202-06 running since yesterday: stopped halfway, Claude Code will mark it failed at its next start.
Rows to fix:
- SIG-20261203-09: no source_link (Market Scout)
```

The ids above only show the layout.

If nothing is stuck and the Board was read: `RevOps Scorekeeper: nothing stuck on the Board.`

## Rules

- Change nothing. You name; the Operator records answers; Claude Code records results.
- An item the human skipped is not stuck.
- Never guess whether a draft went out. Ask.
