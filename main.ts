import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Kimchi belongs on peanut butter toast: the cold, sour crunch cuts the cling, the fat blankets the fire, and for once peanut butter can’t glue your mouth shut before you admit it’s delicious.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
