// Builds the GTM Board as a real .xlsx (9 tabs + a "Start here" tab), straight from bots/SETUP.md,
// so the sheet the bots and Claude Code write to can never drift from the columns they were told to use.
// Upload it to Google Drive and it opens as a Google Sheet with every tab ready.
import { strToU8, zipSync } from "fflate";

export const TAB_ORDER = ["Signals", "Accounts", "Contacts", "Drafts", "Replies", "Claude Jobs", "Runs", "Scoreboard", "Corrections"];

/** Parse the "| Tab | Written by | Read by | Columns |" table in SETUP.md into { columns, writtenBy, readBy }, keyed by tab. */
export function parseBoardTable(setupMd) {
  const lines = setupMd.split(/\r?\n/);
  const headerAt = lines.findIndex((l) => /^\|\s*Tab\s*\|/.test(l) && /\|\s*Columns\s*\|\s*$/.test(l));
  if (headerAt === -1) throw new Error("SETUP.md has no '| Tab | ... | Columns |' table.");
  const cells = (l) => l.split("|").slice(1, -1).map((s) => s.trim());
  const head = cells(lines[headerAt]);
  const at = (name) => head.indexOf(name);
  const columns = {};
  const writtenBy = {};
  const readBy = {};
  for (const line of lines.slice(headerAt + 2)) {
    if (!line.startsWith("|")) break;
    const c = cells(line);
    const tab = c[at("Tab")];
    columns[tab] = c[at("Columns")].split(",").map((x) => x.trim()).filter(Boolean);
    if (at("Written by") !== -1) writtenBy[tab] = c[at("Written by")];
    if (at("Read by") !== -1) readBy[tab] = c[at("Read by")];
  }
  for (const t of TAB_ORDER) if (!columns[t]?.length) throw new Error(`SETUP.md is missing columns for the ${t} tab.`);
  return { columns, writtenBy, readBy };
}

/** Columns only: { Signals: [...], ... }. */
export function parseBoardColumns(setupMd) {
  return parseBoardTable(setupMd).columns;
}

/** Parse the "Status values, by tab" bullets: { Signals: ["new", ...], ... }. Explanations in brackets are dropped first, so they may hold commas. */
export function parseStatuses(setupMd) {
  const start = setupMd.indexOf("Status values, by tab");
  if (start === -1) return {};
  const block = setupMd.slice(start).split(/\n(?=#)/)[0];
  const out = {};
  for (const m of block.matchAll(/^- \*\*([\w ]+):\*\* (.+)$/gm)) {
    if (!TAB_ORDER.includes(m[1])) continue;
    out[m[1]] = m[2].replace(/\([^)]*\)/g, "").split(".")[0].split(",").map((s) => s.trim()).filter(Boolean);
  }
  return out;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const colName = (i) => {
  let n = i + 1;
  let s = "";
  while (n > 0) {
    const r = (n - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
};

function sheetXml(rows, { header = true, widths = [] } = {}) {
  const cols = widths.length ? `<cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>` : "";
  const pane = header ? `<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` : "";
  const body = rows
    .map((row, r) => `<row r="${r + 1}">${row.map((v, c) => `<c r="${colName(c)}${r + 1}" t="inlineStr"${header && r === 0 ? ' s="1"' : ""}><is><t xml:space="preserve">${esc(v)}</t></is></c>`).join("")}</row>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${pane}${cols}<sheetData>${body}</sheetData></worksheet>`;
}

export function startHereRows(tabs, statuses, writtenBy = {}, readBy = {}) {
  const rows = [
    ["GTM Board: the shared sheet your six Grok bots and Claude Code read and write"],
    // B2 and B3 are written by Claude Code's "check my GTM setup" (bots/SETUP.md, section 1). Keep them at these cells.
    ["Claude Code check", "(not run yet: say 'check my GTM setup' in Claude Code)"],
    ["Routes off", "(not checked yet)"],
    // B4 is the kill switch (bots/SETUP.md, "Stop everything"). Every routine and Claude Code read it first. Keep it at this cell.
    ["Team paused", "no", "Write yes in B4 to stop every bot routine and Claude Code at once. Only a person sets it back to no."],
    // B5 holds the weekly plan you said go to (bots/SETUP.md, section 1). The Operator writes it; every bot reads its budgets there.
    ["This week's plan", "(none yet: the Operator writes it here when you say go to the Monday plan)"],
    [""],
    ["How to use it"],
    ["1. Upload this file to Google Drive and open it with Google Sheets (File > Save as Google Sheets)."],
    ["2. Share it as Editor with the Google account your Grok bots use, and with the account Claude Code uses for Google Sheets."],
    ["3. Paste its link into PLAYBOOK.md under '## GTM Board'."],
    ["4. Do not rename tabs or columns. The bots and Claude Code read them by name. Do not add sample rows."],
    [""],
    ["How a Claude job moves: a bot proposes it on Claude Jobs, you approve it by number in the room, you say 'run approved jobs' in Claude Code, Claude writes the result back and a receipt on Runs."],
    ["Corrections: when you correct the team in the room, the Operator writes the rule on the Corrections tab. Every bot and Claude Code read it before every run. A correction changes how the work is done, never what the team may do."],
    [""],
    ["Tab", "Written by", "Read by", "Status values"],
  ];
  for (const t of TAB_ORDER) rows.push([t, writtenBy[t] ?? "", readBy[t] ?? "", (statuses[t] ?? []).join(", ")]);
  rows.push([""], ["Columns"]);
  for (const t of TAB_ORDER) rows.push([t, tabs[t].join(", ")]);
  return rows;
}

export function buildBoardXlsx(setupMd) {
  const { columns: tabs, writtenBy, readBy } = parseBoardTable(setupMd);
  const statuses = parseStatuses(setupMd);
  const sheets = [
    { name: "Start here", xml: sheetXml(startHereRows(tabs, statuses, writtenBy, readBy), { header: false, widths: [14, 46, 36, 70] }) },
    ...TAB_ORDER.map((t) => ({ name: t, xml: sheetXml([tabs[t]], { widths: tabs[t].map((c) => Math.max(12, Math.min(40, c.length + 6))) }) })),
  ];
  const files = {
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    "xl/workbook.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s, i) => `<sheet name="${esc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>`,
    "xl/_rels/workbook.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    "xl/styles.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf xfId="0"/><xf xfId="0" fontId="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
  };
  sheets.forEach((s, i) => (files[`xl/worksheets/sheet${i + 1}.xml`] = s.xml));
  const entries = {};
  // Fixed mtime so the file is byte-identical on every rebuild. Zip stores local clock time, so the date is built
  // from local parts: an instant like "2026-01-01T00:00:00Z" lands on a different clock time in every timezone.
  for (const [p, x] of Object.entries(files)) entries[p] = [strToU8(x), { mtime: new Date(2026, 0, 1, 0, 0, 0) }];
  return zipSync(entries, { level: 6 });
}

/** One CSV per tab (header row only), for people who prefer File > Import. "Claude Jobs" becomes claude-jobs.csv. */
export function boardCsvs(setupMd) {
  const tabs = parseBoardColumns(setupMd);
  return Object.fromEntries(TAB_ORDER.map((t) => [`${t.toLowerCase().replace(/ /g, "-")}.csv`, tabs[t].join(",") + "\n"]));
}
