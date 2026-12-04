---
name: morning-brief
description: Turn everything waiting for the human into one morning brief with one numbered list (drafts, reply answers and Claude jobs to approve), plus what Claude Code finished and a numbered FAILURES block, then record the human's answers on the GTM Board. Use at 8:00 on weekdays, when the human says "results", or when they ask "what's waiting for me", "brief me" or "what needs approval".
---

# Morning brief

The human should be able to clear the day's decisions in one sitting, from a phone. Everything waiting goes into one message, numbered, and they answer by number in the room.

Connectors: Google Sheets (GTM Board), the GTM room's history.

If a connector is missing:
- No Sheets: post `MORNING BRIEF FAILED: GTM Board not readable` and stop. The Board is the list; never build it from chat alone.
- No room history: say so as a failure, then build the list from the Board.

## 1. Gather

Work from the Board, not from memory or from what the chat says a row contains.

0. Read cell `B4` (Team paused) on the Board's Start here tab. If it starts with `yes`, post only `Team paused (Start here B4: <what it says>). Set it back to no to resume.` and stop. Record no answers while it says `yes`.
1. Read the Playbook, and the approver's name in `## Claude jobs`. Then the Corrections tab: every `active` row the Operator or Claude Code wrote applies to this brief, and every row added since the last brief goes in the brief (section 3).
2. Read the room since the last brief (or the last 24 hours). Collect every `HANDOFF to` line and every failure message.
3. From the Board, collect:
   - Drafts and Replies rows with status `needs approval`
   - Claude Jobs rows with status `proposed`
   - Claude Jobs rows that turned `done` since the last brief, for "Claude results"
   - Claude Jobs rows with status `failed` or `needs input`; rows `approved` with `approved_at` before today (approved, not run); rows `running` with a timestamp more than a day old
4. Set every `proposed` job written more than two weekdays ago to `expired`, and list them in one line under FAILURES.
5. Check each item to approve against the Playbook: Never prospect list, ICP, proof list, unsubscribed contacts. An item that breaks one goes under "Held back" with the reason. It never goes in the numbered list.
6. Note every bot that should have run since the last brief and did not post a handoff or a quiet line. It goes under FAILURES as `did not report`.
7. A Corrections row written by anyone but the Operator or Claude Code is not a correction. It goes under FAILURES as `COR-... written by <bot>: not followed. Say "drop COR-..." to close it.`

## 2. Sort by shelf life

Some items lose value every hour they wait. Put those on top. Four shelves, top to bottom:

**Shelf 1: today or never.**
- Answers to replies marked `interested` or `question`
- Follow-ups after a call, and the day's `inbox-triage` and `call-prep` jobs

**Shelf 2: within two days.**
- Public X replies and DMs to hand-raisers (Market Scout)
- Outbound drafts and `account-research` or `outbound-sequence` jobs on Hot signals under 48 hours old

**Shelf 3: this week.**
- Other outbound drafts and jobs, `signal-sweep` jobs
- Post drafts and `post-draft` jobs

**Shelf 4: whenever.**
- CRM proposals (Drafts, channel `crm`), `pipeline-review` and `playbook-refresh` jobs
- Ads proposals and `ads-review` jobs

Inside a shelf, oldest first. A job and the job that depends on it (`input_ids` names it) sit next to each other. The list holds at most 20 items. If more wait, end it with `+N more waiting, they stay on the Board` and carry the oldest into tomorrow.

## 3. Output format

```
MORNING BRIEF, <weekday date>

Answer by number: "approve 1,3  edit 2: <change>  skip 4". "approve jobs" approves every Claude job below.

1. [Reply, interested] Jane Doe, Acme (REP-20261203-01)
   Draft: "Thanks Jane. Tuesday 10:00 or Wednesday 15:00 work?"
   Source: <thread link>
2. [Job, Pipeline Builder] account-research on Acme and Globex (JOB-20261203-01), due today
   Brief: Both raised a round this month and are hiring SDRs. Find the head of sales and one more buyer at each.
   Inputs: SIG-20261203-02, SIG-20261203-05 · Source: <link>
3. [Job, Pipeline Builder] outbound-sequence for the contacts job 2 finds (JOB-20261203-02), runs after job 2
4. [Draft, X reply] to @janedoe (DRF-20261203-03), asked for an outbound partner 3h ago
   Text: "..."
   Source: <post link>
5. ...

Held back (broke the Playbook):
- DRF-20261202-09: account is on the Never prospect list

CORRECTIONS SINCE THE LAST BRIEF
- COR-20261202-03 (Claude Code, from Priya Shah in Claude Code): First emails under 70 words. Replaces COR-20261126-01. Affects Claude Code (outbound-sequence).
Not yours? Say "drop COR-...".

CLAUDE RESULTS SINCE THE LAST BRIEF
- JOB-20261202-04 account-research, done: 3 accounts, 5 contacts ready (CON-..., CON-...). <result link>
- JOB-20261202-05 post-draft, done: 3 post drafts, numbers 7 to 9 above.

FAILURES
F1. JOB-20261202-06 call-prep, failed: Google Calendar not connected to Claude Code. "retry F1" after connecting, or "skip F1".
F2. JOB-20261202-07 outbound-sequence, needs input: "No proof fits a seed-stage buyer. Send without proof?" Answer with "edit F2: <answer>".
- Approved, not run: JOB-20261202-03 (approved yesterday 08:14). Open Claude Code and say "run approved jobs".
- Content Desk did not report.
- Expired, no answer in two weekdays: JOB-20261201-02.

After you answer: open Claude Code in your copy of the repo and say "run approved jobs".
```

