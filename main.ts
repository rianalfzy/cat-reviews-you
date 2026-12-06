// Deterministic entry: the same cat review on every run, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "My human is a heated chair with anxiety: excellent for naps, panics whenever I stare at an empty corner.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
