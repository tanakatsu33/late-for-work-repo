import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "I wasn't late. I got here at 9:47 for a 9:00 meeting that ended at 9:30.";
const CLOSING = "On a technicality, I'm early for tomorrow.";
const ENTRY = `${SETUP} ${CLOSING}`;

function validate(text: string): void {
  if (/[\r\n]/.test(text)) throw new Error("Entry must be a single line.");
  if (text.trim().length === 0) throw new Error("Entry must not be blank.");
  const length = [...text].length;
  if (length < 1 || length > 120) {
    throw new Error(`Entry must be 1-120 characters (got ${length}).`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

validate(ENTRY);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
