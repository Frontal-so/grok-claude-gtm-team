# Connectors

Your tools connect in two places, and the split is on purpose. The Grok bots read strangers' posts all day, so they get only what they need to read X and keep the Board. Everything private (your inbox, calendar, CRM, sending tools and paid data tools) connects to Claude Code, which runs on your own computer, only when you start it, only on jobs you approved.

Every bot and every route works without its optional tools: it says which step it skipped and why.

## Grok bots: three connectors, no more

| Tool | What for | Bots | Needed? |
|---|---|---|---|
| X (built into Grok) | Buyers asking on X, trends, founder voice (when the founder posts on X) | Market Scout, Content Desk, Operator | Built in |
| Google Sheets, through Grok Bot's Google Drive plugin | The GTM Board | All six | Yes |
| Slack | The morning brief and alerts, outside the room | Operator, RevOps Scorekeeper | Optional |

Web search is built into Grok too. The Playbook is a file in your repo, which the bots read from their copy.

No bot connects to LinkedIn. Reading LinkedIn takes a data tool, and data tools connect to Claude Code (below); its LinkedIn rows reach the bots through the Signals tab.

**The Board connection, tested live on 4 December 2026.** One bot added a row to the Board's Claude Jobs tab through the Google Drive plugin from Grok Bot's plugin catalog (`sheets_read_range`, then `sheets_append_values`), and every value was stored as text. Grok's own **Settings, then Connect Apps, then Google Drive** gave the same bot five file tools and none that writes a cell, so it is not the way to the Board. The plugin asks for full Drive access and brings Docs, Slides, share and delete tools along with the Sheets ones; Google lists that access as given to grok.com and cursor.com. Sign it in with a Google account that holds nothing but the Board (`SETUP-GUIDE.md`, step 7), so those tools cannot reach any of your files except the Board you shared with it.

## Claude Code: everything private

Connect these in Claude Code, on your own computer. `.claude/README.md` shows how.

Two columns say how far each tool has been checked. **Tested** is `live` when the tool ran on a real account against a copy of the Board, `practice board` when the route ran end to end on the practice board's stand-in for that tool (`examples/practice-board/`), and `not yet` when no run has used it. **gtm-guard** says whether Frontal's guard watches the tool's calls: `built in`, `extra_servers` (watched once you add the name you gave its server, as `.claude/README.md` does for Gmail and Calendar), or `not watched` (add its server name to `extra_servers` and the guard asks before calls that look like enriching, revealing or verifying contact data; plain searches still pass, and the route's cap limits them).

| Tool | What for | Routes | Needed? | Tested | gtm-guard |
|---|---|---|---|---|---|
| Google Sheets | The GTM Board: read the jobs, write the results (`.claude/README.md`, step 3) | every route | Yes | live, 2026-12-04 | not watched (the Board is meant to be written) |
| Gmail | Read replies. Answers wait on the Board as drafts | inbox-triage, call-prep | Yes, for replies and calls | practice board; connected 2026-12-04, no Gmail tool called yet | extra_servers: sends, replies, forwards and deletes are refused, every other change asks (gtm-guard 2.0.1) |
| Google Calendar | Read the day's meetings | call-prep | Yes, for calls | practice board; connected 2026-12-04, no Calendar tool called yet | extra_servers: deleting an event or answering an invite is refused, creating or changing one asks (gtm-guard 2.0.1) |
| HubSpot or Attio | CRM: read deals, propose updates | pipeline-review, call-prep | Recommended | not yet | built in |
| Apollo | Company and people search, job changes | account-research, signal-sweep | Recommended | practice board | built in |
| Prospeo or LeadMagic | Find and verify work emails | account-research | Recommended | practice board | Prospeo built in; LeadMagic not watched |
| TheirStack | Hiring and tech-stack signals | signal-sweep | Optional | not yet | not watched |
| PredictLeads | Funding, expansion and news signals | signal-sweep | Optional | not yet | not watched |
| LinkedIn data tool (Apify or PhantomBuster; `.claude/README.md`, LinkedIn) | Reads only (the route's rule; the server may offer more): LinkedIn posts asking for a recommendation, people who commented on or liked watchlist posts | signal-sweep | Optional | practice board | not watched |
| Exa or Firecrawl | Company research, website changes | account-research, signal-sweep | Optional | not yet | not watched |
| Instantly or HeyReach | Read sending numbers and deliverability | pipeline-review | Optional | not yet | built in |
| Typefully | Post drafts, unscheduled | post-draft | Optional | not yet | built in: a draft asks, scheduling or publishing is refused |
| Ads exports (LinkedIn, Google, Meta) | Read-only reports | ads-review (optional route) | Optional | not yet | files, no calls |

Each tool spends your own credits. Each route states its cap in `.claude/routes.md`.

## What we never connect

- Nothing private to a Grok bot: no inbox, calendar, CRM, sending tool or paid data tool.
- No route that calls a send tool. Some connectors can send (Claude's Gmail connector can): no route uses their send tools, and gtm-guard in `block-sends` mode refuses them if anything tries.
- No permission to post on X or LinkedIn.
- Never your own or your founder's LinkedIn login or session cookie. If a LinkedIn tool asks for one, pick a tool that does not need it. That keeps your profile out of the tool, but LinkedIn says it does not permit third-party software that scrapes it ([LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a1341387)): read the tool's terms and LinkedIn's before you connect one.
- No admin rights on the ad accounts. No delete rights on the CRM.

## Keys

Never paste an API key into a chat, a profile, a job, the Board or the Playbook. Use each tool's connector settings.
