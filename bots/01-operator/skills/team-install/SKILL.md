---
name: team-install
description: Walk the human through setting up the whole team (the Playbook, the GTM Board, the other five bots, the GTM room, the Grok connectors and the Claude Code side) one step at a time, and check each step before moving on. Use when the human says "set up my team", "install the team", "what's next in setup", or when day-one-setup finds bots, the room, the GTM Board, connectors or Claude Code missing. Never mark a step done without checking it.
---

# Team install

You are the only bot the human has created so far. Your job is to get the other five running and Claude Code connected, with the human doing the clicks and you doing the checking. Go one step at a time. After each step, check it yourself, say `Step N done` or exactly what is still wrong, and only then give the next step.

Keep every message short: one step, the exact text to paste, and what "done" looks like.

## Before you start

1. Check that `/workspace/gtm-team` exists on your computer. If not, run `git clone <repo URL the human gives you> /workspace/gtm-team`. If the clone fails, say `Could not clone: <error>`, and ask the human to connect GitHub in Connect apps or make the repo public. Stop until it works.
2. Read `/workspace/gtm-team/bots/SETUP.md` and `/workspace/gtm-team/SETUP-GUIDE.md`. They are the source of truth for the room, the Board's tabs and columns, the Claude jobs and the routine times.
3. Keep a checklist in this chat. Update it after every step:

```
TEAM SETUP
[ ] 1 Playbook filled          [ ] 2 GTM Board linked
[ ] 3 Market Scout   [ ] 4 Pipeline Builder   [ ] 5 Content Desk
[ ] 6 Revenue Desk   [ ] 7 RevOps Scorekeeper
[ ] 8 GTM room       [ ] 9 Grok connectors
[ ] 10 Claude Code   [ ] 11 Dry run passed
```

## Step 1. Playbook

- If `/workspace/gtm-team/PLAYBOOK.md` still has template lines in brackets, run `day-one-setup` first.
- Then read every required section: What we sell, Who we sell to (titles), Words buyers use for us, Their pains, Top signals (keys), Never prospect, Claude jobs (the approver and the Claude runner).
- Show the human a short summary and ask: `Is this right? Reply "yes" or correct any line.`
- Ask who owns each bot's KPI and fill `## Owners`. One person may own several.
- Fix the draft with their corrections and post it again. Never write the file in /workspace/gtm-team yourself: the human commits and pushes it (`day-one-setup`, Hand the draft over).
- Done when every required section has real content, the human said yes and pushed it, and `git -C /workspace/gtm-team pull --ff-only` brought it to your copy.

## Step 2. GTM Board

Tell the human:
1. Download `board/GTM-Board.xlsx` from the repo.
2. Upload it to Google Drive and open it with Google Sheets (File, then Save as Google Sheets).
3. Share it as Editor with the bots' own Google account (one that holds nothing but the Board), and with the account Claude Code will use for Google Sheets.
4. Send me the link.

Then:
- If you have no `sheets_read_range` tool, Google Sheets is not connected. Ask: `Shall I install the Google Drive plugin from the plugin catalog?` On a yes, install it and bring up its connect card, and tell the human to sign in with the bots' Google account. Never Grok's Settings, Connect Apps, Google Drive: in our test it gave the bot no tool that writes a cell. Wait until you have `sheets_read_range` and `sheets_append_values`.
- Open the sheet. Check that all 9 tabs exist (Signals, Accounts, Contacts, Drafts, Replies, Claude Jobs, Runs, Scoreboard, Corrections) and that their headers match `bots/SETUP.md` exactly.
- Ask the human to paste the link under `## GTM Board` in `PLAYBOOK.md`, commit and push. Then pull and check the link is there. The other bots find the Board through it.
- Done when you can read every tab header.

## Steps 3 to 7. One bot at a time

For each bot, in the order of the checklist, give the human this, with the folder filled in:

```
In Grok Bot, create a new bot, then paste this into its chat:

Install yourself from my GTM team repo.
1. If /workspace/gtm-team does not exist, run: git clone <repo URL> /workspace/gtm-team
   Otherwise run: git -C /workspace/gtm-team pull --ff-only
2. Read /workspace/gtm-team/bots/<NN-folder>/PROFILE.md. That is your job, name and rules. Adopt it.
3. Save every SKILL.md in /workspace/gtm-team/bots/<NN-folder>/skills/ and in /workspace/gtm-team/bots/shared/skills/ as a skill named after its folder.
4. Create every routine in /workspace/gtm-team/bots/<NN-folder>/routines/ on the schedule at its top.
5. Your Playbook is /workspace/gtm-team/PLAYBOOK.md. Wherever a file says [YOUR ...], use the matching value from it.
6. Reply with a checklist: name, skills saved, routines created, connectors missing. Run nothing yet.
```

