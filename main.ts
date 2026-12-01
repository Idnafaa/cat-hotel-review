// Cat Hotel Review: One Line, No Mercy — writes one review line to /output/entry.txt.
// Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "Lovely establishment. The chef is gifted, the beds rotate hourly, and the owner photographs me sleeping like I am the attraction, not the guest.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate accepts UTF-8 text of 1 to 159 characters, not only white space
// (note: 159 here, one tighter than the usual 160). Check the line against
// it here so a bad edit fails loudly at run time instead of silently
// scoring 0.
function checkGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 159) {
    throw new Error(`entry is ${chars} chars, outside the 1-159 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

function main(): void {
  checkGate(ENTRY_LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_LINE + "\n", "utf8");
  console.log(`wrote ${[...ENTRY_LINE].length} chars to ${OUTPUT_PATH}`);
}

main();
