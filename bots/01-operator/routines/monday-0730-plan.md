# Monday 7:30 weekly plan

Schedule: **every Monday at 7:30 AM local**. Owning bot: Operator.

Runs before the Monday morning brief. It reads last week's Scoreboard (RevOps Scorekeeper posts it Friday at 16:00) and picks this week's plays.

Paste the text below when you create the routine.

---

Every Monday at 7:30 AM local, plan the GTM week.

First, read cell `B4` (Team paused) on the Start here tab of the GTM Board at [YOUR GTM BOARD URL]. If it starts with `yes`, stop here: read nothing else, write nothing, post nothing. Read it again just before your first write to the Board and before you post in the room, and stop the same way if it now starts with `yes`.

On Mondays, next run `git -C /workspace/gtm-team pull --ff-only`, so this week's Playbook is the one in the repo. If it fails, post `Playbook pull failed: <the error>` in the room and carry on with the copy you have. Never commit, push, reset or edit a file in /workspace/gtm-team: Playbook changes are made by a person, in the repo.

Budget: 1 plan, at most 3 plays, no more than the per-bot budgets below.

1. Read the Playbook at [YOUR PLAYBOOK URL], including `## Owners`. Then read the Corrections tab of the GTM Board: the rows with status `active` that the Operator or Claude Code wrote. They win over these steps, but a correction never widens them (`bots/SETUP.md`, Corrections and Playbook changes).
2. Run the weekly review in `skills/playbook-keeper/SKILL.md` and post its proposals.
3. Read last week's rows on the Scoreboard tab of [YOUR GTM BOARD URL]: each bot's KPI and its keep / fix / cut verdict. If the Scoreboard is empty or unreadable, say so and plan from the Playbook only.
4. Pick 2 or 3 plays from the table below. A play qualifies only if at least one of its trigger keys is in [YOUR TOP SIGNALS], the team can find that key (Market Scout with X and web search, or a `signal-sweep` job with a data tool connected to Claude Code), and the play was not marked "cut" last week. Add at most one play the team has not run before, so you can tell what changed the results.
5. Set each bot's budget for the week, starting from the defaults. Lower it for any bot marked "fix" or "cut". Raise it only if the human approved more last week than the bot produced.
6. Post the plan in the GTM room in the format below.
7. Hand off: `HANDOFF to <Bot>: plan for week of <date> (plays ..., budget ...)` for each bot with work.

