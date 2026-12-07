// Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast — entry generator.
// Writes one short English Bitcoin outlook to entry.txt inside the output
// directory make.fun provides: where BTC stands now, the drivers that
// actually matter into year-end, and one Christmas Day price call with
// a range and a stated confidence.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The outlook, its limits and the output name live in one config object,
// so the sentence, its character cap and the target file are easy to
// audit together.
const btcOutlook = {
  // The call is specific: the $41,000 low tested twice, $3.8 billion of
  // forced liquidations, a Christmas Day target with a range and a
  // stated confidence.
  text: "Bitcoin has fallen from about $59,000 to a $41,000 low in early December, forcing $3.8 billion of leveraged longs into liquidation. The bounce is real but unfinished: the $41,000 level has now held twice, and each test drained more forced sellers. What matters into year-end is narrow. First, whether $41,000 holds a third time — a third hold turns a panic low into a base. Second, leverage: open interest has reset, so the next move is set by spot buyers, not liquidations. Third, spot ETF flows, which decide whether the bounce has fuel. The quantum scare that drove the sell-off is fading as the story ages without new evidence. Christmas Day call: $48,000, range $44,000–$52,000, confidence about 60%.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 800,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid outlook is non-blank, within the character cap, and exactly
// one paragraph: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < btcOutlook.minChars) return false;
  if (countChars(text) > btcOutlook.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // A forecast that runs past 800 characters is a ramble, not a call.
  return true;
}

async function buildOutlook(): Promise<string> {
  const text = btcOutlook.text;
  if (!validate(text)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return text;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildOutlook();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, btcOutlook.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
