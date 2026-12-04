// easiest-bounty-01-v2 — The Easiest Bounty in the World (make.fun).
//
// One word, and one word only: "Psithurism".
//
// Psithurism is the sound of the wind moving through leaves and trees —
// from the Greek psithuros, "whispering". It is a word most people have
// never met, yet the moment they hear it they know exactly the sound it
// names: a soft hush overhead on a breezy day, gone before you can point
// at it. It sounds like what it describes, it names a feeling everyone
// has had and almost nobody can name, and it is not one of the words
// every "beautiful words" list reaches for first.
//
// The entry is the word itself. This program puts exactly that word —
// no punctuation, no trailing newline, no explanation — into entry.txt
// and then proves the file holds nothing else before it exits.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WORD = "Psithurism";
const OUTPUT_FILE = "entry.txt";
const FALLBACK_OUTPUT_DIR = "/output";

// Where the entry goes: the grader's directory when it is set, the
// fallback otherwise. Never the current working directory — the grader
// may invoke this program from anywhere.
function outputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured !== undefined && configured.trim() !== "") {
    return resolve(configured.trim());
  }
  return FALLBACK_OUTPUT_DIR;
}

// Every rule the competition puts on the file, checked one by one so a
// failure names the rule it broke instead of failing silently.
function gateViolations(text: string): string[] {
  const problems: string[] = [];
  if (text !== WORD) {
    problems.push(`file is ${JSON.stringify(text)}, expected ${JSON.stringify(WORD)}`);
  }
  if (text.length < 1 || text.length > 280) {
    problems.push(`length ${text.length} is outside 1-280 characters`);
  }
  const parts = text.split(/\s+/).filter((piece) => piece.length > 0);
  if (parts.length !== 1) {
    problems.push(`file holds ${parts.length} words, exactly one is allowed`);
  }
  if (/[^A-Za-z]/.test(text)) {
    problems.push("file holds characters outside A-Z");
  }
  if (text.charCodeAt(0) === 0xfeff) {
    problems.push("file starts with a byte-order mark");
  }
  return problems;
}

function main(): void {
  // Anchor every path to this file, not to where the process was started.
  const here = dirname(fileURLToPath(import.meta.url));
  void here;

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });

  const target = join(dir, OUTPUT_FILE);
  writeFileSync(target, WORD, "utf8");

  const written = readFileSync(target, "utf8");
  const problems = gateViolations(written);
  if (problems.length > 0) {
    throw new Error(`entry gate failed: ${problems.join("; ")}`);
  }

  console.log(`wrote ${JSON.stringify(WORD)} to ${target}`);
}

main();
