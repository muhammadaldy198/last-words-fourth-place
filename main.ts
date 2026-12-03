import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One percent. Tonight you charged your watch, your earbuds, and your toothbrush — fourth place, behind a toothbrush.";

if (line.length < 1 || line.length > 200) throw new Error("entry must be 1-200 characters");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
