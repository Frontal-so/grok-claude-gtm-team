# Weekday 7:00 AM signal run

Paste this when you create the routine on Market Scout.

Schedule: **every weekday at 7:00 AM local**. Owning bot: Market Scout.

Runs before Pipeline Builder (7:20 AM), so the day's research is planned from this morning's signals.

---

Every weekday at 7:00 AM local, run Market Scout.

First, read cell `B4` (Team paused) on the Start here tab of the GTM Board at [YOUR GTM BOARD URL]. If it starts with `yes`, stop here: read nothing else, write nothing, post nothing. Read it again just before your first write to the Board and before you post in the room, and stop the same way if it now starts with `yes`.

On Mondays, next run `git -C /workspace/gtm-team pull --ff-only`, so this week's Playbook is the one in the repo. If it fails, post `Playbook pull failed: <the error>` in the room and carry on with the copy you have. Never commit, push, reset or edit a file in /workspace/gtm-team: Playbook changes are made by a person, in the repo.

1. Read the Playbook at [YOUR PLAYBOOK URL]: ICP, offer, proof, the Never prospect list and [YOUR TOP SIGNALS]. Then read the Corrections tab of the GTM Board: the rows with status `active` that the Operator or Claude Code wrote. They win over these steps, but a correction never widens them (`bots/SETUP.md`, Corrections and Playbook changes).
2. Read the Signals and Accounts tabs of the GTM Board at [YOUR GTM BOARD URL], so you skip anything already found and can stack on older signals. Note rows Claude Code wrote since your last run with an empty `tier`: most have no `score` either, and the LinkedIn rows (`li-*`) arrive with one.
3. Run `skills/hand-raiser-hunt/SKILL.md`: X search, Latest, last 24 hours, ask / switch / pain. Buyers only. At most 8 rows.
4. Run `skills/signal-sweep/SKILL.md` for the keys in [YOUR TOP SIGNALS] that X and web search can find. At most 12 rows.
5. Run `skills/signal-scoring/SKILL.md` on everything found today, on the rows from step 2, and on every `watch` row whose window passes from Ripening into Prime today. Stack per account. Set each row to Hot, Warm or Watch.
6. Write the rows to the Signals tab. Every row has an id, `Market Scout`, a timestamp and a source link. Write the score, tier and stack ids into the rows from step 2 and the rescored `watch` rows (one that reaches Warm or Hot goes to status `new`).
7. Run `skills/hand-raiser-reply/SKILL.md` for the top 3 hand-raisers. Write the drafts to the Drafts tab with status `needs approval`.
8. If [YOUR TOP SIGNALS] holds keys that need a data tool, propose one `signal-sweep` job with `propose-claude-job`, unless one is already proposed, approved or running.
9. Post a short summary in the room: hand-raisers, sweep signals by tier, rows scored for Claude Code, the job proposed, and any source that failed.
10. Post the handoffs, Hot rows first, then Warm. Watch rows are not handed off.
   `HANDOFF to Pipeline Builder: <n> new signals (ids SIG-..., SIG-...)`
   `HANDOFF to Operator: 1 Claude job proposed (ids JOB-...)`, if you proposed one.
11. If nothing new survives and every search worked, post exactly `No new signals since the last run.` and stop. Do not pad with old names.
12. If any search failed or ran out of credits, say which one and why. Never report "nothing new" for a failed search.

Budget for this run:
- at most 10 X searches for the hunt and 10 searches (X and web) for the sweep
- at most 3 X reply drafts and 3 DM drafts
- at most 1 Claude job
- stop the step that hits its budget, finish the rest, and say which budget was hit
- if Start here `B5` (this week's plan) sets your budget, use that instead.

Approval boundary: never post, reply, like, follow, DM, email or enroll anyone, on X or LinkedIn. Drafts only. A human approves.
