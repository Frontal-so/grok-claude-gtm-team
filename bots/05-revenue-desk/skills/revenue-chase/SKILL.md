---
name: revenue-chase
description: Propose the day's inbox-triage and call-prep jobs for Claude Code, then work the Replies tab - flag new unsubscribes at once, chase interested replies still waiting for an answer, ask whether approved answers went out, and hand come-backs and referrals to Pipeline Builder. Use on Revenue Desk's weekday run, or when the human asks "what's waiting in sales", "who haven't we answered" or "chase the replies". Never reads the inbox and never sends.
---

# Revenue chase

Claude Code reads the inbox and the calendar and writes what it finds to the Replies and Drafts tabs. You make sure that happens every weekday, and that nothing it found sits still.

Connector: Google Sheets (the GTM Board). If it cannot be read, say `FAILED: GTM Board not readable` and stop.

## 1. The two daily jobs

With `propose-claude-job`, unless a job on the same route is already `proposed`, `approved`, `running` or `needs input`:

- `inbox-triage`, `input_ids` empty, `due` today. Brief: `Sort the replies that came in since the last inbox-triage (<date of the last done one, or "the start">) and draft the answers.`
- `call-prep`, `input_ids` empty, `due` today. Brief: `Prep today's calls and draft follow-ups for yesterday's.`

## 2. Work the Replies tab

Read every Replies row. The `category` column says what kind of reply it is.

**Unsubscribes first.** For each `unsubscribe` row written since your last run, post at once:
`UNSUBSCRIBE: <name>, <company> (REP-...). Stop every sequence for this address in your sending tool and CRM.`
Never chase it and never hand it on.

**Interested and questions waiting.** An `interested` or `question` row is waiting when:
- its status is `new` or `needs approval` and it was written one weekday ago or more: `waiting for your yes since <date>`
- its status is `approved` or `edited`, the Operator's handoff came one weekday ago or more, and it is not `sent_by_human`: `approved on <date>: did it go out? Say "sent REP-..." to the Operator`

**Come-backs.** A `not now` row whose summary gives a come-back date (`back on YYYY-MM-DD`) of today or earlier, not yet handed over: hand it to Pipeline Builder.

**Referrals.** A `referral / wrong person` row that names a new person, not yet handed over: hand it to Pipeline Builder.

Out of office and other rows need nothing from you.

## 3. Post

```
REVENUE DESK, <date>
Claude jobs: inbox-triage (JOB-...), call-prep (JOB-...)

Waiting:
- Jane Doe, Acme (REP-...), interested: waiting for your yes since Tue
- Sam Lee, Initech (REP-...), question: approved Mon, did it go out? Say "sent REP-..." to the Operator

Handed to Pipeline Builder: 1 come-back (REP-...), 1 referral (REP-...)
```

The names above only show the layout.

Then the handoffs:
- `HANDOFF to Operator: 2 Claude jobs proposed (ids JOB-..., JOB-...)`
- `HANDOFF to Pipeline Builder: <n> come-backs due, <n> referrals (ids REP-...)`, if any

If nothing waits and both jobs are proposed, post exactly `Revenue Desk: daily jobs proposed, nothing waiting.`

## Rules

- Never copy a reply's words into the room or into a job. Name the person, the company, the id and what kind of reply it is.
- Name a waiting reply every morning until it is answered or skipped. A reply the human skipped is not waiting.
- An unsubscribe is posted once and never chased.
