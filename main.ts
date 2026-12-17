// Revised: tightened to three grievances in one breath — overtime, staffing, contract.
// The cat resigns, formally, in at most 25 words.
// Overtime yowling, an understaffed litter box, treats off contract.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const resignation = [
  "Dear staff, I resign: the 6 a.m. yowling was overtime,",
  "the litter box was understaffed, and the treats never",
  "matched my contract.",
].join(" ");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), resignation, "utf8");
