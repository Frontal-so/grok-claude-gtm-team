# GTM Playbook: (your company)

Every bot and Claude Code read this file before every run. Only people change it, here in the repo, and the bots pull it on Mondays. When you correct a bot, the rule goes on the GTM Board's Corrections tab instead, and it beats this file from the next run.

Fill this in by telling the Operator `Run day-one-setup for https://yourcompany.com`, or with `node optional/xai-radar/bin/xai.js setup --url https://yourcompany.com --apply`. Then check every line.

**Website:** (https://yourcompany.com)
**X:** (@yourhandle, or leave it out if you do not post on X)

## Principles
- Every touch needs a reason we can link to. No source, no send.
- Work fewer accounts properly: a few right people, each with their own reason.
- Be useful before asking for time.
- Say only what we can prove. Unknown stays unknown.
- A no is about timing. Log it and come back when a new signal shows up.

## What we sell
(One sentence: what you sell and to whom.)

## Who we sell to
- **Titles:** (e.g. founder, VP sales, head of growth)
- **Industries:** (e.g. B2B SaaS)
- **Company size:** (e.g. 10 to 200 employees)

## Words buyers use for us
- (e.g. outbound agency)

## Their pains, in their words
- (e.g. our cold emails go to spam)

## Competitors
- (up to 6)

## Proof we may cite (and nothing else)
- (Only facts you publish, each with its source link. Leave empty and the bots claim no results.)

## Voice
(2 or 3 sentences on how we write.)

## Top signals (Market Scout watches these)
1. `key`: why it fits us. (Pick up to 10 keys from Market Scout's `signal-sweep` library or `x-ask`, `x-switch`, `x-pain`, `li-ask`, `li-competitor-engager`, `li-engager`. The Operator can choose them for you.)

## Champions and past customers (for job-change signals)
- (names and companies)

## Never prospect
- (your own team's X handles and domains, current customers, open deals)

## LinkedIn watchlist (Claude Code pulls engagers from these)
Needs a LinkedIn data tool connected to Claude Code (Apify or PhantomBuster, `.claude/README.md` step 4). Up to 10 public profile or company page URLs. Needed for `li-engager` and `li-competitor-engager`; `li-ask` works without it.
- (Ours: founder profile URL, company page URL)
- (Competitors: their company pages and founders)
- (Category voices: people our buyers follow)

## Outreach categories
| Category | They know us? | What it is | Draft style |
|---|---|---|---|
| Asked | yes | they asked us for a demo, a call or pricing | answer fast, keep it short, offer times |
| Engaged | yes | they interacted with our content or with us, but made no ask | be useful first, one soft question |
| Signalled | no | they showed a buying signal and do not know us yet | open with the signal, tie it to one pain |
| Cold | no | they fit the ICP and show no signal | one clear pain for their role, short and easy to answer |

## Budgets
Defaults are in `bots/01-operator/routines/monday-0730-plan.md`. Change them here.

## Safe CRM fields
None yet. Claude Code only proposes CRM changes (the pipeline-review route) until you list fields here.

## Deliverability limits
Defaults are in `.claude/routes.md`, under pipeline-review. Change them here.

## Objections
| Objection | Our honest answer |
|---|---|
| | |

## Ads thresholds
Only if you added the optional ads-review route (see `optional/ads-review/`).
- **ads-review installed:** no
- **Target cost per result:** (fill in)

## Claude jobs
Who answers the 8:00 list, and who then says `run approved jobs` in Claude Code. It can be the same person.
- **Approver:** (your name, as you write it in the room)
- **Claude runner:** (name)
- **Run by:** 10:00 on weekdays

## Owners
One person owns each bot's KPI, and the Friday scoreboard reports it to them. One person may own several.

| Bot | KPI | Owner |
|---|---|---|
| Operator | Approved Claude jobs run the same weekday | (name) |
| Market Scout | Signals that become approved research | (name) |
| Pipeline Builder | Interested replies from its sequences | (name) |
| Content Desk | Posts shipped | (name) |
| Revenue Desk | Interested replies left unanswered past one weekday (target 0) | (name) |
| RevOps Scorekeeper | Stuck items at Friday 16:00 (target 0) | (name) |

## GTM Board
(link to your Google Sheet, see bots/SETUP.md)

## Corrections
Your corrections are not kept in this file. They live on the GTM Board's Corrections tab, where the Operator writes them from what you say in the room, so every bot and Claude Code follow a new one from their next run. They beat this file. To make one part of the Playbook, change the section here, commit and push: the bots pull this file on Mondays (bots/SETUP.md, section 1).
