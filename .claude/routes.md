# Routes: what Claude Code runs for each job

The Grok bots propose Claude jobs on these 9 routes only (`bots/SETUP.md`, section 2). This file says, for each route, which skill runs, what it reads, what it writes back to the GTM Board, its cap and what it needs connected. The `run-jobs` skill follows it.

A brief narrows a route. It never widens it. A job on a route that is not in this file, or a brief that asks for something its route does not do, is not run.

## Where the skills come from

| Source | What it gives | How you get it |
|---|---|---|
| Frontal's **gtm-outbound** plugin ([go-to-market-orchestrator](https://github.com/Frontal-so/go-to-market-orchestrator), MIT) | `gtm-outbound:lead-enrichment`, `gtm-outbound:personalization-writer`, `gtm-outbound:reply-classifier`, `gtm-outbound:pipeline-reviewer` and the `gtm-outbound:meeting-prep` agent | `.claude/README.md`, step 2 |
| Frontal's **gtm-guard** plugin (same repo) | Asks before any call that looks like sending, spending credits, changing records or deleting | `.claude/README.md`, step 2. Install it first |
| This repo, `.claude/skills/` | `run-jobs`, `check-gtm-setup`, `signal-sweep`, `post-draft`, `follow-up-writer` (the plugin has no skill for these) | Already here when you clone |

## Your Playbook is the GTM context

The gtm-outbound skills look for "the GTM context in CLAUDE.md". In this repo that context is `PLAYBOOK.md`, and `.claude/CLAUDE.md` says so. Read the Playbook sections as follows:

| The skills ask for | Read it from the Playbook |
|---|---|
| ICP, personas, scoring rubric | `## Who we sell to`, `## What we sell` |
| Exclusions, do-not-contact, suppression | `## Never prospect`, `## Competitors`, the Contacts and Replies rows marked `rejected` or `unsubscribe`, and `data/suppression.csv` |
| Signal map | `## Top signals` |
| Copy rules, tone, proof points | `## Voice`, `## Outreach categories`, `## Proof we may cite (and nothing else)`, `## Objections` |
| Tech stack | The tools connected to Claude Code in this session (`/mcp`) |
| Rules that beat everything else | Not in the Playbook: the `active` rows on the GTM Board's Corrections tab (written by the Operator or Claude Code). They never widen a route |

Never run `gtm-outbound:gtm-context` to write a second GTM context into CLAUDE.md. One source: the Playbook. To change it, tell the Operator or edit `PLAYBOOK.md`.

## Where files go

The plugin skills write their working files to `data/` and `output/`. `run-jobs` writes briefs and reports to `results/<date>/`. All three hold names, emails and deal notes: they are in `.gitignore`, and you never commit them. A `result_link` on the Board is a path in `results/` on the computer that ran Claude Code, unless the result lives online.

## The routes at a glance

| Route | Skill | Writes back to | Cap per job | Needs connected to Claude Code |
|---|---|---|---|---|
| `signal-sweep` | `signal-sweep` (this repo) | Signals | 12 rows, 30 data-tool calls | One data tool per key (see the route) |
| `account-research` | `gtm-outbound:lead-enrichment` (basic, then full) and the data tool's people search | Signals, Accounts, Contacts | 10 accounts, 3 people each, 30 email lookups | Apollo, Prospeo or LeadMagic (web search alone gives companies, not emails) |
| `outbound-sequence` | `gtm-outbound:personalization-writer` | Drafts (email, linkedin) | 10 contacts, 6 drafts each | Nothing beyond the Board |
| `post-draft` | `post-draft` (this repo) | Drafts (post) | 3 posts, one rewrite each | Nothing beyond the Board |
| `inbox-triage` | `gtm-outbound:reply-classifier` | Replies | 50 replies | Gmail (read) |
| `call-prep` | `gtm-outbound:meeting-prep` agent; `follow-up-writer` (this repo) for follow-ups | Drafts (email), briefs in `results/` | 8 meetings | Google Calendar and Gmail (read); a CRM and call notes help |
| `pipeline-review` | `gtm-outbound:pipeline-reviewer`, plus the deliverability check below | Drafts (crm), report in `results/` | One review | A CRM (read); a sending tool for deliverability |
| `playbook-refresh` | `run-jobs` itself, rules below | A proposal in `results/` | One proposal | Nothing beyond the Board |
| `ads-review` | Your own copy of ads-skills (optional) | Drafts (ads) | One review | Your ad exports |