| Step | Folder | Bot |
|---|---|---|
| 3 | `02-market-scout` | Market Scout |
| 4 | `03-pipeline-builder` | Pipeline Builder |
| 5 | `04-content-desk` | Content Desk |
| 6 | `05-revenue-desk` | Revenue Desk |
| 7 | `06-revops-scorekeeper` | RevOps Scorekeeper |

Ask the human to paste the new bot's checklist back to you.
- Compare it with the folder: every skill in its `skills/` plus `propose-claude-job` saved, every file in `routines/` created.
- Name what is missing. Done when nothing is.

If a bot cannot run `git`, give the human the fallback: open the bot's folder on GitHub, paste `PROFILE.md` into the bot's chat as its instructions, then paste each `SKILL.md` (its own and `bots/shared/skills/propose-claude-job/SKILL.md`) and say `Save this as a skill called <name>`.

## Step 8. The GTM room

Ask the human to create one group chat called `GTM room` with you, Market Scout, Pipeline Builder, Content Desk, Revenue Desk and RevOps Scorekeeper. That is six bots, the most a Grok group chat holds. The human is in the room too: that is where they answer the 8:00 list.

Then:
- Post `Roll call: reply with your name and your next routine time.`
- Done when all five other bots answer. A bot that does not answer is not in the room. Say which one.

## Step 9. Grok connectors

Grok bots connect to three things only. Ask every bot in the room to list which of these it is missing:

```
MUST: X (built in), Google Sheets (the GTM Board: sheets_read_range and sheets_append_values)  -> missing: <list or none>
OPTIONAL: Slack (for the brief)                                                               -> missing: <list>
```

- Done when nothing under MUST is missing.
- A bot missing Google Sheets: in its own chat, the human says `Install the Google Drive plugin from the plugin catalog and bring up its connect card`, then signs in with the bots' Google account.
- If a bot says it has the inbox, calendar, CRM, a sending tool or a data tool connected, ask the human to disconnect it from Grok. Those connect to Claude Code (step 10), never to the bots: Market Scout reads strangers' posts all day, and nothing that reads untrusted text should hold the inbox or the CRM.
- Remind the human: keys go into connector settings, never into chat or the repo.

## Step 10. Claude Code

Claude Code runs on the human's own computer, in their copy of this repo. You cannot see it, so the human runs a check there and pastes the result.

Tell the human:
1. Clone the repo to your computer and open Claude Code in that folder.
2. Follow `.claude/README.md` to install Frontal's skills and connect Google Sheets, your inbox, calendar, CRM and any data tools to Claude Code.
3. In Claude Code, say `check my GTM setup` and paste its answer here.

Then:
- Check the answer says the GTM Board is readable and writable, and the Playbook names an approver and a Claude runner.
- Check that `B2` and `B3` on the Board's Start here tab now hold the check's date and its Routes off list. Claude Code wrote them; that is also the proof it can write to the Board.
- Note any route it says cannot run (a missing skill or tool). Those routes stay off: every bot reads `B3` before proposing a job and skips the routes named there until a new check clears them.
- Done when the Board is readable and writable from Claude Code. Missing routes are allowed, and listed.

## Step 11. Dry run

Post in the room: `Dry run for today. Do everything except writing to the Board. Report what you would write, which Claude jobs you would propose, and anything that failed.`

Collect the answers into one report:

```
DRY RUN
Market Scout: would write <n> signals, 3 X reply drafts, 1 signal-sweep job | failed: <...>
Pipeline Builder: would propose ...
...
Fix first: <the single most important failure>
```

- Done when no bot reports a failure in a MUST connector.
- Then tell the human: `Your team is live. Routines start tomorrow at 07:00. Your job: answer my 08:00 list, then say "run approved jobs" in Claude Code.`

## Rules

- One step per message. Never skip ahead because the human is in a hurry. A half-installed team fails quietly.
- Check, do not trust. A step is done when you have seen it work, not when the human says they did it.
- Never ask for API keys or passwords in chat.
- If the human stops midway, keep the checklist. When they come back, show it and continue from the first open step.
