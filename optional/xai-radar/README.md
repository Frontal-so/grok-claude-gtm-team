# Optional: the xAI script and the X radar

The GTM team does not need anything in this folder. The bots run on your Grok plan and Claude Code on your Claude plan. This folder is for people who want, on their own xAI API key:

- **a first draft of the Playbook**, from your website and X posts, before you create any bot;
- **the X radar on its own**, outside Grok Bot: people on X asking for what you sell, scored, with reply drafts, every weekday if you want.

Drafts only. Nothing here posts on X, replies or sends mail. If you set `SLACK_WEBHOOK_URL`, the radar posts each digest to that Slack channel by itself: setting it is your standing yes for that.

## What you need

- Node.js 22 or newer, and `npm install` once at the repo root.
- An xAI API key from [console.x.ai](https://console.x.ai). Copy `.env.example` to `.env` in this folder (git ignores it) and put the key there, or export `XAI_API_KEY` in your shell. Never commit a key.

## The setup script

```bash
node optional/xai-radar/bin/xai.js setup --url https://yourcompany.com --x yourhandle
```

| Flag | Does |
|---|---|
| `--dry-run` | Prints every prompt and calls nothing. No key needed. |
| `--apply` | Also writes `PLAYBOOK.md` at the repo root and `radar.config.json` in this folder, ready to commit. |
| `--days 14` | How far back to look on X for buyers. |
| `--out out` | Where the files go. |

You get, in `out/<company>/`:

| File | What it is |
|---|---|
| `PLAYBOOK.md` | A first draft of your Playbook. Proof is kept only from your own site, and only from pages the search cited; the rest is dropped and counted. When the API returns no citations at all, proof is kept and marked `not checked`. Check every line before you commit it. |
| `buyers.md`, `buyers.csv` | People on X who asked for what you sell, scored 0 to 100, with a public reply and a DM drafted. A buyer whose post link the API did not confirm is marked `link not verified`: open it before you use it. |
| `sequence.md` | A first three-email sequence built only from the Playbook. |
| `posts.md` | Five post ideas from what buyers said on X, with their source posts. |
| `bots/`, `<company>-gtm-team.zip` | The six bots' files with your details filled in. |

The cost it prints is a floor, not an estimate: xAI bills every X post a search returns, and the script only sees the ones the answer cites.

## The X radar

```bash
cp optional/xai-radar/radar.example.json optional/xai-radar/radar.config.json   # or let setup --apply write it
node optional/xai-radar/bin/xai.js radar --dry-run
node optional/xai-radar/bin/xai.js radar
```

`radar --help` lists its flags. `--routine` prints the same hunt as a plain Grok routine you can paste into a bot. The example config describes Acme Ledger, the repo's fictional company: replace every line with your own.

**Every weekday, on GitHub Actions (off until you turn it on):** copy `daily-gtm.yml` from this folder to `.github/workflows/daily-gtm.yml` in your copy of the repo, commit `radar.config.json`, and add the repo secrets `XAI_API_KEY` (required) and `SLACK_WEBHOOK_URL` (optional). It runs at 08:00 UTC, Monday to Friday, and keeps each digest as a run artifact.

## Real people

The radar finds real people's public posts. Treat what it finds as leads for you, not content: open the post before you reply, answer the question they asked, and never publish their names or words without asking them.