Every route also needs Google Sheets (the Board). A route whose needs are missing is **off**: `check my GTM setup` lists it under Routes off on the Board, and the bots stop proposing it.

Caps are per job. A job that hits its cap stops there, writes what it has, and says in `result_summary` what is left. Each paid tool also spends your own credits: Claude asks before the first credit-spending call in a run, and gtm-guard asks again.

## signal-sweep

Proposed by Market Scout for the signal keys that need a data tool.

- **Skill:** `.claude/skills/signal-sweep/SKILL.md`.
- **Reads:** the brief (which keys, in which order), the Playbook's Top signals, ICP, Competitors, Never prospect, Champions and past customers, LinkedIn watchlist; the Signals tab (last 30 days, to avoid repeats).
- **Keys and the tool each needs:**

| Key | First choice | Second choice |
|---|---|---|
| `hiring-sales`, `hiring-function` | TheirStack | PredictLeads |
| `job-change` | Apollo | web search to confirm |
| `tech-adoption`, `tech-removal` | TheirStack | job posts that name the tool |
| `website-change` | Firecrawl or Exa | none |
| `li-ask`, `li-competitor-engager`, `li-engager` | a LinkedIn data tool (Apify or PhantomBuster, `.claude/README.md` step 4) | none |

- **Writes:** Signals rows with `bot` = `Claude Code` and `status` = `new`. `score` and `tier` stay empty: Market Scout scores them on its next run. The one exception: `li-*` rows carry the engager score (40 to 100) in `score`, with `tier` empty for Market Scout to set on its next run.
- **Cap:** 12 rows and 30 data-tool calls per job; for LinkedIn, 10 posts and 3 post searches.
- **Done when:** every key in the brief was swept or reported as skipped (no tool) or failed (tool error). If no key could run, the job is `needs input` and `error` names the tool to connect.

## account-research

Proposed by Pipeline Builder only.

- **Skills, in three stages.** The plugin's `lead-enrichment` enriches the companies and people it is given; it does not search for people by title, so the route does that between two runs of it.
  1. `gtm-outbound:lead-enrichment` at level `basic` on a CSV that `run-jobs` builds from the job's inputs (one row per account: `company_name`, `company_domain`, the signal ids, and for a referral the named person): the company facts for the fit score below. No credits.
  2. For Tier A and B accounts only, the connected data tool's people search (Apollo's, or the tool's own) for the titles the brief names, after the credits question. On the practice board, `research.csv` stands in for it.
  3. `gtm-outbound:lead-enrichment` at level `full` on the people found and any referral person: emails and what the tool says about each.
  The Runs `skill` names what ran, for example `gtm-outbound:lead-enrichment (basic, full), Apollo people search`.
- **Reads:** the Signals rows in `input_ids` (grouped by account), any `REP-` referral rows, the brief (which titles to find), the Playbook's ICP and Never prospect list, and the Accounts and Contacts tabs (last 90 days, to avoid repeats).
- **The buying committee,** for Tier A and B accounts only, from the people stage 2 returns: up to 3 people at Tier A, 2 at Tier B. Each fills one seat in `role`: `signal person` (the person a signal named; goes first when the title fits), `champion` (head or director of the team the offer helps), `economic buyer` (the VP, C-level, founder or owner above it), `user` (a manager or senior individual contributor in that team). `line` is `ATL` (C-level, founder, owner, VP, Director, Head of) or `BTL` (everyone else). Nobody matching the ICP titles: no contacts, and the account is `no buyer found`.
- **Writes:**
  - **Accounts**, one row per account: `fit_score` 0 to 100 and `tier` A (75 to 100), B (55 to 74), C (40 to 54) or DQ (below 40); `reasons` gives the points per line (market 30, size 20, buyer 15, heat 20, momentum 8, stack 7; a line it cannot check scores 0 and says `unknown`); `status` `new`, `needs data` (both market and size unknown: capped at Tier C), `rejected` (with the exclusion reason) or `no buyer found`. An account already on the tab in the last 90 days gets the new signal ids added, not a second row.
  - **Contacts**, one row per person, with `email_status` and `status` from the tool's own answer:

| Tool says | `email_status` | `status` |
|---|---|---|
| valid, deliverable, verified | verified | ready |
| catch-all, accept-all, risky | catch-all | catch-all (a human decides) |
| unknown, unverified, timeout | unknown | no email |
| invalid, undeliverable, disposable | invalid | no email |
| nothing found | not found | no email |

  - **Signals:** a person-level signal in the job (an `x-ask` hand-raiser, say) gets its `email` and `email_status` filled on its own row. A new signal found while researching becomes a new row with `score` and `tier` empty.
- **Never:** guess an email from a name pattern, or fill a field the tool or a page did not give. A catch-all address is never marked `ready`.
- **Cap:** 10 accounts, 3 people each, 30 email lookups or verifications per job.

## outbound-sequence

Proposed by Pipeline Builder only. The contacts named in `input_ids` are `handed_off` (Pipeline Builder sets that when it writes the job): write for those whose `email_status` is `verified`, for a `catch-all` address only if the brief names it, and for a contact with no email only on LinkedIn, only if their signal is `li-ask`, `li-competitor-engager` or `li-engager`, they have a LinkedIn URL and the brief names them. The job may also name the day's `account-research` job in `input_ids`: then it runs after that job and works on the contacts it found `ready` (and `catch-all`, only if the brief names them; and, LinkedIn steps only, a contact it found with no email from an `li-*` signal, with a LinkedIn URL, only if the brief says so for that signal).

- **Skill:** `gtm-outbound:personalization-writer`, once per message type, on a CSV that `run-jobs` builds from the Board: `contact_name`, `company_name`, `contact_title`, `contact_email`, `signal` (the signal's `why_now`), `personalization_note` (the signal's `evidence` and `source_link`).
- **The angle comes from the Playbook's Outreach categories:** Signalled = `signal_based`, Engaged = `content_based`, Cold = `problem_led`. A come-back (`REP-` row marked `not now`) opens on what they asked for and when, never on a new pitch.
- **The sequence, per contact:**

| `channel` | `step` | Day | Message type |
|---|---|---|---|
| email | 1 | 1 | `full_email` |
| linkedin | li-1 | 2 | `linkedin_connection` (200 characters at most, counted) |
| email | 2 | 4 | `follow_up` (`follow_up_1`), same thread |
| email | 3 | 11 | `follow_up` (`follow_up_2`), new subject |
| linkedin | li-2 | after they accept | `linkedin_dm` |
| email | 4 | 18 | `follow_up` (`breakup`), same thread |

- **LinkedIn first for LinkedIn signals.** When the contact's signal is `li-ask`, `li-competitor-engager` or `li-engager`, they met the topic on LinkedIn, so LinkedIn goes first and email waits: `li-1` on day 1, `li-2` after they accept, and the email steps on days 6, 9, 16 and 23. Nothing goes out on its own, so the days are the order for the person who sends: when someone answers on LinkedIn, skip their email drafts. The connection note picks up the conversation they were in, their comment or the post's topic, and never says "I saw you liked" or "I saw your comment". For `li-ask`, the note may answer their question in one line, with no pitch. A contact with no email gets `li-1` and `li-2` only. The Drafts tab has no day column, so `result_summary` names these contacts and says their emails start on day 6, unless they answer on LinkedIn first, and the Operator posts it with the next list.