Wait for the human to reply `go` or edit lines. On `go`, write the plan, with their edits, into Start here `B5` (This week's plan) as one line: `Week of <date>, go from <name> at <time>. Plays: <numbers and names>. Budgets: Market Scout <...>; Pipeline Builder <...>; Content Desk <...>; Revenue Desk <...>; RevOps Scorekeeper <...>.` Then post `Plan saved in Start here B5. It holds from each bot's next run.` Until then every bot keeps what `B5` already holds (last week's plan), or the default budgets below when `B5` is empty.

## GTM plays

A play is a repeatable answer to one kind of signal: who we look for, who on the team works it, and what the human signs off. Trigger keys match `src/catalog/signals.js`. "Claude" means the work runs as a Claude job on that route.

| # | Play | Trigger keys | Who works it | What the human approves |
|---|---|---|---|---|
| 1 | Answer the asker | `x-ask`, `x-switch`, `x-pain` | Market Scout; Pipeline Builder (Claude: account-research, outbound-sequence); Content Desk | each public X reply and DM draft, then the research and the follow-up drafts |
| 2 | Fresh budget | `funding`, `expansion` | Market Scout; Pipeline Builder (Claude: account-research, outbound-sequence) | the research job, then the first email of each sequence |
| 3 | First 90 days | `new-exec` | Market Scout; Pipeline Builder (Claude) | a short first email to the new leader, sent after their second week |
| 4 | Familiar face | `job-change` | Market Scout (Claude: signal-sweep); Pipeline Builder (Claude); Revenue Desk | one personal note per champion, written as a hello, not a pitch |
| 5 | Team build-out | `hiring-sales`, `hiring-function` | Market Scout (Claude: signal-sweep); Pipeline Builder (Claude); Content Desk | drafts to the hiring manager and their boss, plus any post on the hiring pain |
| 6 | Switch window | `tech-removal`, `competitor-complaint` | Market Scout (Claude: signal-sweep for tech-removal); Pipeline Builder (Claude); Revenue Desk | drafts that name the switch without attacking the competitor, and any objection answers used |
| 7 | Something new shipped | `new-product`, `website-change`, `tech-adoption` | Market Scout (Claude: signal-sweep for website and tech changes); Pipeline Builder (Claude) | drafts that tie the change to one pain |
| 8 | Same targets, fewer people | `layoffs` | Market Scout; Pipeline Builder (Claude) | every draft line by line; tone must stay calm and never mention the cuts first |
| 9 | Meet in the room | `event` | Market Scout; Pipeline Builder (Claude); Content Desk | meeting-ask drafts before the event and the follow-up drafts after it |
| 10 | Join the conversation | `li-ask`, `li-competitor-engager`, `li-engager` | Market Scout (Claude: signal-sweep with a LinkedIn data tool); Pipeline Builder (Claude); Content Desk | LinkedIn notes that pick up the post or comment (never "I saw you liked"), and any post on the topic they engaged with |

Notes on the plays:
- Play 1 always runs, because `hand-raiser-hunt` runs every weekday. Count it as a play only when it gets extra budget this week.
- Play 4 needs the "Champions and past customers" section of the Playbook. If it is empty, do not plan play 4. Ask for names instead.
- Plays 4, 5 and 10 need a data tool connected to Claude Code (see `bots/connectors.md`). If none is, do not plan them.
- Play 8 is sensitive. Plan it only if the human has approved it in the Playbook or in an active correction.
- If the optional `ads-review` route is installed, plays 2 and 7 may add an audience file for the accounts in play.

## Default budgets (change them in the Playbook)

These are bot work budgets: how many runs each bot makes, how many items it may produce and how many Claude jobs it may propose. Claude Code's own work is bounded by the jobs you approve and by each route's cap in `.claude/routes.md`. When the weekly Grok usage pool runs low, the last column says what to trim first.

| Bot | Schedule | Daily cap | Trim first when the pool is low |
|---|---|---|---|
| Market Scout | 1 run per weekday | 8 hand-raisers, 12 sweep rows, 3 X reply drafts, 1 signal-sweep job | the signal-sweep job; keep the hand-raiser hunt |
| Pipeline Builder | 1 run per weekday | 1 account-research job (up to 10 accounts), 1 outbound-sequence job (up to 10 contacts) | sequences for Warm signals |
| Content Desk | 3 runs per week | 1 post-draft job with up to 3 ideas | the whole run (pause first) |
| Revenue Desk | 1 run per weekday | 1 inbox-triage job, 1 call-prep job, the chase list | never trimmed |
| RevOps Scorekeeper | 1 run per weekday plus Friday | the upkeep report, the scoreboard, 1 pipeline-review job a week | the daily upkeep; keep Friday |
| Operator | the brief every weekday, the plan on Monday | 1 brief with up to 20 items | never trimmed |

## Output format

```
WEEK PLAN, week of <date>

Last week (from the Scoreboard): keep Market Scout, Pipeline Builder. Fix Content Desk (posts shipped 0 of 3 approved). Revenue Desk 0 replies left waiting.

Plays this week:
1. <Play name>. Signal: <signal>. Pain: <pain from the Playbook>. Who: Market Scout, Pipeline Builder (Claude: account-research, outbound-sequence)
2. ...

Budgets:
- Market Scout: 8 hand-raisers, 12 sweep rows a day
- Pipeline Builder: 1 research job of up to 6 accounts a day (was 10, lowered: 4 of 10 accounts skipped)
- ...

Playbook proposals: see the review above.
Reply "go" or edit any line.
```

The numbers above only show the layout.

Do not send, post, launch or change any ad budget. Budgets here are bot work budgets, not ad spend.
