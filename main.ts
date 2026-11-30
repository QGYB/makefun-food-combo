import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Salt-and-vinegar chips are rice pudding's brulee crust: they shatter on the spoon, and the vinegar jolts the vanilla awake.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
