// Your Session Has Expired — entry program.
// Writes one line (at most 199 characters) to /output/entry.txt:
// the 'your session has expired, please log in again' notice,
// rewritten as funny and as painful as possible.
// Node 22, standard library only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired. Please log in again — your password remembers you, your tabs don't, and your unsaved work has already filed for divorce.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
