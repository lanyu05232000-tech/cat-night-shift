// One Image: A Cat Working the Night Shift at a Convenience Store.
// Miso, the veteran 3 a.m. cashier, sits at the till in a teal uniform
// with one paw on the glowing scanner and an oversized tuna can waiting
// to be rung up. Behind her hangs the Employee of the Month plaque —
// a portrait of Miso herself, wearing the same unimpressed expression.
// Final version (2026-12-23): validates the PNG signature and the
// 1024x1024 IHDR dimensions before copying, so a wrong asset fails
// loudly instead of silently shipping a bad entry.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const { size } = statSync(source);
if (size > 1_048_576) throw new Error(`entry.png is ${size} bytes, over 1 MiB`);

const head = readFileSync(source).subarray(0, 24);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((b, i) => head[i] === b)) throw new Error("entry.png is not a PNG");
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width !== 1024 || height !== 1024)
  throw new Error(`entry.png is ${width}x${height}, not 1024x1024`);

mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
console.log(`wrote /output/entry.png (${size} bytes, ${width}x${height})`);
