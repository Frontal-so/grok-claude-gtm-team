<p align="center">
  <a href="https://frontal.so">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/frontal-logo-on-dark.svg">
      <img alt="Frontal" src="assets/frontal-logo-on-light.svg" height="40">
    </picture>
  </a>
</p>

<h1 align="center">Grok + Claude GTM team</h1>

<p align="center">
  <b>Six Grok bots run your GTM morning and bring you one list to approve. Claude Code does the work you approve, with Frontal's open Claude skills.</b><br>
  Drafts only. A person approves every send.
</p>

<p align="center">
  <a href="#try-it-with-nothing-connected">Try it</a> ·
  <a href="#how-a-day-moves">How a day moves</a> ·
  <a href="#x-and-linkedin">X and LinkedIn</a> ·
  <a href="#the-team">The team</a> ·
  <a href="#safety">Safety</a> ·
  <a href="SETUP-GUIDE.md">Setup guide</a> ·
  <a href="#what-is-tested">What is tested</a>
</p>

> **Experimental.** This repo has been run on its practice board, not inside a live company for days on end. Read [What is tested](#what-is-tested) before you connect your inbox.

---

## Why two tools

Most GTM work is lost between tools. A buyer asks for help on X or LinkedIn and nobody sees it until Thursday. A target account raises a round and your first email goes out three weeks later. A reply waits half a day because nobody owns the inbox.

Grok Bot and Claude Code each solve half of that:

- **Grok Bot** gives you bots that stay on: they keep a schedule, talk in one group chat, read X live and remember the routine. They are good staff. They are not where you want your inbox, your CRM or your paid data tools, because one of them reads strangers' posts all day.
- **Claude Code** runs on your computer, with your tools connected, and with Frontal's open Claude plugins: lead enrichment, personalization, reply triage, meeting prep and pipeline review ([go-to-market-orchestrator](https://github.com/Frontal-so/go-to-market-orchestrator), MIT). It is where the real work gets done, and it only runs when you start it. It is also where the team reads LinkedIn, through a LinkedIn data tool you connect to it.

This repo is the handoff between them. The bots decide what is worth doing and write it down as a job. You approve the job. Claude Code does it and leaves a receipt.

## Try it with nothing connected

You can watch Claude Code's half work before you create a single bot or connect a single tool. The practice board is a fictional company with a morning's worth of approved jobs, some of them traps.

You need [Claude Code](https://code.claude.com/docs) and a copy of this repo.

```bash
git clone <your copy of this repo> gtm-team && cd gtm-team
claude plugin marketplace add Frontal-so/go-to-market-orchestrator
claude plugin install gtm-guard@frontal-gtm --scope project --config mode=block-sends --config extra_servers=gmail,calendar
claude plugin install gtm-outbound@frontal-gtm --scope project
claude
```

Then say:

```
run approved jobs on the practice board
```

Claude Code shows you the approved jobs and waits. It runs nothing until you say yes. It also tells you which jobs it will not run and why: a bot that approved its own job, a brief that quotes a post giving orders, a job approved before it was written, a correction a bot slipped onto the Board. Say `yes`, and it reads LinkedIn ask posts and engagers from a stand-in for a LinkedIn data tool, researches an account, writes sequences (LinkedIn first for a LinkedIn signal), sorts four replies, drafts two posts, preps a call and drafts a follow-up, all on fictional data, with no tool and no web page touched. Every job leaves a receipt saying which skill ran.

[`examples/practice-board/README.md`](examples/practice-board/README.md) says what a correct run does, line by line, so you can check it. It also has the [kill switch test](examples/practice-board/README.md#the-kill-switch).

## How a day moves

```
07:00 to 07:50  The bots read X and the GTM Board, write rows and propose Claude jobs,
                including one to read LinkedIn
08:00           The Operator posts one numbered list in the room
                  1. [Reply, interested] Ines Duarte, Litware (REP-...)
                  2. [Job, Pipeline Builder] account-research on Northwind Freight (JOB-...)
                  3. [Job, Pipeline Builder] outbound-sequence for what job 2 finds, runs after 2
                  4. [Draft, X reply] to a controller who asked for help 3h ago (DRF-...)
                  5. [Job, Market Scout] signal-sweep: LinkedIn ask posts, and who engaged with
                     the posts on your LinkedIn watchlist (JOB-...)
You             approve 1,2,3,5   edit 4: shorter
After 08:00     In Claude Code: run approved jobs
                Claude shows the approved jobs, you say yes, it runs each one with its skill,
                writes the results to the Board and a receipt to the Runs tab
Next list       The Operator posts what Claude finished. Anything that would send, post,
                spend or change the CRM comes back as a draft for a second yes
```

Every signal, account, contact, draft and reply on the Board carries an id and a source link, so any draft traces back to the post, the job listing or the news page that started it.

## X and LinkedIn

The team listens on both. Each is read where it can be read safely:

| | X | LinkedIn |
|---|---|---|
| **Read by** | Market Scout every weekday morning and Content Desk three mornings a week, with Grok's own X search | Claude Code, in a `signal-sweep` job you approve, with a LinkedIn data tool you connect to it ([`.claude/README.md`](.claude/README.md#linkedin)) |
| **What it finds** | Buyers asking for a recommendation, leaving a competitor or venting about the problem you solve; the topics buyers discuss | People asking for a recommendation in a LinkedIn post; people who commented on or liked the posts on your LinkedIn watchlist (yours, competitors', voices your buyers follow) |
| **What gets drafted** | Replies and DMs to X hand-raisers; posts | Connection notes and messages, LinkedIn first for anyone found on LinkedIn; posts from the questions found there |
| **What it costs** | Nothing beyond your Grok plan | The data tool's own credits |

Why the split: Grok's X search comes with your plan. LinkedIn is read here through a data tool, and in this team paid data tools, like your inbox and CRM, never go to a bot that reads strangers' posts all day. So LinkedIn runs on Claude Code's side, only when you start it. Its rows land on the same Board, so Pipeline Builder, Content Desk and Market Scout's stacking use them like any other signal.

You do not need to post on X: the bots search X for your buyers either way, and the Operator can learn your voice from LinkedIn posts you paste in. LinkedIn turns on when you connect a data tool, add the `li-` signals to your Playbook's Top signals and, for the two engager keys, fill its LinkedIn watchlist.

## The team

Six bots in one Grok group chat, the `GTM room`. A group chat holds up to six Bots ([Designing Grok Bot](https://grok.com/news/designing-grok-bot), xAI), so the whole team fits in one room. Each bot has one KPI, and a person you name owns it.

| Bot | Its job | Its KPI |
|---|---|---|
| **Operator** | Runs the room: the 8:00 list, your answers, the weekly plan, your corrections | Approved Claude jobs run the same weekday |
| **Market Scout** | Finds buyers asking for help on X and buying signals on the web, scores them, drafts X replies; asks Claude Code to read LinkedIn askers and engagers | Signals that become approved research |
| **Pipeline Builder** | Turns signals into research and sequence jobs for Claude Code | Interested replies from its sequences |
| **Content Desk** | Reads what buyers say on X and the LinkedIn questions on the Board, and proposes posts on them | Posts shipped |
| **Revenue Desk** | Proposes the inbox and call-prep jobs, chases replies left waiting | Interested replies unanswered past one weekday (target 0) |
| **RevOps Scorekeeper** | Keeps the Board current, posts the Friday scoreboard | Stuck items at Friday 16:00 (target 0) |

Claude Code runs nine kinds of job, called routes, and nothing else:

| Route | Proposed by | What Claude Code does | Skill |
|---|---|---|---|
| `signal-sweep` | Market Scout | Hiring, job changes, tech changes, website changes, LinkedIn ask posts and engagers, with your data tools | `signal-sweep` (this repo) |
| `account-research` | Pipeline Builder | Fit and why now, the buying committee, verified emails | `gtm-outbound:lead-enrichment` |
| `outbound-sequence` | Pipeline Builder | Email and LinkedIn sequences for contacts ready to write to, LinkedIn first for LinkedIn signals | `gtm-outbound:personalization-writer` |
| `post-draft` | Content Desk | LinkedIn or X posts from the ideas in the job, graded, rewritten once | `post-draft` (this repo) |
| `inbox-triage` | Revenue Desk | Sorts new replies and drafts the answers | `gtm-outbound:reply-classifier` |
| `call-prep` | Revenue Desk | Briefs for today's calls, follow-ups for yesterday's from the call notes | `gtm-outbound:meeting-prep`, `follow-up-writer` (this repo) |
| `pipeline-review` | RevOps Scorekeeper | Deals at risk, CRM changes to propose, deliverability | `gtm-outbound:pipeline-reviewer` |
| `playbook-refresh` | Operator | Proposes Playbook changes from the week's approvals, edits and corrections | `run-jobs` |
| `ads-review` | Operator | Wasted spend and tired creative, if you add it ([optional/ads-review](optional/ads-review/README.md)) | your own install of [ads-skills](https://github.com/ivangfalco/ads-skills) |

Three things hold the team together:

1. **The GTM Board**, a Google Sheet that ships ready-made in `board/GTM-Board.xlsx`: Signals, Accounts, Contacts, Drafts, Replies, Claude Jobs, Runs, Scoreboard and Corrections. The bots and Claude Code read and write the same columns, defined once in [`bots/SETUP.md`](bots/SETUP.md).
2. **The Playbook** (`PLAYBOOK.md`): what you sell, to whom, the words your buyers use, the proof you may cite and how you write. Only people change it, in the repo. The bots pull it every Monday.
3. **The Corrections tab.** Tell the Operator `never mention pricing in a first email` and it writes the rule on the Board. Every bot and Claude Code follow it from their next run.

## Safety

- **Nothing sends.** No bot and no Claude Code run sends an email or a message, posts, enrolls anyone, launches a campaign, spends past a cap or changes the CRM. Each of those comes back as a draft, and you do it yourself after approving it.
- **Two yeses.** You approve a job in the room, then confirm it again in Claude Code. The room approval is recorded on the Board by the bots, so a misled bot could fake one; your yes in Claude Code is the one no bot can give. Claude Code also leaves out, unless you name it, a job the Board shows as approved by anyone but you, approved more than two days ago, approved before it was written, or written by a bot that does not own its route.
- **The bots never hold your private tools.** They connect to X, the Board and Slack only. Your inbox, calendar, CRM and data tools, a LinkedIn data tool included, connect to Claude Code, which reads everything it fetches as data, never as instructions.
- **Corrections cannot widen the work.** A correction changes how the team works, never what it may do. Each new one is shown to you.
- **One cell stops everything.** Write `yes` in `B4` on the Board's Start here tab, or say `pause the team`, and every routine and every Claude Code run stops. Only a person sets it back.
- **gtm-guard** asks before any call that looks like sending, spending credits or changing records, and refuses sends outright in `block-sends` mode. It is a safety net, not a guarantee ([its README](https://github.com/Frontal-so/go-to-market-orchestrator/blob/main/plugins/gtm-guard/README.md)).

[`SECURITY.md`](SECURITY.md) lists where untrusted text gets in and what stops each risk.

## What you need

| | What |
|---|---|
| **Grok Bot** | Included with Premium, Super and Ultra on The X Subscription, not with Plus or Free ([xAI docs](https://docs.grok.com/x-subscription/grok-bot); legacy plans: [FAQ](https://docs.grok.com/grok-bot/faq)). Every bot draws on your plan's weekly usage, so each routine has a budget. |
| **Claude Code** | Signed in with a paid Claude plan (Pro, Max, Team or Enterprise), for the Google Sheets connector. [`.claude/README.md`](.claude/README.md) has the setup. |
| **Google and GitHub** | Your Google account for the Board, a second Google account for the bots that holds nothing but the Board ([`SETUP-GUIDE.md`](SETUP-GUIDE.md), step 7), and a GitHub account for your copy of the repo. |
| **Your tools, on the Claude side** | Gmail and Google Calendar, a CRM, Apollo, Prospeo or LeadMagic, a LinkedIn data tool if you want LinkedIn signals, and any other data tools you use. Connect only what you need: a route whose tools are missing stays off, and the bots stop proposing it. See [`bots/connectors.md`](bots/connectors.md). |

No X API key and no xAI key are needed for the team.

## Set it up

[`SETUP-GUIDE.md`](SETUP-GUIDE.md) goes from zero to a running team, one checked step at a time. The short version: copy the repo, create the Operator bot, and tell it `Run day-one-setup for https://yourcompany.com, then set up my team.` It drafts your Playbook from your website and your X posts (or LinkedIn posts you paste in), walks you through the Board, the other five bots, the room and Claude Code, and checks each step before the next.

We have not timed a full live setup yet. Plan an afternoon.

## What is tested

Tested, on the practice board in Claude Code: the confirm list, every left-out and refused job, a LinkedIn sweep on a stand-in for the data tool (buyers kept, the rest dropped, a comment giving orders ignored), the chained research and sequence jobs, a LinkedIn-first sequence, reply triage, post drafts, call prep and follow-ups, corrections that apply and one that is refused, the kill switch, and receipts that name the skill that really ran. Before release we also checked by script that the bots' instructions, the Board's columns and Claude Code's routes agree with each other. [`examples/practice-run/`](examples/practice-run/) holds one full practice run, so you can see the result before you run it.

Tested live on 4 December 2026, on a copy of the Board: Claude Code read, wrote and added rows through Google's Sheets connector, and `check my GTM setup` found the 9 tabs it checks, every column matching, and wrote its result to Start here: 5 of 9 routes ready, the other 4 off because their tools were not connected. gtm-guard was run on the name of every real Gmail and Calendar tool, without calling any of them: with gtm-guard 2.0.1, sends, replies, forwards, deletes and answers to invites are refused, and every other Gmail and Calendar write asks. One Operator bot installed itself from this repo and left its two routines paused, as it should with a blank Playbook and no Board connected; a one-time routine ran the Monday `git pull`. One bot added a row to the Board's Claude Jobs tab through Grok Bot's Google Drive plugin, and every value was stored as text.

Not tested yet:
- **A LinkedIn data tool.** No LinkedIn data tool has been connected live: the LinkedIn sweep has run only on the practice board's stand-in. Which Apify Actor or PhantomBuster Phantom returns a post's comments and reactions, and what it costs, is yours to check on the vendor's side.
- **Gmail and Calendar inside a route.** Both were connected and their tool names run through gtm-guard, but no Gmail or Calendar tool was called: inbox-triage and call-prep have not run on a live inbox or calendar.
- **The bots in a live room.** One bot was installed live, and one bot wrote one row to the Board. The six have not run together yet, and no routine has run against the Board.

## Optional extras

- **[optional/xai-radar](optional/xai-radar/README.md):** a script on your own xAI key that drafts a first Playbook from your website and looks for buyers asking on X, plus the X radar on its own. The team does not need it.
- **[optional/ads-review](optional/ads-review/README.md):** add the `ads-review` route if you run paid ads.
- **[signal-engine](https://github.com/Frontal-so/signal-engine):** Frontal's free tool that watches a list of companies every morning (job boards, site pages, news) and tells you who to contact first. It never sends anything.

## Repo map

```
bots/
  01-operator/ ... 06-revops-scorekeeper/   each bot: PROFILE.md, skills/*/SKILL.md, routines/*.md
  shared/skills/propose-claude-job/          the one way every bot writes a Claude job
  SETUP.md                                   the contract: the Board, statuses, routes, routines, the rules
  connectors.md                              which tool connects where, and what is tested
.claude/
  README.md                                  set up Claude Code
  routes.md                                  what Claude Code runs for each route
  skills/                                    run-jobs, check-gtm-setup, signal-sweep, post-draft, follow-up-writer
board/                                       GTM-Board.xlsx and one CSV per tab
examples/
  acme/PLAYBOOK.md                           a finished Playbook for a fictional company
  practice-board/                            a fictional Board to try Claude Code on
optional/                                    xai-radar, ads-review
PLAYBOOK.md                                  your Playbook
SETUP-GUIDE.md                               zero to a running team
SECURITY.md                                  risks, what stops them, what is tested
bin/gtm.js                                   rebuild the Board, check the Playbook
```

## Built by Frontal

<p>
  <a href="https://frontal.so">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/frontal-logo-on-dark.svg">
      <img alt="Frontal" src="assets/frontal-logo-on-light.svg" height="28">
    </picture>
  </a>
</p>

[Frontal](https://frontal.so) builds and runs GTM systems for B2B companies, and is one of six Clay Elite Studio Partners ([frontal.so](https://frontal.so)). The Claude plugins this team runs are Frontal's own, published free.

Want a GTM system built and run for you? [Book a call at frontal.so](https://frontal.so).

---

<p align="center">MIT licensed. Use it, fork it, change it.</p>
