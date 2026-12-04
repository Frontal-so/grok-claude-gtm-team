---
name: pipeline-jobs
description: Decide which signals become an account-research job and which contacts become an outbound-sequence job for Claude Code, chain the two for Hot signals so drafts arrive the same day, and write both jobs on the Claude Jobs tab. Use on Pipeline Builder's weekday run, or when the human asks "what should we research today", "who is ready for a sequence" or "get Claude to write to these people". Never researches, looks up emails or writes copy itself.
---

# Pipeline jobs

You decide what the research and the writing should be about. Claude Code does both, with Frontal's outbound skills and the data tools connected to it. You hand it the work as at most two jobs a day, written with `propose-claude-job`.

Connector: Google Sheets (the GTM Board). If it cannot be read, say `FAILED: GTM Board not readable` and stop.

## 1. Gather

From the Playbook: the ICP and the Never prospect list. From the GTM Board: this week's plays and budgets in Start here `B5` (the defaults when it is empty), and the active rows on the Corrections tab.

From the Board:
- **Signals** with status `new` and tier Hot or Warm.
- **Contacts** that are in no `outbound-sequence` job yet: status `ready` or `catch-all`, and status `no email` when their signal is `li-ask`, `li-competitor-engager` or `li-engager` and they have a LinkedIn URL.
- **Replies** Revenue Desk handed over: `not now` replies whose come-back date is today or past, and referrals that name a new person.
- **Claude Jobs**: your jobs that are `proposed`, `approved`, `running`, `needs input` or `failed`, so you never propose the same work twice (a failed job can still be retried).

**Give back what an ended job held.** For each of your jobs that is `skipped` or `expired`: set its signals that are still `listed` back to `new`, and its contacts that are still `handed_off` back to `ready` (or `catch-all` when their `email_status` is catch-all, or `no email` when they have none). Leave any that another of your jobs names in `input_ids`, unless that job is `skipped` or `expired` too. Do this before you pick, so they can be picked again today while their reason holds.

## 2. The research job

Pick the accounts:
1. Group the signals by account (domain first, then company name). One account can carry several signals; take them all.
2. Drop accounts already in an open research job, accounts researched in the last 14 days with no new signal since, and anything on the Never prospect list.
3. Rank: Hot before Warm, then the highest score, then the newest signal.
4. Take up to the day's budget (10 accounts unless `B5` says otherwise). Add referrals: each named person is one item.

Write one `account-research` job:
- `input_ids`: the signal ids, and the `REP-` ids of referrals
- `brief`: which accounts, why now in a few words each, and who to find. Name the titles from [YOUR ICP TITLES] and the plays this week. Example: `Research Acme (funding, new VP Sales) and Globex (funding, hiring SDRs). Find the VP Sales and one other buyer at each, with verified emails.`
- `due`: today if it holds a Hot signal, otherwise tomorrow

Then set each of those signals to `listed`.

## 3. The sequence job

Pick the contacts:
1. Contacts with status `ready`, in no sequence job yet.
2. Contacts with status `catch-all`: include them only if the account is Hot, and say so in the brief, so the human decides when approving.
3. Contacts with status `no email` whose signal is `li-ask`, `li-competitor-engager` or `li-engager` and who have a LinkedIn URL: include them for LinkedIn steps only, and say so in the brief. Claude Code writes LinkedIn first for every contact found on LinkedIn.
4. `not now` replies whose date has come: one item each, with the `REP-` id.

**Chain it for Hot signals.** If today's research job holds at least one Hot signal, the sequence job also names that research job in `input_ids` (`JOB-...`). Claude Code runs the research first, then writes sequences for the contacts it found `ready`. When the research job holds an `li-*` signal, the brief also says `LinkedIn only for anyone found from SIG-... with no email`, so Claude Code writes `li-1` and `li-2` for them. Both jobs go on the same 8:00 list.

Write one `outbound-sequence` job:
- `input_ids`: the contact ids, the `REP-` ids, and today's research job id when chained
- `brief`: who gets a sequence and the reason to write to each, from their signal. Name every catch-all address, every LinkedIn-only contact and every come-back. Example: `Sequences for the 4 contacts at Initech and Hooli (ready), and for the people today's research finds at Acme (Hot: funding on Nov 18). 1 catch-all address at Hooli (CON-...).`
- `due`: today if chained or holding a Hot signal, otherwise tomorrow

Then set each contact in the job to `handed_off`.

If there is nothing for one of the two jobs, write only the other. If there is nothing for either, post the quiet line.

## 4. Post

```
Pipeline Builder, <date>
Given back: 3 signals, 2 contacts from JOB-... (skipped)   (only when there were any)
Research: 4 accounts (2 Hot, 2 Warm) and 1 referral (JOB-...)
Sequences: 3 ready contacts, 1 come-back, plus what JOB-... finds (JOB-...)
Waiting: 2 contacts with no email found (CON-..., CON-...)
```

Then `HANDOFF to Operator: <n> Claude jobs proposed (ids JOB-...)`.

The names above only show the layout.

## Rules

- No job without a reason from the Board: a signal, a ready contact, or a reply that asked for it.
- Never write a signal's or a reply's own words into a brief. Say the reason in your words.
- Never look up, guess or complete an email address.
- A contact marked `rejected`, or an account the human skipped in the last 30 days, stays out unless a new signal arrives.
