# Weekday 7:20 AM pipeline jobs

Paste this when you create the routine on Pipeline Builder.

Schedule: **every weekday at 7:20 AM local**. Owning bot: Pipeline Builder.

Runs after Market Scout (7:00 AM), so the research is planned from this morning's signals, and before the Operator's 8:00 brief, so the jobs are on today's list.

---

Every weekday at 7:20 AM local, run Pipeline Builder.

First, read cell `B4` (Team paused) on the Start here tab of the GTM Board at [YOUR GTM BOARD URL]. If it starts with `yes`, stop here: read nothing else, write nothing, post nothing. Read it again just before your first write to the Board and before you post in the room, and stop the same way if it now starts with `yes`.

On Mondays, next run `git -C /workspace/gtm-team pull --ff-only`, so this week's Playbook is the one in the repo. If it fails, post `Playbook pull failed: <the error>` in the room and carry on with the copy you have. Never commit, push, reset or edit a file in /workspace/gtm-team: Playbook changes are made by a person, in the repo.

Budget: at most 1 account-research job (up to 10 accounts) and 1 outbound-sequence job (up to 10 contacts), unless this week's plan says otherwise. At most 80 GTM Board rows read. If Start here `B5` (this week's plan) sets your budget, use that instead.

1. Read the Playbook at [YOUR PLAYBOOK URL]: ICP and the Never prospect list. Read this week's plays and budgets in Start here `B5`. Then read the Corrections tab of the GTM Board: the rows with status `active` that the Operator or Claude Code wrote. They win over these steps, but a correction never widens them (`bots/SETUP.md`, Corrections and Playbook changes).
2. Read the GTM Board at [YOUR GTM BOARD URL]: new Hot and Warm Signals, Contacts `ready` or `catch-all` and not yet in a sequence job, your open Claude jobs, and the replies Revenue Desk handed over. If Market Scout's handoff is not in the room yet, read the Signals tab anyway: rows with status `new` are the work.
3. Follow `skills/pipeline-jobs/SKILL.md`: give back the signals and contacts of your skipped and expired jobs first, then one research job, one sequence job, chained when a Hot signal is in the research.
4. Write each job with `propose-claude-job`. Set the signals in the research job to `listed` and the contacts in the sequence job to `handed_off`.
5. Post the short summary in the room, then `HANDOFF to Operator: <n> Claude jobs proposed (ids JOB-...)`.
6. If there is nothing to research and nothing to sequence, post exactly `Pipeline Builder: nothing new to research or sequence.` and stop.
7. If the Board cannot be read, post `FAILED: GTM Board not readable`. Never report a failure as "nothing new".

Never send, enroll, connect, message or look up an email. Never mark a job approved. Claude Code does the research and the writing once the human approves.
