import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "I don't put habanero sauce on vanilla ice cream to be interesting: cold cream is the only thing that lets you taste what the pepper is like behind the pain, and it turns out to be apricot.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
