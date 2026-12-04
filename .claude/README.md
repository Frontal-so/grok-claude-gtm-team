# Set up Claude Code for your GTM team

Your Grok bots propose work on the GTM Board. You approve it in the GTM room. Then, on your own computer, Claude Code does the approved work with Frontal's open Claude skills and writes the results back to the Board. This page sets up that last part. Most of the time goes into connecting your tools.

You do it once per computer. The Operator bot walks you here at step 10 of the team install and asks you to paste the result of step 5.

## 0. What you need

- **Claude Code**, installed and signed in with a claude.ai account ([install](https://code.claude.com/docs)). Sign in with your claude.ai account rather than an API key: connectors you add on claude.ai then show up in Claude Code by themselves, and an API-key login does not load them ([Claude Code docs: MCP](https://code.claude.com/docs/en/mcp)).
- **A paid Claude plan** (Pro, Max, Team or Enterprise) for the Google Sheets connector in step 3.
- **Your copy of this repo**, cloned to your computer.
- Python 3.9 or newer: gtm-guard runs on it, and without it the guard lets every call through. Check with `python3 --version`; on a Mac without it, `xcode-select --install` or python.org adds it. Node.js only if you want to rebuild the Board or run `node bin/gtm.js check`.

## 1. Open the repo in Claude Code

In a terminal, in your copy of the repo:

```bash
claude
```

Trust the folder when Claude Code asks. This repo's `.claude/settings.json` names Frontal's plugin marketplace, so Claude Code adds it when you trust the folder.

## 2. Install Frontal's plugins, gtm-guard first

Quit Claude Code (`/exit`) and run, in the same folder:

```bash
claude plugin marketplace add Frontal-so/go-to-market-orchestrator
claude plugin install gtm-guard@frontal-gtm --scope project --config mode=block-sends --config extra_servers=gmail,calendar
claude plugin install gtm-outbound@frontal-gtm --scope project
```

The first line is only needed if Claude Code did not add the marketplace in step 1; running it again does no harm.

- **gtm-guard** makes Claude stop before any call that looks like sending, launching a sequence, spending enrichment credits, changing CRM records or deleting data. `block-sends` refuses sends and deletes outright and asks before the rest. `extra_servers=gmail,calendar` adds Gmail and Google Calendar to the tools it watches: its built-in list covers sales tools, not your inbox, and Claude's Gmail connector can send mail. From gtm-guard 2.0.1, every Gmail and Calendar write asks or is refused; answering an invite counts as a send, since the organizer is told. If you installed it before 4 December 2026, run `claude plugin marketplace update frontal-gtm` and `claude plugin update gtm-guard@frontal-gtm --scope project`. It is a safety net that reads tool names, not a guarantee ([gtm-guard README](https://github.com/Frontal-so/go-to-market-orchestrator/blob/main/plugins/gtm-guard/README.md)).
- **gtm-outbound** brings the skills the routes run: lead enrichment, personalization, reply triage, meeting prep and pipeline review ([go-to-market-orchestrator](https://github.com/Frontal-so/go-to-market-orchestrator), MIT).

Never start Claude Code with `--dangerously-skip-permissions` for this repo. The guard's "ask" needs you there to answer.

## 3. Connect Google Sheets (the GTM Board)

Claude Code reads the approved jobs from the Board and writes the results back, so it needs to read and write cells in your sheet.

The route we document is Google's own Google Sheets MCP server, added to Claude as a custom connector ([Google: configure the Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers)):

1. In the Google Cloud console, follow Google's **Quick setup for personal use**: pick or create a project, create a **Web application** client, add the redirect URI `https://claude.ai/api/mcp/auth_callback`, tick **Use this client for an AI-powered agent**, and copy the client ID and secret. The console turns on the Workspace APIs for you.
2. In Claude (claude.ai or the desktop app): **Settings > Connectors > Add custom connector**. Server URL: `https://sheetsmcp.googleapis.com/mcp/v1`. Under **Advanced settings**, paste the client ID and secret. Sign in with the Google account that can edit the Board.
3. Back in Claude Code, run `/mcp` and check that the Sheets connector is listed and signed in.

Google made this server generally available on 24 November 2026 and says it can take up to 10 days to reach every account ([Sheets API release notes](https://developers.google.com/workspace/sheets/release-notes)). On a Google Workspace account, your admin may need to allow it.

We tested this connector on 4 December 2026, on a copy of the Board: it read a range, wrote a range, added rows and ran `check my GTM setup`. Its write tools (`update_values`, `append_values`) have no plain-text option: in our test `=1+1` came back as `2` (a live formula) and `2026-12-04T10:45` as `2026-12-04 10:45`. That is why the rules have Claude Code put an apostrophe before any value that begins with `=`, `+`, `-` or `@` (`bots/SETUP.md`, Rules). If a step on Google's page differs from this one, Google's page wins. Any other Sheets connector works too, as long as it can read a range, write a range and add rows: step 5 tells you whether yours can.

## 4. Connect your private tools

Your inbox, calendar, CRM, sending tools and data tools connect to Claude Code, never to a Grok bot. `bots/connectors.md` lists which route needs which tool. Connect only what you use; a route whose tools are missing stays off, and the bots stop proposing it.

- **Gmail and Google Calendar:** Claude's own connectors, in Claude under **Settings > Connectors** ([Claude: Google Workspace connectors](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors)). On Team and Enterprise plans an owner turns them on first.
- **Apollo, HubSpot, Attio, Salesforce, Instantly, Typefully** and more: the command and sign-in for each official MCP server are in Frontal's [MCP server guide](https://github.com/Frontal-so/go-to-market-orchestrator/blob/main/docs/mcp-servers.md), checked against each vendor's page.
- **Prospeo, LeadMagic, TheirStack, PredictLeads, Firecrawl, Exa:** follow the vendor's own MCP page. If gtm-guard does not know the server's name, add it to `extra_servers` (`claude plugin configure gtm-guard@frontal-gtm` shows the current value).
- **A LinkedIn data tool:** see [LinkedIn](#linkedin) below.

Keys go into each tool's connector settings, never into this repo, the Board, the Playbook or a chat. Prefer sign-in (OAuth) where the vendor offers it. Keep keyed servers at the default local scope, so they never land in a file you commit.

### LinkedIn

The team reads LinkedIn only here, in Claude Code, through a LinkedIn data tool, in the `signal-sweep` route. It looks for two things: LinkedIn posts where someone asks for a recommendation in your category (`li-ask`), and the people who commented on or liked the posts on your watchlist (`li-engager` for your posts and the voices your buyers follow, `li-competitor-engager` for competitors' posts). It never likes, comments, connects or messages anyone.

1. **Pick a tool Claude Code can call.** Two data platforms with their own hosted MCP server and sign-in, as their docs read on 4 December 2026. Neither MCP page promises LinkedIn data: that comes from the Actor or Phantom you pick, so check that it searches posts and returns a post's comments and reactions, without a LinkedIn login, before you add the `li-` keys.
   - **Apify**, server `https://mcp.apify.com` ([Apify docs](https://docs.apify.com/platform/integrations/mcp)). LinkedIn reading runs through Actors from Apify's Store: you need one that returns a post's comments and reactions, and one that searches posts.
   - **PhantomBuster**: `claude mcp add --transport http phantombuster https://mcp.phantombuster.com`, with an OAuth sign-in the first time ([PhantomBuster docs](https://hub.phantombuster.com/docs/mcp-server)). Its server runs and manages your Phantoms and offers "a curated set of capabilities", not the whole PhantomBuster API; the page does not say which Phantoms work through it.

   We have not tested either one with this team. We found no MCP server for Trigify, so this setup gives Claude Code no direct way to call it.
2. **Never your own LinkedIn account.** If a tool asks for a LinkedIn login or session cookie, do not give it yours or your founder's: pick a tool or an Actor that does not need one. LinkedIn says it does not permit third-party software that scrapes it, and that members who use such tools "risk having their accounts restricted or shut down" ([LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a1341387)). Read the tool's terms and LinkedIn's before you connect one. Whether you use one is your call.
3. **Tell gtm-guard its name.** Add the server's name to `extra_servers`, as for any data tool above. Claude also asks before the first credit-spending call of every run.
4. **Fill the Playbook.** Add `li-ask`, `li-engager` and, if you watch competitors, `li-competitor-engager` to `## Top signals`. List up to 10 profile or company page URLs under `## LinkedIn watchlist`: yours first (founder and company page), then competitors', then the voices your buyers follow. `li-ask` needs no watchlist; the two engager keys do, and `node bin/gtm.js check` says when one is missing.
5. **Check.** `check my GTM setup` (step 5) turns `signal-sweep` on once a tool for one of your keys is connected. It sees the server, not what your Actor or Phantom returns: the first sweep shows that, and a key the tool cannot serve comes back `failed` with the reason, never as nothing new. From then on Market Scout proposes one `signal-sweep` job a morning for the keys it cannot read itself. The LinkedIn rows come back to the Signals tab already scored (40 to 100, at most 10 a job), Market Scout sets their tier the next morning, Pipeline Builder turns them into research and LinkedIn-first sequences, and Content Desk reads their questions for post ideas.

To see a LinkedIn sweep before you connect anything, run the practice board (step 6): `linkedin.csv` stands in for the data tool.

## 5. Check

Start Claude Code in the repo and say:

```
check my GTM setup
```

It checks the plugins, the Playbook, the Board's tabs and columns, whether it can write to the Board, and which of the 9 routes can run with what you connected. It writes two cells on the Board's **Start here** tab (the check result, and the routes that are off) and prints a block starting `CLAUDE CODE CHECK`. Paste that block into the GTM room for the Operator.

Run it again whenever you connect or remove a tool.

## 6. Try it on the practice board

Before your first real run, say:

```
run approved jobs on the practice board
```

It runs on fictional rows in `examples/practice-board/` with no tools and no web: you see the confirm list, a chained research and sequence job, a reply triage, post drafts, and the jobs it refuses and why. Results go to `results/practice-board/`. Say `reset the practice board` to start over.

## 7. Every weekday

1. At 8:00 the Operator posts one numbered list in the GTM room. Answer it by number (`approve 1,3  skip 2`, or `approve jobs`).
2. Open Claude Code in the repo and say `run approved jobs`.
3. Claude shows the approved jobs and waits. Say `yes`, or name the ones to run. It asks again before anything that spends credits.
4. It writes the results to the Board and a receipt to the Runs tab. Drafts it made wait for your yes on the next list, or say `results` in the GTM room to get them now.

Do it by the time the Playbook sets under `## Claude jobs` (10:00 unless you change it). A job approved and not run shows up under FAILURES on the next list.

## Stop everything

Write `yes` in cell `B4` (Team paused) on the Board's Start here tab, or say `pause the team` in the GTM room. Every bot routine and every `run approved jobs` reads that cell first and does nothing while it says `yes`. Set it back to `no` yourself to resume: no bot clears it. To stop a run already going, press Esc in Claude Code; the next run marks that job failed with the reason. `bots/SETUP.md`, Stop everything, has the hard stop.

## What stays on your computer

`data/`, `output/` and `results/` hold the names, emails, replies and deal notes Claude Code works with. They are in `.gitignore`. Never commit them, and never paste them into an issue.

## What Claude Code never does here

It never sends an email or a message, posts, publishes, schedules, enrolls anyone in a sequence, launches or pauses a campaign, changes an ad budget, or creates, changes or deletes a CRM record. Each of those comes back as a draft on the Board, and you do it yourself after approving it. `.claude/routes.md` lists exactly what each kind of job does.
