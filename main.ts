import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 9 a.m. I was fat with $3,120; by lunch you'd paid $1,450 rent, financed a $399 air fryer, and left me lighter than the fries it still hasn't cooked.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
