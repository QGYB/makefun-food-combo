import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Salt-and-vinegar chips are the best thing to happen to rice pudding since spoons: they crack through the cream and leave a tang that makes you want another bite.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
