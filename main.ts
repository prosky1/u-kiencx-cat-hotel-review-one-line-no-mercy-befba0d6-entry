import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const REVIEW =
  "Five stars for the cardboard box, zero for the staff who moved my 3 a.m. reservation into the hallway.";

function collectProblems(text: string): string[] {
  const problems: string[] = [];
  if (/^\s*$/.test(text)) {
    problems.push("review is empty or whitespace only");
  }
  const length = Array.from(text).length;
  if (length < 1 || length > 159) {
    problems.push(`review length ${length} outside 1-159`);
  }
  if (/[\r\n]/.test(text)) {
    problems.push("review must be a single line");
  }
  if (!/^[\x20-\x7E]+$/.test(text)) {
    problems.push("review must be printable ASCII");
  }
  return problems;
}

const problems = collectProblems(REVIEW);
if (problems.length > 0) {
  throw new Error(problems.join("; "));
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, { encoding: "utf8" });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== REVIEW) {
  throw new Error("readback mismatch: /output/entry.txt differs from review");
}
