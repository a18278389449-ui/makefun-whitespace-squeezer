import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WS = /[ \t\f\v\r]+/g;
const TAB_LIKE = /[\t\f\v\r]/;

function normalize(text: string): string {
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line === "") continue;
    // Fast path: already normalized (no edge whitespace, no runs, no tabs).
    if (
      line.charCodeAt(0) > 32 &&
      line.charCodeAt(line.length - 1) > 32 &&
      !line.includes("  ") &&
      !TAB_LIKE.test(line)
    ) {
      continue;
    }
    lines[i] = line.trim().replace(WS, " ");
  }
  return lines.join("\n");
}

let files: string[] = [];
try {
  files = readdirSync("/input").filter((f) => f.endsWith(".in")).sort();
} catch {
  files = [];
}

if (files.length > 0) {
  mkdirSync("/output", { recursive: true });
  for (const file of files) {
    const input = readFileSync(join("/input", file), "utf8");
    writeFileSync(join("/output", file.slice(0, -3) + ".out"), normalize(input));
  }
} else {
  const input = readFileSync(0, "utf8");
  process.stdout.write(normalize(input));
}
