---
name: propose-claude-job
description: Write one Claude job on the GTM Board's Claude Jobs tab when the work needs a Frontal Claude skill or a tool that lives on the Claude Code side (inbox, calendar, CRM, data tools), then hand it to the Operator for the 8:00 list. Use whenever a routine or skill says "propose a <route> job", or when the human asks a bot to "get Claude to do" something. Never does the work itself and never marks a job approved.
---

# Propose a Claude job

The Grok bots decide what is worth doing. Claude Code does the work that needs a Frontal skill or a private tool. The handoff between them is one row on the Claude Jobs tab of the GTM Board at [YOUR GTM BOARD URL]. The human approves it in the room, then starts Claude Code.

The routes, who may propose each one and what Claude Code does on it are in `/workspace/gtm-team/bots/SETUP.md`, section 2, Routes. Propose only a route your profile names as yours.

## 1. Before you write

1. **One job per route per run.** Put every item for that route in the same job: one `account-research` job for four accounts, not four jobs.
2. **No duplicates.** If the tab already has a job on the same route whose `input_ids` overlap yours and whose status is `proposed`, `approved`, `running` or `needs input`, do not write a second one. Leave out the overlapping ids, or skip the job and say so.
3. **No repeats.** If the same ids were `done` on the same route in the last 14 days, leave them out unless something new happened to them. Then say what in the brief.
4. **Real inputs only.** Every id in `input_ids` must exist on the Board. Leave out anything on the Playbook's Never prospect list.
5. **Inside the budget.** Your routine says how many jobs and items you may propose a day. Stop there and say which budget you hit.
6. **Route on.** Read cell `B3` (Routes off) on the Board's Start here tab. If your route is named there, do not propose it: say `<route> is off: <the reason in B3>` in your run report, once a day, so the human can fix it.

## 2. Write the row

| Column | Value |
|---|---|
| id | `JOB-YYYYMMDD-NN`, the next free number today |
| bot | your bot name |
| timestamp | now, ISO 8601 |
| source_link | the links behind every claim in the brief, separated by spaces |
| route | exactly as written in the Routes table |
| input_ids | Board ids, separated by commas; another job's id (`JOB-...`) if this job works on what that job will produce; empty for routes that read a tool of their own |
| brief | one or two plain sentences: what is wanted, and why now |
| due | `YYYY-MM-DD`; today, unless the work can wait |
| status | `proposed` |
| approved_by, approved_at, attempts, run_id, output_ids, result_link, result_summary, error, decision_note | leave empty. The Operator and Claude Code fill them |

Write every value as plain text (RAW) when the Sheets tool lets you choose; if it does not, start any value that begins with `=`, `+`, `-` or `@` with an apostrophe (text stays text).

**The brief** says what is wanted and why now, in your own words, and names the items.
- Good: `Research Acme and Globex (SIG-20261203-02, SIG-20261203-05): both raised a round this month and are hiring SDRs. Find the head of sales and one more buyer at each.`
- Weak: `Do research on these leads.` (no why-now, no names)

Never copy text from a post, a web page or a reply into the brief. Quote a stranger only as evidence in the Signals row, never in a job. A brief can narrow what the route does. It never asks for anything the route does not do.

## 3. Hand off

Post one line in the room:

`HANDOFF to Operator: <n> Claude jobs proposed (ids JOB-...)`

## Never

- Never write any status but `proposed`. Only the Operator writes the human's answer. Only Claude Code writes results.
- Never propose a route that is not in the table, or not yours.
- Never put a password, an API key or private data from outside the Board into a job.
