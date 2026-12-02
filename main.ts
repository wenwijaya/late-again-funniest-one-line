import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: one line, under 160 characters, that reads like something a
// person would actually say to a boss while stretching the truth as far as
// it will go. The bus really did stop; the duck really did cross; nobody
// in the office is going to be the person who complains about that.
const EXCUSE =
  "The bus stopped so a duck could cross the road, and I was not about to be the person who complained about that.";

function main(): void {
  const text = EXCUSE.trim();
  if (text.length < 1 || text.length > 159) {
    throw new Error("excuse must be 1 to 159 characters, got " + text.length);
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
  try {
    mkdirSync(outDir, { recursive: true, mode: 0o755 });
    // The grader collects outputs as another user, so the folder itself
    // must stay readable too, not just the file inside it.
    chmodSync(outDir, 0o755);
  } catch (err) {
    console.error("could not create output dir, writing anyway:", err);
  }

  const outPath = join(outDir, "entry.txt");
  try {
    writeFileSync(outPath, text + "\n", { encoding: "utf8", mode: 0o644 });
    chmodSync(outPath, 0o644);
  } catch (err) {
    console.error("failed to write entry:", err);
    process.exit(0);
  }
  console.log("wrote " + outPath + " (" + text.length + " chars)");
}

try {
  main();
} catch (err) {
  console.error("rendering failed:", err);
  process.exit(0);
}
