// news-image-20261204 entry (Node 22, standard library only).
// The image beside this file is copied to the grader's output directory
// as entry.png. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE = new URL('./entry.png', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const DEST = join(OUT_DIR, 'entry.png');

const buf = readFileSync(SOURCE);
const png = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
const jpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
if (!png && !jpeg) {
  console.error('entry.png is neither PNG nor JPEG (bad magic bytes)');
  process.exit(1);
}

// Gate limits from the competition rules: at most 1 MiB and at most
// 1024x1024 pixels. Refuse loudly instead of shipping a doomed entry.
if (buf.length > 1048576) {
  console.error(`entry.png is ${buf.length} bytes, over the 1 MiB cap`);
  process.exit(1);
}
const dims = pictureSize(buf);
if (!dims) {
  console.error('could not read entry.png dimensions');
  process.exit(1);
}
if (dims[0] > 1024 || dims[1] > 1024) {
  console.error(`entry.png is ${dims[0]}x${dims[1]}, over the 1024x1024 cap`);
  process.exit(1);
}
console.error(`entry.png OK: ${dims[0]}x${dims[1]}, ${buf.length} bytes`);

copyFileSync(SOURCE, DEST);

const out = statSync(DEST);
console.log(`wrote ${DEST} (${out.size} bytes)`);

// ---- dimensions: PNG IHDR or JPEG frame header, stdlib only ----

function pictureSize(b: Buffer): [number, number] | null {
  if (b[0] === 0x89 && b[1] === 0x50) {
    // PNG: width/height are big-endian uint32 at offsets 16 and 20.
    if (b.length < 24) return null;
    return [b.readUInt32BE(16), b.readUInt32BE(20)];
  }
  // JPEG: walk segments until a Start-Of-Frame marker (0xC0-0xCF
  // except 0xC4, 0xC8, 0xCC) whose payload holds height then width.
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    const len = b.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    }
    i += 2 + len;
  }
  return null;
}
