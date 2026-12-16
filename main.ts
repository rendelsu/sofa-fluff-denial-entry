import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.umask(0o022);

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "cartoon.png");
const outputDir = "/output";
const destination = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
const size = statSync(source).size;
if (size === 0 || size > 1024 * 1024) {
  throw new Error("cartoon.png must be between 1 byte and 1 MiB, got " + size);
}
copyFileSync(source, destination);
console.log("entry.png written to /output");
