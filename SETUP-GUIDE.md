<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/frontal-logo-on-dark.svg">
    <img alt="Frontal" src="assets/frontal-logo-on-light.svg" height="36">
  </picture>
</p>

# Setup guide: from zero to a running GTM team

This guide takes you from nothing to six Grok bots and Claude Code working your GTM every weekday morning. Follow it top to bottom. Each step ends with what "done" looks like.

**Time:** we have not timed a full live setup yet. Plan an afternoon: most of it goes on creating the bots and connecting your tools to Claude Code.

**Experimental.** Read the README's [What is tested](README.md#what-is-tested) first. To see Claude Code's half work before you start, run the [practice board](README.md#try-it-with-nothing-connected).

**Contents**
0. [Before you start](#0-before-you-start)
1. [Copy the repo](#1-copy-the-repo)
2. [Create the Operator](#2-create-the-operator)
3. [Write your Playbook](#3-write-your-playbook)
4. [Set up the GTM Board](#4-set-up-the-gtm-board)
5. [Install the other five bots](#5-install-the-other-five-bots)
6. [Make the GTM room](#6-make-the-gtm-room)
7. [Connect the bots' tools](#7-connect-the-bots-tools)
8. [Set up Claude Code](#8-set-up-claude-code)
9. [Dry run](#9-dry-run)
10. [Your first real morning](#10-your-first-real-morning)
11. [Daily use](#11-daily-use)
12. [Troubleshooting](#12-troubleshooting)
13. [Updating the team](#13-updating-the-team)

> **Fastest way:** do steps 1 and 2, then tell the Operator
> `Run day-one-setup for https://yourcompany.com, then set up my team.`
> It walks you through steps 3 to 9 one at a time and checks each one before moving on. The steps below are what it will ask of you.

---

## 0. Before you start

| You need | Notes |
|---|---|
| **Grok Bot** | Included with Premium, Super and Ultra on The X Subscription. Plus and Free do not include it ([xAI docs](https://docs.grok.com/x-subscription/grok-bot), read 3 December 2026). Older plans linked through Cursor have their own rules: see the [Grok Bot FAQ](https://docs.grok.com/grok-bot/faq). |
| **Claude Code** | Installed and signed in with a paid Claude plan (Pro, Max, Team or Enterprise). Sign in with your claude.ai account, not an API key, so the connectors you add on claude.ai load in Claude Code. [`.claude/README.md`](.claude/README.md), step 0. |
| A **GitHub** account | Free. Your copy of the repo lives there, and your bots clone it. |
| Two **Google** accounts | Yours, which owns the GTM Board sheet, and a new one for the bots that holds nothing but the Board (step 7 says why). Gmail and Calendar connect to Claude Code, not to the bots. |
| Your **website**, and your **X handle** if you post on X | The Operator drafts your Playbook from them. No X account? It asks you to paste 5 to 10 of your LinkedIn posts instead. |
| For LinkedIn signals: a **LinkedIn data tool** (optional) | Apify or PhantomBuster, connected to Claude Code, not to a bot ([`.claude/README.md`](.claude/README.md#linkedin)). Without one the team still works; LinkedIn stays off. |

**No API key is needed for the bots.** X search and the AI come with your Grok plan. You never need an X API key.

---

## 1. Copy the repo

1. Open this repo on GitHub and click **Use this template**, then **Create a new repository**.
2. Choose **Private** (recommended: your Playbook will describe your company) or Public.
3. If you chose Private, open **Grok, then Connect apps, then GitHub** and connect it, so your bots can clone the repo.
4. Clone it to your own computer too. Claude Code works in that copy.

**Done when:** you have `https://github.com/YOU/YOUR-REPO`, and a copy on your computer.

---

## 2. Create the Operator

In Grok Bot, create a new bot and paste this into its chat. Put your repo URL in line 1:

```
Install yourself from my GTM team repo.
1. If /workspace/gtm-team does not exist, run: git clone https://github.com/YOU/YOUR-REPO /workspace/gtm-team
   Otherwise run: git -C /workspace/gtm-team pull --ff-only
2. Read /workspace/gtm-team/bots/01-operator/PROFILE.md. That is your job, name and rules. Adopt it.
3. Save every SKILL.md in /workspace/gtm-team/bots/01-operator/skills/ and in /workspace/gtm-team/bots/shared/skills/ as a skill named after its folder.
4. Create every routine in /workspace/gtm-team/bots/01-operator/routines/ on the schedule at its top.
5. Your Playbook is /workspace/gtm-team/PLAYBOOK.md. Wherever a file says [YOUR ...], use the matching value from it.
6. Reply with a checklist: name, skills saved, routines created, connectors missing. Run nothing yet.
```

**Done when:** it replies with its name, 5 saved skills (team-install, day-one-setup, morning-brief, playbook-keeper, propose-claude-job) and 2 routines (the weekday 8:00 brief and the Monday 7:30 plan).

**If the clone fails,** see [Troubleshooting: the bot can't clone the repo](#the-bot-cant-clone-the-repo).

---

## 3. Write your Playbook

The Playbook (`PLAYBOOK.md`) is the file every bot and Claude Code read before every run: what you sell, who you sell to, the words your buyers use, their pains, your competitors, the proof you may cite, your voice, your top signals, who approves the 8:00 list and who owns each bot's KPI.

Only people change it, in the repo. The bots keep a copy and pull it every Monday. A bot never edits it, because a local edit would stop that pull.

**Option A: the Operator drafts it.** Tell it:
```
Run day-one-setup for https://yourcompany.com
```
It reads your site and your X posts (or asks you to paste your LinkedIn posts if you have no X handle), asks for your LinkedIn watchlist, and posts the whole Playbook in the room as one block, with gaps marked `unknown, please fill in`. Check every line, then put it in your repo: on GitHub, open `PLAYBOOK.md`, click the pencil, paste the block, and **Commit changes**. Tell the Operator `pushed`. It pulls and reads the file back.

**Option B: the optional xAI script drafts it.** You need Node.js 22+ and an xAI API key. See [optional/xai-radar](optional/xai-radar/README.md):
```bash
npm install
node optional/xai-radar/bin/xai.js setup --url https://yourcompany.com --x yourhandle --apply
git add PLAYBOOK.md && git commit -m "Our Playbook" && git push
```

**Then check it:**
- Read every line and fix anything wrong. The bots and Claude Code claim nothing that isn't in it.
- Add proof (client results, numbers) only if it is public and true, each with its link.
- Fill `## Claude jobs` (who approves the 8:00 list, who starts Claude Code) and `## Owners` (who owns each bot's KPI). One person can do all of it.
- For LinkedIn: pick `li-ask`, `li-engager` and `li-competitor-engager` under `## Top signals` if your buyers are there, and list up to 10 profile or company page URLs under `## LinkedIn watchlist`. They run once a LinkedIn data tool is connected (step 8).
- With Node installed, run `npm install` once, then `node bin/gtm.js check`. Every section shows `ok`, `MISS` (a bot needs it) or `todo` (nice to have).

`examples/acme/PLAYBOOK.md` shows a finished Playbook for a fictional company.

**Done when:** the Playbook is pushed and no section shows `MISS`, apart from GTM Board, which you fill in step 4.

---

## 4. Set up the GTM Board

The GTM Board is the Google Sheet where the bots and Claude Code pass work to each other.

1. Download **`board/GTM-Board.xlsx`** from your repo.
2. Upload it to **Google Drive**, open it, and choose **File, then Save as Google Sheets**.
3. **Share** it as Editor with the bots' Google account (step 7), and with the Google account Claude Code will use for Google Sheets.
4. Paste its link under `## GTM Board` in `PLAYBOOK.md`, commit and push. Tell the Operator `pushed`.

It already has the 9 tabs (Signals, Accounts, Contacts, Drafts, Replies, Claude Jobs, Runs, Scoreboard, Corrections) with the right columns, and a **Start here** tab. Don't rename tabs or columns, because the bots and Claude Code read them by name. Don't add sample rows: an empty tab is correct on day one.

**Done when:** the Operator can open the sheet and read all 9 tab headers.

---

## 5. Install the other five bots

For each row, create a new bot and paste the same message as step 2, with **`01-operator`** replaced by that bot's folder:

| # | Folder | Bot | What it does |
|---|---|---|---|
| 1 | `02-market-scout` | Market Scout | Buyers asking for help on X, buying signals on the web, scored; X reply drafts; asks Claude Code to read LinkedIn |
| 2 | `03-pipeline-builder` | Pipeline Builder | Turns signals into research and sequence jobs for Claude Code |
| 3 | `04-content-desk` | Content Desk | Reads what buyers say on X and the LinkedIn questions on the Board, and proposes posts on them |
| 4 | `05-revenue-desk` | Revenue Desk | Proposes the inbox and call-prep jobs, chases replies left waiting |
| 5 | `06-revops-scorekeeper` | RevOps Scorekeeper | Keeps the Board current, posts the Friday scoreboard |

Paste each bot's checklist reply to the Operator. It checks that every skill and routine was saved.

**Done when:** all six bots exist and each checklist matches its folder.

---

## 6. Make the GTM room

Create one Grok group chat called `GTM room` with all six bots, and you. A group chat holds up to six Bots ([Designing Grok Bot](https://grok.com/news/designing-grok-bot), xAI), so the whole team fits in one room. This is where the bots post their handoffs and where you answer the 8:00 list.

Post: `Roll call: reply with your name and your next routine time.`

**Done when:** all six bots answer.

---

## 7. Connect the bots' tools

The bots connect to three things only:

| Priority | Tool | Why |
|---|---|---|
| **Built in** | X search (comes with Grok, nothing to connect) | Market Scout and Content Desk search it for buyers, whether or not you post on X |
| **Must** | Google Sheets, through Grok Bot's Google Drive plugin | The GTM Board |
| **Optional** | Slack | The 8:00 brief in Slack too |

**How the bots get the Board.** In a bot's chat, say `Install the Google Drive plugin from the plugin catalog and bring up its connect card.` Click **Connect** on the card and sign in with the bots' Google account. Then ask each bot whether it has the tools `sheets_read_range` and `sheets_append_values`; a bot without them gets the same message in its own chat. Use the plugin, not Grok's **Settings, then Connect Apps, then Google Drive**: in our test (4 December 2026) that connector gave the bot five file tools, and none of them could write a cell.

**Why the bots get their own Google account.** The plugin asks for full access to the Google Drive of the account you sign in with, and it comes with tools to share and delete files. Market Scout reads strangers' posts all day. Signed in with an account that holds nothing but the Board, a misled bot cannot reach any of your files except the Board you shared with it, and taking that account off the Board's sharing cuts the bots off from it ([bots/SETUP.md](bots/SETUP.md), Stop everything).

Your inbox, calendar, CRM, sending tools and data tools connect to Claude Code (step 8), never to a bot. Market Scout reads strangers' posts all day, and nothing that reads untrusted text should also hold your inbox or your CRM. If a bot says it has one of them connected, disconnect it from Grok. Details: [bots/connectors.md](bots/connectors.md).

Keys go into each connector's settings, **never into a chat or the repo**.

**Done when:** no bot is missing a Must.

No bot connects to LinkedIn: LinkedIn is read by Claude Code, with a data tool (step 8).

---

## 8. Set up Claude Code

Claude Code does the jobs you approve, on your computer, with Frontal's open Claude plugins. Follow [`.claude/README.md`](.claude/README.md). In short:

1. Install Frontal's plugins, gtm-guard first.
2. Connect Google Sheets, so Claude Code can read and write the Board.
3. Connect your private tools: Gmail and Calendar, your CRM, your data tools, a LinkedIn data tool if you want LinkedIn signals ([LinkedIn](.claude/README.md#linkedin)). Only what you use.
4. In Claude Code, say `check my GTM setup`. It writes the result and the routes that are off to the Board's Start here tab, and prints a block starting `CLAUDE CODE CHECK`. Paste that block into the GTM room for the Operator.
5. Say `run approved jobs on the practice board` once, to see a full run on fictional data before your first real one.

A route whose tools are missing stays off, and the bots stop proposing it until a new check turns it on.

**Done when:** the check says the Board is readable and writable, and the Operator has the block.

---

## 9. Dry run

Tell the Operator:
```
Dry run for today. Do everything except writing to the Board. Report what you would write, which Claude jobs you would propose, and anything that failed.
```
Each bot reports what it would do and anything that failed. The Operator sums it up with **one thing to fix first**.

**Done when:** no bot reports a failure in a Must tool.

---

## 10. Your first real morning

The routines start on the next weekday:

| Time (weekdays) | What happens |
|---|---|
| 07:00 | Market Scout: buyers asking on X and signals on the web, scored, to Signals; X reply drafts; a `signal-sweep` job for the signals that need a data tool, LinkedIn included |
| 07:20 | Pipeline Builder: `account-research` and `outbound-sequence` jobs from the new signals |
| 07:40 Mon, Wed, Fri | Content Desk: one `post-draft` job with three ideas, from X and the LinkedIn rows on Signals |
| 07:50 | Revenue Desk: the day's `inbox-triage` and `call-prep` jobs; chases interested replies still unanswered |
| 08:00 | Operator: **one numbered list** for you |
| After 08:00 | You, in Claude Code: `run approved jobs` (the `signal-sweep` job reads LinkedIn; its rows feed the next morning's research) |
| 18:00 | RevOps Scorekeeper: what is stuck on the Board |
| Monday 07:30 | Operator: the week's plan and budgets |
| Friday 16:00 | RevOps Scorekeeper: the scoreboard, one KPI per bot |

On Mondays each bot's first routine pulls the repo, so a Playbook change you pushed reaches every bot that week.

**Check after the first morning:**
- The GTM Board has new rows with ids and source links.
- The handoff lines appear in the GTM room.
- The 8:00 list arrives, and `run approved jobs` shows the jobs you approved.

---

## 11. Daily use

Your part is one answer and one command a day.

**1. Answer the 8:00 list in the room:**
```
approve 1,2,4   edit 3: shorter, drop the second question   skip 5
```
- **Approve:** the draft is ready for you to send, or the job is ready for Claude Code. No bot sends anything.
- **Edit:** the draft or the job's brief is changed and approved.
- **Skip:** dropped.
- `approve jobs` approves every Claude job on the list. `results` shows what Claude finished since the last list. `sent 1,3` tells the team you sent those yourself.

**2. In Claude Code, say `run approved jobs`.** It shows the approved jobs and waits for your yes. It asks again before anything that spends credits. The drafts it makes come back on the next list, or say `results` in the room to get them now.

**Correcting the team:** say what's wrong in the room, for example `Never mention pricing in a first email.` The Operator writes the rule on the Board's **Corrections** tab and says which bots it affects. Every bot and Claude Code follow it from their next run. A correction changes how the team works, never what it may do: it cannot make anyone send, spend or contact someone new. Each new correction appears in the next 8:00 list; say `drop COR-...` to remove one.

**Stop everything:** say `pause the team`, or write `yes` in `B4` on the Board's Start here tab. Every routine and every Claude Code run stops. Only you set it back to `no`, in the sheet.

**Every Monday** the Operator proposes the week's plays and budgets; your `go` saves them in Start here `B5`, and every bot works to them from its next run. **Every Friday** the scoreboard reports each bot's KPI to its owner, with a keep, fix or cut verdict.

---

## 12. Troubleshooting

### The bot can't clone the repo
Grok Bot runs on a cloud computer with a command line, but cloning may be blocked for your account or repo.

1. If the repo is private, check that GitHub is connected in **Connect apps**. Or test with a public copy.
2. If `git` still doesn't work, install by hand:
   - open the bot's folder on GitHub
   - paste `PROFILE.md` into the bot's chat as its instructions
   - for each `skills/<name>/SKILL.md`, and for `bots/shared/skills/propose-claude-job/SKILL.md`, paste it and say `Save this as a skill called <name>`
   - for each routine file, paste it and say `Create this routine`
3. Without the repo on its computer, a bot cannot read the Playbook file or pull it on Mondays. Paste your `PLAYBOOK.md` to it, and paste it again after every change.

### "Playbook pull failed" on a Monday
The bot keeps its old copy and says why. The usual cause is a file changed on the bot's computer. Tell the bot: `Show git -C /workspace/gtm-team status`, then, if the only changes are ones you do not need, `Discard the local changes in /workspace/gtm-team and pull again`.

### A bot didn't act on a handoff
Handoff lines in the room are a signal, not the only trigger. Every bot also runs on its own schedule and reads the GTM Board, so work still moves at the next routine time. If a bot keeps missing work, check that its routine exists and that it can open the sheet.

### Claude Code says the Board is not readable
Say `check my GTM setup`. It names what is missing: the Sheets connector, the sign-in, or the link in the Playbook. See [`.claude/README.md`](.claude/README.md), step 3.

### "No new signals" every day
- Check the bot's run report. A failed search must show as `failed`, not as a quiet day.
- Make sure the Playbook's buyer words and pains are short and common, the way people actually type on X.
- Signals that need a data tool (hiring, job changes, LinkedIn ask posts and engagers) come from `signal-sweep` jobs in Claude Code. If that route is off, `check my GTM setup` says which tool to connect.
- No LinkedIn rows: check that a LinkedIn data tool is connected, that the `li-` keys are under `## Top signals`, and that `## LinkedIn watchlist` has URLs (`node bin/gtm.js check` flags an engager key with no watchlist).
- Real hand-raisers are rare: a few strong ones a week beats a padded list.

### Usage runs out before Friday
Every bot draws on your plan's weekly usage ([Grok Bot FAQ](https://docs.grok.com/grok-bot/faq)). In the Playbook's `## Budgets`, lower the per-run caps, or pause Content Desk first.

### Drafts claim something untrue
Correct it once in the room: the Operator adds a correction. Then check that the Playbook's Proof section has only real, public facts.

### Something else
Ask the Operator: `What failed in the last run, and why?` Every bot reports failures by name. In Claude Code, the Runs tab has a receipt for every job: the skill that ran, the checks and the error.

---

## 13. Updating the team

1. Edit your repo, or pull updates from the original repo into it, then push.
2. The bots pull the repo on Mondays. That updates the files, but a bot keeps the skills and routines it saved at install. After a change to a bot's folder, tell that bot:
   ```
   Pull /workspace/gtm-team and reload your profile, skills and routines from your folder.
   ```
3. After editing `bots/SETUP.md` (the Board's columns), rebuild the sheet file with `node bin/gtm.js board` and add any new columns to your Google Sheet.

---

<p align="center">
  Built by <a href="https://frontal.so">Frontal</a>. Want a GTM system built and run for you? <a href="https://frontal.so">Talk to us</a>.
</p>
