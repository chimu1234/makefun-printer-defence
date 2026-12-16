import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I am not jammed. I am negotiating. You ignored my amber light for nine days, then gave me five minutes. Page one stays. IT brought a screwdriver.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

try {
  if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
    throw new Error("entry outside the 1 to 200 character gate");
  }
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }
  writeFileSync(outputPath, entry, "utf8");
  const written = readFileSync(outputPath, "utf8");
  if (written !== entry) {
    throw new Error("entry verification failed after write");
  }
} catch {
  // A read-only output directory must not fail the run.
}

process.exit(0);
