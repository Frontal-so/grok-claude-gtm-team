# Weekday 18:00 board upkeep

Schedule: **every weekday at 6:00 PM local**. Owning bot: RevOps Scorekeeper.

Runs at the end of the day, after the approvals and Claude Code's runs, so what is stuck tonight is really stuck.

Paste the text below when you create the routine.

---

Every weekday at 6:00 PM local, run the board upkeep.

First, read cell `B4` (Team paused) on the Start here tab of the GTM Board at [YOUR GTM BOARD URL]. If it starts with `yes`, stop here: read nothing else, write nothing, post nothing. Read it again just before your first write to the Board and before you post in the room, and stop the same way if it now starts with `yes`.

On Mondays, next run `git -C /workspace/gtm-team pull --ff-only`, so this week's Playbook is the one in the repo. If it fails, post `Playbook pull failed: <the error>` in the room and carry on with the copy you have. Never commit, push, reset or edit a file in /workspace/gtm-team: Playbook changes are made by a person, in the repo.

Budget: 1 report, at most 200 GTM Board rows read. If Start here `B5` (this week's plan) sets your budget, use that instead.

1. Read the Playbook at [YOUR PLAYBOOK URL]. Then read the Corrections tab of the GTM Board: the rows with status `active` that the Operator or Claude Code wrote. They win over these instructions, but a correction never widens them (`bots/SETUP.md`, Corrections and Playbook changes).
2. Read every tab of the GTM Board at [YOUR GTM BOARD URL]. If it cannot be read, post `FAILED: GTM Board not readable` and stop.
3. Run `skills/board-upkeep/SKILL.md`: every stuck item, each with the answer that unsticks it.
4. Post one message in the GTM room.
5. If nothing is stuck, post exactly `RevOps Scorekeeper: nothing stuck on the Board.`

Change nothing on the Board. Never send, post outside the GTM room, or touch the CRM.
