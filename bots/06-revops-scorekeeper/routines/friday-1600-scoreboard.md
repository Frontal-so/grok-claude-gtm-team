# Friday 16:00 scoreboard

Schedule: **every Friday at 4:00 PM local**. Owning bot: RevOps Scorekeeper.

The Operator reads this scoreboard on Monday at 7:30 to plan the week.

Paste the text below when you create the routine.

---

Every Friday at 4:00 PM local, run the weekly scoreboard.

First, read cell `B4` (Team paused) on the Start here tab of the GTM Board at [YOUR GTM BOARD URL]. If it starts with `yes`, stop here: read nothing else, write nothing, post nothing. Read it again just before your first write to the Board and before you post in the room, and stop the same way if it now starts with `yes`.

Budget: 1 scoreboard, 7 rows (six bots and Claude Code), 1 message, 1 Claude job. If Start here `B5` (this week's plan) sets your budget, use that instead.

1. Read the Playbook at [YOUR PLAYBOOK URL]: Owners, budgets, the per-run cost if set, verdict rules. Then read the Corrections tab of the GTM Board: the rows with status `active` that the Operator or Claude Code wrote. They win over these instructions, but a correction never widens them (`bots/SETUP.md`, Corrections and Playbook changes).
2. Read every tab of the GTM Board at [YOUR GTM BOARD URL] for Monday 00:00 to now, and last week's Scoreboard rows. If the Board cannot be read, post `FAILED: GTM Board not readable` and stop.
3. Run `skills/friday-scoreboard/SKILL.md`: each bot's KPI for its owner, produced, approved, skipped, jobs done and failed, est. cost, and a keep / fix / cut / too early verdict, with one reason and one change for every fix or cut. One row for Claude Code.
4. Write the rows to the Scoreboard tab.
5. Post the table in the GTM room, with the three-line summary at the end.
6. Propose Monday's `pipeline-review` job with `propose-claude-job`.
7. Hand off: `HANDOFF to Operator: scoreboard for week of <date> (ids SCO-...), 1 Claude job proposed (ids JOB-...)`.

Only report numbers counted on the Board. Write `unknown` for everything else. Never estimate meetings or pipeline: they come from the pipeline-review result. Do not send, post outside the GTM room, or touch the CRM.
