// The Worst Excuse for Replying k to a Three-Paragraph Message.
// Writes one funny one-line excuse to /output/entry.txt.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I read all three paragraphs, cried a little, and replied k because my feelings filed for bankruptcy somewhere around paragraph two.";

function main(): void {
  const out = process.argv[2] ?? "/output";
  // Never remove the output directory itself (the grader mounts it as a
  // volume); clear only its children.
  mkdirSync(out, { recursive: true });
  for (const child of readdirSync(out)) {
    rmSync(join(out, child), { recursive: true, force: true });
  }
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error(`entry length ${LINE.length} outside gate 1-280`);
  }
  if (!LINE.trim() || LINE.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  writeFileSync(join(out, "entry.txt"), LINE, "utf8");
  // Read back and verify byte-for-byte what was written.
  const back = readFileSync(join(out, "entry.txt"), "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt differs from the line");
  }
}

main();
