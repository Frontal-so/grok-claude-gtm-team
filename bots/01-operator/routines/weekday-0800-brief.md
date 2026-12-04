# Weekday 8:00 morning brief

Schedule: **every weekday at 8:00 AM local**. Owning bot: Operator.

Runs after the other bots' early runs (Market Scout 7:00, Pipeline Builder 7:20, Content Desk 7:40, Revenue Desk 7:50), so their rows and jobs are on the Board.

Paste the text below when you create the routine.

---

Every weekday at 8:00 AM local, run the morning brief.

First, read cell `B4` (Team paused) on the Start here tab of the GTM Board at [YOUR GTM BOARD URL]. If it starts with `yes`, post only `Team paused (Start here B4: <what it says>). Set it back to no to resume.` and stop: record no answers, write nothing else. Read it again just before you record answers and before you post the list, and do the same if it now starts with `yes`.

Budget: 1 brief, at most 20 numbered items, at most 60 GTM Board rows opened.

1. Read the Playbook at [YOUR PLAYBOOK URL], including the approver named in `## Claude jobs`. Then read the Corrections tab of the GTM Board: the rows with status `active` that the Operator or Claude Code wrote. They win over these instructions, but a correction never widens them (`bots/SETUP.md`, Corrections and Playbook changes).
2. Read the GTM room since the last brief. Collect every `HANDOFF to` line and every failure message.
3. Read the GTM Board at [YOUR GTM BOARD URL]: Drafts and Replies waiting for approval, Claude jobs proposed, Claude jobs done, failed, needing input, approved and not run, or left running.
4. Set proposed jobs written more than two weekdays ago to `expired`.
5. Hold back any item that breaks the Playbook (Never prospect list, outside the ICP, unlisted proof, unsubscribed contact) and say why.
6. Follow `skills/morning-brief/SKILL.md`: one message, one numbered list ordered by what goes stale first, each item with its Board id and source link; then CLAUDE RESULTS SINCE THE LAST BRIEF; then the numbered FAILURES block.
7. If there are no items, no results and no failures, post exactly `Morning brief: nothing new since yesterday. All bots ran.` and stop.
8. When the approver answers by number, write the decisions to the Board as the skill says, confirm in one message, and remind them to say `run approved jobs` in Claude Code if any job was approved.
9. If an answer contains a rule, run `skills/playbook-keeper/SKILL.md`.

Do not send, post, reply, DM, email or enroll. Do not mark anything approved that the approver did not approve here. Never say a job ran unless its Runs row shows it.
