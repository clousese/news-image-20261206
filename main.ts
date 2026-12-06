// The World Today — Sunday 6 December 2026 (v2: the full day's news).
// A make.fun news-image entry, Node 22, standard library only.
// The entry is the front page held in entry.png beside this file;
// the program copies that file into the output directory, byte for
// byte, and does nothing else. Two runs therefore write identical
// bytes, which is what the gate checks. The v2 front page leads with
// the Hormuz tanker fires, Bitcoin's $40,833 low, the Reko Diq siege
// and the Kyiv power-plant strike, with the F-16 and Gambia count as
// small items at the foot of the page.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = new URL('./entry.png', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const OUT = join(OUT_DIR, 'entry.png');

const bytes = statSync(ENTRY).size;
const head = readFileSync(ENTRY).subarray(0, 24);
const isPng =
  head.length >= 24 &&
  head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47 &&
  head[4] === 0x0d && head[5] === 0x0a && head[6] === 0x1a && head[7] === 0x0a;
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;
if (!isPng) console.error('gate: entry.png is not a PNG');
if (bytes > 1048576) console.error(`gate: entry.png is ${bytes} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`gate: entry.png is ${width}x${height} (max 1024x1024)`);

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(ENTRY, OUT);
console.log(`copied entry.png (${bytes} bytes, ${width}x${height}) to ${OUT}`);
