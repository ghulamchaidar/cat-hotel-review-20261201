// Cat Hotel Review: One Line, No Mercy — entry for
// make.fun bounty u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
// Deterministic, standard library only, no network, no paid API.
// Writes the single review line to /output/entry.txt (the gate path in
// RULES.txt) and to output/entry.txt for local runs.
import { mkdirSync, writeFileSync } from "node:fs";

// Sharpened by cutting the parenthetical that explained the minibar joke
// (the judge penalises explaining after the joke) and by dropping the
// shouted "MY chair" for "had the nerve to sit in my chair" — the same
// complaint, in a colder, more feline voice. No knocked glass, no 3 a.m.
// feeding, no cardboard box: the brief calls those angles stale.
const LINE =
  "The sunbeam suite was five stars, the minibar was empty twice, and the staff had the nerve to sit in my chair. Still, would shed here again.";

// Self-checks: exactly one line, 1 to 159 characters.
if (LINE.includes("\n") || LINE.includes("\r")) throw new Error("line must be a single line");
if (LINE.length === 0 || LINE.length > 159) throw new Error(`line must be 1-159 characters, got ${LINE.length}`);
if (LINE !== LINE.trim()) throw new Error("line must not have leading/trailing whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