- **Writes:** Drafts rows, one per message: `bot` `Claude Code`, `contact_id`, `signal_id`, `recipient` (the email, or the LinkedIn URL), `subject`, `body`, `grade` (the skill's confidence: high, medium or low), `source_link` (where the personal detail came from), `status` `needs approval`. A `low` draft is written with `status` `blocked` and the missing detail in `grade` (for example `low: no detail beyond the job title`).
- **Never:** a customer name, number or result that is not in the Playbook's Proof section. A contact with no LinkedIn URL gets no LinkedIn steps, and one with neither a usable email nor a LinkedIn URL gets nothing. A contact on the Never prospect list or in `data/suppression.csv` gets nothing, and the summary says so.
- **Cap:** 10 contacts per job, 6 drafts each.

## post-draft

Proposed by Content Desk (Mon, Wed, Fri) with up to three ideas.

- **Skill:** `.claude/skills/post-draft/SKILL.md` (writes, then grades out of 10, rewrites once, drops what still fails).
- **Reads:** the brief (the ideas and their source links), the Playbook's Voice and Proof, the active corrections, and the posts the founder already published if a link to them is in the Playbook.
- **Writes:** Drafts rows: `channel` `post`, `step` `LinkedIn` or `X`, `grade` (for example `8/10`), `subject` (the idea in a few words), `body` (the post), `status` `needs approval`. Dropped drafts are named in `result_summary` with the reason.
- **Typefully (optional):** if connected, each passing post is also saved there as an unscheduled draft. Never scheduled, never published.
- **Cap:** 3 posts per job, one rewrite each.

## inbox-triage

Proposed by Revenue Desk every weekday.

- **Skill:** `gtm-outbound:reply-classifier`, reading Gmail with its read tools: messages since the `finished_at` of the last `done` inbox-triage run (or the last 7 days on the first run) on threads that match a Contacts email or a Drafts `recipient`.
- **Writes:** one Replies row per reply: `contact_id` (matched by email; empty, and `not on the Board` in the summary, when no contact matches), `channel` `email`, `category`, `summary` (one line), `draft_answer`, `source_link` (the Gmail link to that one message, not the thread), `status` `needs approval`, or `new` for `unsubscribe`, `out of office` and `other`.
- **Categories.** The Board uses these labels exactly. Map the skill's labels:

| reply-classifier says | Replies `category` |
|---|---|
| `UNSUBSCRIBE` | `unsubscribe` |
| `AUTO_REPLY` | `out of office` (or `referral / wrong person` if it names someone else to contact) |
| `REFERRAL` | `referral / wrong person` |
| `INTERESTED`, wants a call, times, a demo or pricing to buy | `interested` |
| `INTERESTED`, wants an answer before deciding | `question` |
| `OBJECTION` | `objection` |
| `TIMING` | `not now` |
| `NOT_INTERESTED` | `objection` if they give a reason, otherwise `other` |
| `UNCLEAR` | `other` |

- **A `not now` summary** ends with `back on YYYY-MM-DD` whenever the reply names or implies a time: "after Q1" becomes the first weekday of Q2, "next month" the first weekday of next month. No time given: `back on` 90 days out, and the summary says it was not stated. Revenue Desk reads this date.
- **No repeats:** skip any message whose link is already a `source_link` on the Replies tab, so a retry after a failed run writes nothing twice.
- **Unsubscribes:** the skill adds them to `data/suppression.csv`. No answer is drafted. The summary says to stop every sequence for the address.
- **Never:** send, mark read, archive, label or move mail, and no Gmail drafts before a yes. The answer waits on the Board. Run the skill up to its Output: its "After a yes" section (inbox drafts, CRM changes, removing people from sequences) is not part of this route, and the yes to the confirm list is not that yes.
- **Cap:** 50 replies per job, oldest first; the rest wait for the next job, and the summary says how many.

## call-prep

Proposed by Revenue Desk every weekday.

- **Days:** "today" and "yesterday" in this route mean the job's `due` date and the weekday before it, not the day you run it, so a late job preps the meetings it was written for.
- **Briefs:** today's Google Calendar events with at least one guest from outside your company domain, and no brief yet. For each one, `run-jobs` builds a meeting row from the Board (Contacts, Accounts, the Signals row that started it, Replies and sent Drafts on that contact), the email thread and the CRM if connected, then runs the `gtm-outbound:meeting-prep` agent on it. If that agent is not available in the session, write the brief with the same sections: executive summary, company snapshot, prospect profile, conversation starters, discovery questions, likely objections with honest answers, timed agenda, signs the call went well. A guest who is on neither the Board nor the CRM gets `New contact, not on the Board` at the top.
- **Follow-ups:** for yesterday's calls with outside guests, with the `follow-up-writer` skill (`.claude/skills/follow-up-writer/SKILL.md`), one call at a time. It drafts only from call notes: a notes or recording tool connected to Claude Code, or notes the human pasted into the job. No notes: no follow-up, and the summary lists the calls without notes. A call where the buyer asked to slow down gets no follow-up either, and the summary flags it.
- **Writes:** briefs to `results/<date>/call-prep/` (`result_link` is that folder); follow-ups as Drafts rows, `channel` `email`, `step` `follow-up`, `status` `needs approval`.
- **Cap:** 8 meetings per job.

## pipeline-review

Proposed by RevOps Scorekeeper on Friday for Monday, or by the Operator. Read-only on every tool.

- **Skill:** `gtm-outbound:pipeline-reviewer`, with the CRM connected (`crm` mode) or on an export the human puts in `data/crm/`.
- **It covers four things,** all in one report at `results/<date>/pipeline-review.md` (`result_link`):
  1. **Deals at risk:** the skill's Red and Yellow deals, one next move each.
  2. **CRM changes to propose:** each one becomes a Drafts row, `channel` `crm`, `recipient` the deal or record, `subject` the field, `body` the proposed value and the reason, `status` `needs approval`. Claude Code never applies them. Only fields listed under the Playbook's `## Safe CRM fields` may be proposed for anything but logging.
  3. **Touches to log:** Drafts and Replies marked `sent_by_human` this week that the CRM does not show yet, each as a `crm` Drafts row.
  4. **Meetings and pipeline:** meetings held and booked this week, new pipeline value and open pipeline, from the CRM. A number the CRM cannot give is `not available`, with the reason. RevOps Scorekeeper links this section in the scoreboard and never counts it itself.
- **Deliverability,** if a sending tool (Instantly or HeyReach) is connected: read the last 7 days per campaign and per sending inbox. Limits come from the Playbook's `## Deliverability limits`; when that is empty, these defaults (a starting point to tune, not industry figures):

| Metric, last 7 days | Watch | Pause recommended |
|---|---|---|
| Bounce rate (bounces of sent) | 2 percent or more | 5 percent or more |
| Spam complaint rate | 0.1 percent or more | 0.3 percent or more |
| Unsubscribe rate | 0.5 percent or more | 1 percent or more |
| Daily sends per inbox | above the Playbook cap | 20 percent above the cap |

  A rate needs at least 100 sends to count; under that, show the counts and write `too few sends to judge`. Every rate is shown with its counts (`12 of 500`). A pause recommended starts the `result_summary` with `PAUSE RECOMMENDED: <campaign or inbox>`. Claude Code never pauses anything.
- **Cap:** one review per job.

## playbook-refresh

Proposed by the Operator, at most once a week.

- **No plugin skill.** `run-jobs` reads the last 7 days of Drafts and Replies (what was approved, edited and skipped, with the edits), Runs that failed or needed input, Claude Jobs that were skipped, and every active row on the Corrections tab. Active corrections that touch the same section come first: a proposal that writes them into the section lists their ids, so the approver can `drop` them once the bots have pulled the new Playbook.
- **Writes:** `results/<date>/playbook-refresh.md`: numbered proposals, each with the Playbook section, the current text, the proposed text and the Board ids behind it. At most 5. Nothing goes in without evidence on the Board.
- **Never:** edit `PLAYBOOK.md` in the job. The human approves proposals by number in the room; the change is then made in the Playbook by the human, or by Claude Code when the human asks it to apply named proposals in a session. Either way the human commits and pushes it, and the bots pull it the next Monday.
- **Cap:** one proposal file per job, at most 5 proposals, from the last 7 days of the Board only.

## ads-review (optional, off until you turn it on)

Proposed by the Operator on Mondays, only when the Playbook says `ads-review installed: yes`.

- **Skill:** your own install of [ivangfalco/ads-skills](https://github.com/ivangfalco/ads-skills): `linkedin-ads`, `meta-ads` or `google-ads`, matching the export. This repo links to it and does not copy it; read its licence (MIT with the Commons Clause) before you use it for client work. See `optional/ads-review/README.md`.
- **Reads:** the exports you put in `data/ads/` (one file per platform, CSV, the last 14 days or more), and the Playbook's `## Ads thresholds`.
- **Writes:** Drafts rows, `channel` `ads`, one per finding (wasted spend, tired creative), `status` `needs approval`. Never changes a budget, bid, audience or campaign.
- **Cap:** one review per job.
- **Turned on when:** ads-skills is installed, `data/ads/` holds an export, and the Playbook says `ads-review installed: yes`. Until then it is listed under Routes off.
