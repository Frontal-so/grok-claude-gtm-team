---
name: check-gtm-setup
description: Check that Claude Code is ready to run the GTM team's jobs - Frontal's plugins installed (gtm-guard first), the Playbook filled, the GTM Board readable and writable with the right tabs and columns, and which of the 9 routes can run with the tools connected - then write the result and the routes that are off to the Board's Start here tab and print a block the human pastes to the Operator. Use when the human says "check my GTM setup", "is Claude ready for the GTM team", "which routes can run" or after connecting a new tool. Changes nothing except two cells on the Start here tab.
---

# Check my GTM setup

The Operator cannot see this computer. This check looks at what Claude Code has here, writes two cells on the GTM Board so the bots know which routes are off, and prints one block the human pastes into the GTM room.

Run every step, even after a failure, so the human gets the whole list in one go.

## 1. Plugins

Run `claude plugin list` and look for these two, enabled:
- `gtm-guard@frontal-gtm`: **must**. It asks before calls that look like sending, spending credits or changing records. Without it, say `gtm-guard missing: install it before connecting any sales tool` and mark every route that uses a paid or sending tool as off.
- `gtm-outbound@frontal-gtm`: **must** for account-research, outbound-sequence, inbox-triage, call-prep and pipeline-review.

Then run `python3 --version`. gtm-guard needs Python 3.9 or newer and, without it, lets every call through. If it is missing or older, say `Python 3.9+ missing: gtm-guard cannot check anything` and treat gtm-guard as missing.

The fix for either plugin is in `.claude/README.md`, step 2. Also note gtm-guard's mode if `claude plugin list` or the plugin's settings show it: `block-sends` is the recommended mode for this repo.

## 2. Playbook

Read `PLAYBOOK.md`:
- `## Claude jobs`: **Approver**, **Claude runner** and **Run by** are filled with real names, not the template text.
- `## GTM Board`: a Google Sheets link.
- `## Who we sell to`, `## Never prospect` and `## Proof we may cite`: filled, or say which are still the template.

If `node` is installed and `node_modules/` exists, also run `node bin/gtm.js check` and include its verdict line.

## 3. GTM Board

With the Google Sheets tool connected to this session (`.claude/README.md`, step 3):

1. **Readable.** Open the link from the Playbook. Read the header row of every tab named in `bots/SETUP.md`, section 1 (Signals, Accounts, Contacts, Drafts, Replies, Claude Jobs, Runs, Scoreboard, Corrections), and compare it with the Columns in that table. Report a missing tab, a missing column or a renamed one by name.
2. **Writable.** On the `Start here` tab, write cell `B2` (next to `Claude Code check`) and cell `B3` (next to `Routes off`), as plain text:
   - `B2`: `<timestamp> ok: <n> of 9 routes ready` (or `<timestamp> problems: <the first one>`)
   - `B3`: the routes that are off, comma separated, each with its reason in brackets, or `none`
   Then read both cells back. If the write fails, the Board is not writable from Claude Code: say so and stop the Board part.
3. **Team paused.** Read cell `B4` and report it. Never write it: pausing and resuming are the human's.
4. **Corrections.** Count the `active` rows on the Corrections tab, and name any row whose `bot` is not `Operator` or `Claude Code` (it is not followed; the human can `drop` it in the room).

No Google Sheets tool in this session: `Board: not connected` and every route is off. Point to `.claude/README.md`, step 3.

## 4. Routes

For each of the 9 routes in `.claude/routes.md`, compare its "Needs connected" with the tools in this session (look at the MCP servers and tools available to you: `/mcp` lists them). A route is **ready** when the Board and everything it needs are there, and **off** otherwise, with the missing piece named:

| Route | Ready when |
|---|---|
| `signal-sweep` | at least one data tool for the keys in the Playbook's Top signals (TheirStack, PredictLeads, Apollo, Firecrawl or Exa, or a LinkedIn data tool), and gtm-guard. Name the keys it cannot run. A LinkedIn data tool counts once its server is connected; whether it returns posts, comments and reactions shows in the first sweep |
| `account-research` | gtm-outbound, gtm-guard, and Apollo, Prospeo or LeadMagic |
| `outbound-sequence` | gtm-outbound |
| `post-draft` | the Board only |
| `inbox-triage` | gtm-outbound and Gmail |
| `call-prep` | gtm-outbound, Google Calendar and Gmail |
| `pipeline-review` | gtm-outbound and a CRM (HubSpot, Attio, Salesforce or Pipedrive), or an export in `data/crm/` |
| `playbook-refresh` | the Board only |
| `ads-review` | the Playbook says `ads-review installed: yes`, an export sits in `data/ads/`, and the ads-skills skills are installed |

Use only read calls to see what a tool is. Never call a tool that spends credits or writes anything to check it.

## 5. The block for the Operator

Print this, filled in, and tell the human: `Paste this into the GTM room for the Operator.`

```
CLAUDE CODE CHECK, <date> <time>
Plugins: gtm-guard ok (mode <mode or "unknown">) | gtm-outbound ok
Playbook: approver <name>, runner <name>, run by <time> | Board link ok
Board: readable (9 tabs, columns match) | writable (Start here B2:B3 written) | Team paused: no | Corrections: <n> active
Routes ready (<n>): account-research, outbound-sequence, post-draft, playbook-refresh, ...
Routes off (<n>): signal-sweep (no data tool), call-prep (no Google Calendar), ads-review (not installed)
Fix first: <the single most useful fix, or "nothing">
```

Then, in plain words for the human, one line per fix, with the step in `.claude/README.md` that explains it: step 2 for the plugins, step 3 for the Board, step 4 for Gmail, Calendar, the CRM and data tools.

## Rules

- Change nothing but the two cells on `Start here`. No rows, no other tabs, no Playbook edits.
- Never print or ask for an API key. If a tool needs one, point to its connector settings.
- Report what you saw. A tool you could not reach is `not reachable`, not `ok`.
