const fs = require("node:fs");
const path = require("node:path");

const INPUT_DIR = "/input";
const OUTPUT_DIR = "/output";

function swapAdjacentCodePoints(line) {
  const chars = Array.from(line);
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const tmp = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = tmp;
  }
  return chars.join("");
}

function main() {
  const entries = fs.readdirSync(INPUT_DIR);
  const inputFile = entries.find((name) => name.endsWith(".in"));
  if (!inputFile) {
    throw new Error("No .in file found in /input");
  }

  const id = path.basename(inputFile, ".in");
  const content = fs.readFileSync(path.join(INPUT_DIR, inputFile), "utf8");

  const lines = content.split("\n");
  if (lines[lines.length - 1] === "") {
    lines.pop();
  }

  const swapped = lines.map(swapAdjacentCodePoints);
  const output = swapped.join("\n") + "\n";

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, `${id}.out`), output, "utf8");
}

main();
