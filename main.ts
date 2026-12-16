// Sofa Fluff Denial: Pairwise Image Judge
//
// One editorial cartoon: a golden retriever enthroned amid the exploded
// sofa cushion, wearing its fluff as a crown and ermine robe, one paw
// raised in a royal wave -- "I merely sat down."
//
// The artwork is rendered ahead of time and committed as cartoon.png
// (1024x1024, well under the 1 MiB gate). The sandbox has no image
// libraries, so this program does the one job left: verify the PNG is
// whole and square, then place it at /output/entry.png.
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Output must stay world-readable for the grader, whatever umask the
// sandbox starts us with. The directory gets 0o755 at creation time;
// chmod is only ever applied to the file, never to a directory the
// grader may own.
process.umask(0o022);

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "cartoon.png");
const outDir = process.env.OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.png");

const png = readFileSync(source);

// PNG signature, then the IHDR chunk: width and height are big-endian
// uint32s at bytes 16 and 20. Fail loudly rather than ship a picture
// the gate would refuse.
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < signature.length; i++) {
  if (png[i] !== signature[i]) {
    throw new Error("cartoon.png is not a PNG");
  }
}
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error("cartoon.png must be 1024x1024, got " + width + "x" + height);
}
if (png.length > 1048576) {
  throw new Error("cartoon.png exceeds the 1 MiB gate: " + png.length + " bytes");
}

mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outFile, png);
chmodSync(outFile, 0o644);

console.log("entry.png written: " + width + "x" + height + ", " + png.length + " bytes");
