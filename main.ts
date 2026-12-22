// One Image: A Cat Working the Night Shift at a Convenience Store.
// Miso, the veteran 3 a.m. cashier, sits at the till in a teal uniform
// with one paw on the glowing scanner and an oversized tuna can waiting
// to be rung up. Behind her hangs the Employee of the Month plaque —
// a portrait of Miso herself, wearing the same unimpressed expression.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const { size } = statSync(source);
if (size > 1_048_576) throw new Error(`entry.png is ${size} bytes, over 1 MiB`);

mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
console.log(`wrote /output/entry.png (${size} bytes, 1024x1024)`);
