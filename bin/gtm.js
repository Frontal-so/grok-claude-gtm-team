#!/usr/bin/env node
// GTM team CLI: the Board and the Playbook check. Needs Node 22+ and no API key.
//   node bin/gtm.js board    rebuild the GTM Board from bots/SETUP.md
//   node bin/gtm.js check    check PLAYBOOK.md section by section
// The xAI setup script and the X radar moved to optional/xai-radar/.
import { parseArgs } from "node:util";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const BOTS_DIR = join(ROOT, "bots");

const HELP = `GTM team: six Grok bots and Claude Code on one GTM Board.

  gtm board [--out board]
      Builds the GTM Board: GTM-Board.xlsx (upload to Google Drive, it opens with every tab)
      plus one CSV per tab. Columns come straight from bots/SETUP.md.

  gtm check [--playbook PLAYBOOK.md]
      Checks your Playbook section by section and says what each bot is still missing.

The optional xAI script (a first Playbook and buyers on X from your website) and the X radar
live in optional/xai-radar/. See its README.`;

const [cmd, ...rest] = process.argv.slice(2);

if (cmd === "board" || cmd === "check") {
  await (cmd === "board" ? board : check)(rest).catch((err) => {
    console.error(`✗ ${err.message}`);
    process.exit(1);
  });
} else if (cmd === "setup" || cmd === "radar") {
  console.error(`"gtm ${cmd}" moved: run node optional/xai-radar/bin/xai.js ${cmd} ${rest.join(" ")}`.trim());
  process.exit(1);
} else {
  console.log(HELP);
  if (cmd && cmd !== "--help" && cmd !== "help") process.exit(1);
}

async function board(argv) {
  const { values: a } = parseArgs({ args: argv, options: { out: { type: "string", default: join(ROOT, "board") } } });
  const { buildBoardXlsx, boardCsvs } = await import("../src/kit/board.js");
  const setupMd = await readFile(join(BOTS_DIR, "SETUP.md"), "utf8");
  await mkdir(join(a.out, "csv"), { recursive: true });
  await writeFile(join(a.out, "GTM-Board.xlsx"), buildBoardXlsx(setupMd));
  for (const [name, text] of Object.entries(boardCsvs(setupMd))) await writeFile(join(a.out, "csv", name), text);
  console.log(`GTM Board written to ${a.out}/GTM-Board.xlsx (+ csv/). Upload it to Google Drive, open with Google Sheets, share it with your bots' account, and paste the link into PLAYBOOK.md.`);
}

async function check(argv) {
  const { values: a } = parseArgs({ args: argv, options: { playbook: { type: "string", default: join(ROOT, "PLAYBOOK.md") } } });
  const { checkPlaybook, formatCheck } = await import("../src/kit/check.js");
  const md = await readFile(a.playbook, "utf8").catch(() => {
    throw new Error(`No Playbook at ${a.playbook}.`);
  });
  const r = checkPlaybook(md);
  console.log(`Playbook check: ${a.playbook}\n`);
  console.log(formatCheck(r));
  if (!r.ready) process.exitCode = 2;
}