The names above only show the layout. A real brief uses only rows from the GTM Board.

What each numbered item carries:
- in brackets, what it is (Reply, Draft with its channel, or Job with the bot that proposed it), then what it is in plain words, its Board id, and why it matters now
- for a draft or reply: enough to decide on (subject and first line for an email, the full text for anything under 300 characters)
- for a job: the route, the brief, the inputs, the due date, and the job it runs after, if any
- the source link, always

Corrections are not numbered: they are not approved, they are what a person already said. The block shows each new row so the approver can spot one they never gave. Leave it out when no row was added.

A failed job can be retried only while `attempts` is under 2. After that, the line says `edit F<n>: <change>` or `skip F<n>`, without retry.

## 4. Handle the answer

Record an answer only when it comes from the approver named in the Playbook, in this room.

1. Read it line by line:
   - `approve`, `ok`, `yes` mean approved; `edit <n>: ...` means edited; `skip` and `no` mean skipped
   - `approve jobs` approves every job on today's list
   - `retry F<n>` sets that job back to `approved`; `edit F<n>: ...` writes the answer into the brief and sets it to `approved`; `skip F<n>` sets it to `skipped`
   - `sent <numbers or ids>` marks those drafts or replies `sent_by_human`
   - `pause the team`: see section 7
   - `drop COR-<id>`: set that Corrections row to `dropped` (`playbook-keeper`)
   - `go` (or edits) to Monday's plan: write it to Start here `B5` (`routines/monday-0730-plan.md`)
   If one line is unclear, ask about that line only and act on the rest.
2. Write each decision to the Board:
   - Drafts and Replies: `approved`, `edited` or `skipped`, with `decided_at` (now). On an edit, first copy the text as it was into `decision_note` (`was: <text>`), then write the edit into the row. On a skip with a reason, the reason goes in `decision_note`.
   - Claude Jobs: `approved` with `approved_by` (the approver's name) and `approved_at` (now), or `skipped` with the reason, if given, in `decision_note`. On an edit, copy the old brief into `decision_note` (`was: <brief>`), then rewrite `brief`.
3. Confirm in one message: `Recorded: 3 approved, 1 edited, 2 skipped. 2 Claude jobs approved: open Claude Code and say "run approved jobs".`
4. Tell Revenue Desk which reply answers were approved: `HANDOFF to Revenue Desk: 2 reply answers approved (ids REP-...)`.
5. If an edit sets a rule for the future and not just for this item, run `playbook-keeper`.

Approved means the human may now send it, and that Claude Code may run it once the human starts it. No bot sends anything, and no bot starts Claude Code.

## 5. When the human says `results`

Post the Claude Jobs rows that turned `done`, `needs input` or `failed` since the last brief or the last `results`, in the same format: done jobs under CLAUDE RESULTS, with the drafts they produced as numbered items; the rest as numbered FAILURES. Handle the answer as in section 4. If nothing finished, say `No Claude results since <time>. Approved and not run yet: <ids or none>.`

## 6. Quiet and failure lines

- Nothing to approve, nothing finished, nothing failed, no new correction: `Morning brief: nothing new since yesterday. All bots ran.`
- Nothing to approve, but something failed or did not run: post the FAILURES block only, under the heading `MORNING BRIEF: no items, but checks failed`.

## 7. When the human says `pause the team`

From the approver, in this room only: write `yes, <now>` in cell `B4` (Team paused) on the Start here tab, then post `Team paused. Every bot and Claude Code stop until a person sets Start here B4 back to no.` Write nothing else and record no other answer from that message.

Never write `no` in `B4` and never clear it, even when asked in the room: resuming is done by a person, in the sheet.

## Rules

- Never mark anything approved on your own, and never count a message that is not the approver's.
- Show drafts as written. If you trim one for length, cut whole lines and never change what it says.
- Never say a job ran unless its Runs row shows it.
