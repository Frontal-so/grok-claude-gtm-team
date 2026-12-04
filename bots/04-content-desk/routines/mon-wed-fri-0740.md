# 7:40 AM post ideas, three days a week

Paste this when you create the routine on Content Desk.

Schedule: **Monday, Wednesday and Friday at 7:40 AM local**. Owning bot: Content Desk.

Proposes one `post-draft` job a run, with three ideas, for the Operator's 8:00 list. Topics Market Scout logged on the Signals tab are fair game.

---

Every Monday, Wednesday and Friday at 7:40 AM local, run Content Desk.

First, read cell `B4` (Team paused) on the Start here tab of the GTM Board at [YOUR GTM BOARD URL]. If it starts with `yes`, stop here: read nothing else, write nothing, post nothing. Read it again just before your first write to the Board and before you post in the room, and stop the same way if it now starts with `yes`.

On Mondays, next run `git -C /workspace/gtm-team pull --ff-only`, so this week's Playbook is the one in the repo. If it fails, post `Playbook pull failed: <the error>` in the room and carry on with the copy you have. Never commit, push, reset or edit a file in /workspace/gtm-team: Playbook changes are made by a person, in the repo.

Budget for this run: at most 12 X searches, at most 5 topics taken to the idea stage, 1 Claude job with up to 3 ideas, at most 15 minutes. If Start here `B5` (this week's plan) sets your budget, use that instead.

1. Read the Playbook at [YOUR PLAYBOOK URL]: ICP, offer, voice notes, proof, topics to avoid. Then read the Corrections tab of the GTM Board: the rows with status `active` that the Operator or Claude Code wrote. They win over these steps, but a correction never widens them (`bots/SETUP.md`, Corrections and Playbook changes).
2. Run `skills/x-trend-scan/SKILL.md`: X search, last 7 days, using [YOUR CATEGORY WORDS], [YOUR PAINS] and [YOUR COMPETITORS], excluding [YOUR EXCLUDE HANDLES]. Also read this week's rows on the Signals tab of the GTM Board at [YOUR GTM BOARD URL], the LinkedIn rows (`li-*`) included: they are what buyers asked and said on LinkedIn. Do not use memory as a source.
3. Drop any idea drafted in the last 14 days (check the Drafts tab, channel `post`).
4. Pick the 3 best ideas. Mix platforms when the ideas allow it (for example 2 LinkedIn, 1 X).
5. Propose one `post-draft` job with `propose-claude-job`:
   - `input_ids`: the Signals ids the ideas use, if any
   - `source_link`: the source posts for all three ideas
   - `brief`: per idea, one line: the topic in buyer words, the angle tied to a Playbook section, and the platform. Example: `1. "Customers sign, then go quiet before onboarding": the first-call plan from the Playbook's offer section. LinkedIn.`
   - `due`: today
6. Post in the room:
   `HANDOFF to Operator: 1 Claude job proposed (ids JOB-...)`
   Then one line: `x-trend-scan: <n> searches, <n> topics, 3 ideas proposed.`
7. If the scan saw buyers asking for help, post: `HANDOFF to Market Scout: <n> possible hand-raisers seen in the trend scan (links ...)`. Do not contact them.
8. If nothing new and worth writing survived, post exactly `Content Desk: no new post ideas since the last run.` and stop.
9. If X search or the Sheet failed, post `Content Desk: run failed at <step>: <error>`. Never report a failure as "no new post ideas".

Never post, schedule, reply, like, repost, follow or DM. Ideas only. Claude Code writes once the human approves, and a human posts.
