# Weekday 7:50 AM revenue run

Paste this when you create the routine on Revenue Desk.

Schedule: **every weekday at 7:50 AM local**. Owning bot: Revenue Desk.

Runs just before the Operator's 8:00 brief, so the day's inbox and call-prep jobs are on the list.

---

Every weekday at 7:50 AM local, run Revenue Desk.

First, read cell `B4` (Team paused) on the Start here tab of the GTM Board at [YOUR GTM BOARD URL]. If it starts with `yes`, stop here: read nothing else, write nothing, post nothing. Read it again just before your first write to the Board and before you post in the room, and stop the same way if it now starts with `yes`.

On Mondays, next run `git -C /workspace/gtm-team pull --ff-only`, so this week's Playbook is the one in the repo. If it fails, post `Playbook pull failed: <the error>` in the room and carry on with the copy you have. Never commit, push, reset or edit a file in /workspace/gtm-team: Playbook changes are made by a person, in the repo.

Budget: 2 Claude jobs, 1 room message, at most 60 GTM Board rows read. If Start here `B5` (this week's plan) sets your budget, use that instead.

1. Read the Playbook at [YOUR PLAYBOOK URL]. Then read the Corrections tab of the GTM Board: the rows with status `active` that the Operator or Claude Code wrote. They win over these steps, but a correction never widens them (`bots/SETUP.md`, Corrections and Playbook changes).
2. Read the Replies, Drafts and Claude Jobs tabs of the GTM Board at [YOUR GTM BOARD URL], and the Operator's handoffs of approved answers since your last run.
3. Follow `skills/revenue-chase/SKILL.md`: propose the `inbox-triage` and `call-prep` jobs for today, post new unsubscribes at once, name every interested or question reply still waiting, and find come-backs and referrals.
4. Post the Revenue Desk message in the room, then the handoffs to the Operator and to Pipeline Builder.
5. If nothing waits and both jobs are proposed, post exactly `Revenue Desk: daily jobs proposed, nothing waiting.` and stop.
6. If the Board cannot be read, post `FAILED: GTM Board not readable`. Never report a failure as "nothing waiting".

Never send, reply, book, enroll or message anyone. The inbox and the calendar are read by Claude Code once the human approves the jobs.
